-- Run as the migration owner of a dedicated database. Grant access separately.
CREATE SCHEMA IF NOT EXISTS guardians;
REVOKE ALL ON SCHEMA guardians FROM PUBLIC;
CREATE TABLE IF NOT EXISTS guardians.players (
    player text PRIMARY KEY,
    profile jsonb,
    revision integer NOT NULL DEFAULT 0,
    reserve integer NOT NULL DEFAULT 0,
    updated_at timestamptz NOT NULL DEFAULT now()
);
-- The application order number is allocated before opening the payment dialog.
CREATE TABLE IF NOT EXISTS guardians.orders (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    item text UNIQUE NOT NULL,
    player text NOT NULL REFERENCES guardians.players,
    app text NOT NULL,
    network text NOT NULL CHECK (network IN ('vk','ok')),
    sandbox boolean NOT NULL,
    sku text NOT NULL,
    price integer NOT NULL CHECK (price > 0),
    order_id text,
    created_at timestamptz NOT NULL DEFAULT now(),
    paid_at timestamptz,
    refunded_at timestamptz,
    CHECK (paid_at IS NULL OR order_id IS NOT NULL),
    CHECK (refunded_at IS NULL OR paid_at IS NOT NULL),
    UNIQUE (app,network,sandbox,order_id)
);
-- Apply in a single transaction to update an existing v2.1 schema.
ALTER TABLE guardians.orders DROP CONSTRAINT IF EXISTS orders_sku_check;
ALTER TABLE guardians.orders ADD CONSTRAINT orders_sku_check
    CHECK (sku IN ('reserve_100','reserve_500','reserve_1500','reserve_4000','no_ads','royal_treasury','campaign_pass','tower_pass'));
CREATE UNIQUE INDEX IF NOT EXISTS one_tower_pass ON guardians.orders(player,sku)
    WHERE paid_at IS NOT NULL AND refunded_at IS NULL AND sku='tower_pass';
CREATE UNIQUE INDEX IF NOT EXISTS one_campaign_pass ON guardians.orders(player,sku)
    WHERE paid_at IS NOT NULL AND refunded_at IS NULL AND sku='campaign_pass';
CREATE UNIQUE INDEX IF NOT EXISTS one_entitlement ON guardians.orders(player,sku)
    WHERE paid_at IS NOT NULL AND refunded_at IS NULL AND sku IN ('no_ads','royal_treasury');
CREATE INDEX IF NOT EXISTS orders_player ON guardians.orders(player,created_at);
-- OK gets the quote via VK but settles with a separate transaction ID.
CREATE TABLE IF NOT EXISTS guardians.ok_payments (
    item text PRIMARY KEY REFERENCES guardians.orders(item),
    ok_app text NOT NULL,
    payer_hash text NOT NULL,
    sandbox boolean NOT NULL,
    transaction_id text,
    UNIQUE (ok_app, sandbox, transaction_id)
);
CREATE TABLE IF NOT EXISTS guardians.transfers (
    player text NOT NULL REFERENCES guardians.players,
    request_id uuid NOT NULL,
    revision integer NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY(player,request_id)
);

-- Website accounts and purchases never alias an embedded platform user.
CREATE TABLE IF NOT EXISTS guardians.web_identities (
    issuer text NOT NULL CHECK (issuer IN ('yandex','vkid')),
    subject text NOT NULL,
    provider text NOT NULL CHECK (provider IN ('yandex','vk','ok')),
    player text NOT NULL REFERENCES guardians.players(player) CHECK (player LIKE 'web:%'),
    consent text NOT NULL,
    linked_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (issuer,subject),
    UNIQUE (player,issuer)
);
CREATE TABLE IF NOT EXISTS guardians.web_sessions (
    token_hash text PRIMARY KEY,
    player text NOT NULL REFERENCES guardians.players(player) CHECK (player LIKE 'web:%'),
    expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS web_session_expiry ON guardians.web_sessions(expires);
CREATE TABLE IF NOT EXISTS guardians.web_orders (
    id uuid PRIMARY KEY,
    shop text NOT NULL,
    sandbox boolean NOT NULL,
    player text NOT NULL REFERENCES guardians.players(player) CHECK (player LIKE 'web:%'),
    sku text NOT NULL,
    rubles integer NOT NULL,
    payment_id text UNIQUE,
    status text NOT NULL DEFAULT 'creating'
        CHECK (status IN ('creating','pending','paid','refunded','canceled')),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);
-- Android has separate player keys. Only reserve packs may be bought again.
ALTER TABLE guardians.web_orders
    DROP CONSTRAINT IF EXISTS web_orders_player_check,
    DROP CONSTRAINT IF EXISTS shop_player_check,
    ADD CONSTRAINT shop_player_check CHECK (
        (player LIKE 'web:%' AND sku IN ('campaign_pass','tower_pass')) OR
        (sandbox AND player ~ '^rustore:test:[0-9a-f]{64}$') OR
        (NOT sandbox AND player ~ '^rustore:live:[0-9a-f]{64}$')
    );
CREATE UNIQUE INDEX IF NOT EXISTS shop_active_sku ON guardians.web_orders(player,sku,sandbox)
    WHERE status IN ('creating','pending') OR
          (status='paid' AND sku NOT IN ('reserve_100','reserve_500','reserve_1500','reserve_4000'));
DROP INDEX IF EXISTS guardians.web_pass_once;

-- Web price history. Only the schema owner extends this list, before
-- publishing a new price. Keep former pairs for paid orders and refunds.
CREATE TABLE IF NOT EXISTS guardians.web_prices (
    sku text NOT NULL CHECK (sku IN ('campaign_pass','tower_pass')),
    rubles integer NOT NULL CHECK (rubles > 0),
    PRIMARY KEY (sku,rubles)
);
ALTER TABLE guardians.web_prices DROP CONSTRAINT IF EXISTS web_prices_sku_check;
ALTER TABLE guardians.web_prices ADD CONSTRAINT web_prices_sku_check CHECK
    (sku IN ('campaign_pass','tower_pass','no_ads','royal_treasury','reserve_100','reserve_500','reserve_1500','reserve_4000'));
INSERT INTO guardians.web_prices(sku,rubles) VALUES
    ('campaign_pass',999), ('tower_pass',599), ('no_ads',105), ('royal_treasury',70),
    ('reserve_100',7), ('reserve_500',28), ('reserve_1500',63), ('reserve_4000',140)
    ON CONFLICT DO NOTHING;
ALTER TABLE guardians.web_orders
    DROP CONSTRAINT IF EXISTS web_orders_sku_check,
    DROP CONSTRAINT IF EXISTS web_orders_rubles_check,
    DROP CONSTRAINT IF EXISTS web_orders_product_check,
    ADD CONSTRAINT web_orders_product_check FOREIGN KEY (sku,rubles)
        REFERENCES guardians.web_prices(sku,rubles);

-- Receipt delivery for website purchases. No payment instrument data is stored.
ALTER TABLE guardians.web_orders
    ADD COLUMN IF NOT EXISTS receipt_box text,
    ADD COLUMN IF NOT EXISTS receipt_tag text,
    ADD COLUMN IF NOT EXISTS paid_at timestamptz,
    ADD COLUMN IF NOT EXISTS receipt_sent_at timestamptz;

-- VK profile lifecycle. Apply together with the matching grants in a transaction.
ALTER TABLE guardians.players
    ADD COLUMN IF NOT EXISTS vk_epoch uuid,
    ADD COLUMN IF NOT EXISTS vk_storage uuid,
    ADD COLUMN IF NOT EXISTS vk_migrate_local boolean NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS vk_consent text,
    ADD COLUMN IF NOT EXISTS vk_accepted_at timestamptz;

-- Do not grant DELETE across the shared VK, OK and website tables.
CREATE OR REPLACE FUNCTION guardians.erase_vk_profile(subject text, generation uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog AS $$
DECLARE
    archive text := 'closed:' || gen_random_uuid()::text;
BEGIN
    IF subject IS NULL OR subject !~ '^[0-9]+:vk:[0-9]+:(live|test)$' THEN RETURN false; END IF;
    -- Match callback lock order. A quoted purchase can still be confirmed for 90 minutes.
    PERFORM 1 FROM guardians.orders WHERE player=subject ORDER BY id FOR UPDATE;
    PERFORM 1 FROM guardians.players WHERE player=subject AND vk_epoch=generation FOR UPDATE;
    IF NOT FOUND OR EXISTS (SELECT 1 FROM guardians.orders WHERE player=subject AND
        (network <> 'vk' OR (paid_at IS NULL AND order_id IS NOT NULL
        AND created_at > now()-interval '90 minutes'))) THEN RETURN false; END IF;
    DELETE FROM guardians.transfers WHERE player=subject;
    DELETE FROM guardians.orders WHERE player=subject AND paid_at IS NULL;
    IF EXISTS (SELECT 1 FROM guardians.orders WHERE player=subject) THEN
        -- Keep only an empty FK target for the billing ledger. No VK ID or save.
        INSERT INTO guardians.players(player) VALUES (archive);
        UPDATE guardians.orders SET player=archive WHERE player=subject;
    END IF;
    DELETE FROM guardians.players WHERE player=subject AND vk_epoch=generation;
    RETURN true;
END $$;
REVOKE ALL ON FUNCTION guardians.erase_vk_profile(text,uuid) FROM PUBLIC;

-- Only the signed Yandex channel uses this ledger. A token may be credited
-- once per application even if the SDK retries it from a different device.
CREATE TABLE IF NOT EXISTS guardians.yandex_receipts (
    app text NOT NULL,
    receipt_hash text NOT NULL,
    player text NOT NULL REFERENCES guardians.players(player),
    sku text NOT NULL CHECK (sku IN ('reserve_100','reserve_500','reserve_1500','reserve_4000')),
    credited_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (app, receipt_hash)
);
