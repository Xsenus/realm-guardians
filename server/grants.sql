-- Pass app_role as a psql variable while connected as the schema owner.
GRANT CONNECT ON DATABASE :"DBNAME" TO :"app_role";
GRANT USAGE ON SCHEMA guardians TO :"app_role";
GRANT SELECT, INSERT, UPDATE ON guardians.players, guardians.orders TO :"app_role";
GRANT SELECT, INSERT, UPDATE (transaction_id) ON guardians.ok_payments TO :"app_role";
GRANT SELECT, INSERT ON guardians.transfers TO :"app_role";
GRANT EXECUTE ON FUNCTION guardians.erase_vk_profile(text,uuid) TO :"app_role";
GRANT SELECT, INSERT ON guardians.web_identities TO :"app_role";
GRANT SELECT, INSERT, DELETE ON guardians.web_sessions TO :"app_role";
GRANT SELECT, INSERT, UPDATE ON guardians.web_orders TO :"app_role";
GRANT USAGE ON ALL SEQUENCES IN SCHEMA guardians TO :"app_role";
GRANT SELECT, INSERT ON guardians.yandex_receipts TO :"app_role";
