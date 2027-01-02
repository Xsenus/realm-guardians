const svg = (content, box = 48) =>
  `<svg viewBox="0 0 ${box} ${box}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${content}</svg>`
export const definitions = svg(`<defs>
  <linearGradient id="coinGold" x2="0" y2="1"><stop stop-color="#ffffc0"/><stop offset=".36" stop-color="#ffe46a"/><stop offset=".65" stop-color="#ffae19"/><stop offset="1" stop-color="#c77411"/></linearGradient>
  <linearGradient id="blue" x2=".3" y2="1"><stop stop-color="#51cfff"/><stop offset=".5" stop-color="#168bf9"/><stop offset="1" stop-color="#1944af"/></linearGradient>
  <linearGradient id="red" x2=".28" y2="1"><stop stop-color="#ff8d80"/><stop offset=".3" stop-color="#ff4240"/><stop offset=".7" stop-color="#f41d42"/><stop offset="1" stop-color="#a4092e"/></linearGradient>
  <linearGradient id="silver" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a8d6ef"/></linearGradient>
  <linearGradient id="fire" x2="0" y2="1"><stop stop-color="#e52c1f"/><stop offset=".55" stop-color="#ff9211"/><stop offset="1" stop-color="#ffee52"/></linearGradient>
  <path id="blade" d="M3 2l10 3 24 24-7 7L6 12Z"/>
  <g id="sword" stroke="#273353" stroke-width="1.4" stroke-linejoin="round">
  <use href="#blade" fill="url(#silver)"/><path fill="#7196c5" stroke="none" d="M4 4l28 28-3 3L7 12Z"/><path fill="#fff" stroke="none" d="M5 3l8 3 19 19Z"/>
  <path fill="#b95e21" d="M29 34l5-5 11 11-5 5z"/>
  <path fill="url(#coinGold)" d="M22 35l13-13 4-1 .5 4-14 14-4 1zM37 43l6-6 4 5-5 5z"/>
  </g>
  <g id="coinFace" stroke-linejoin="round"><circle cx="24" cy="25" r="21.5" fill="#bd6307" stroke="#61350f" stroke-width="2"/>
  <circle cx="24" cy="22" r="20.2" fill="url(#coinGold)" stroke="#ffe055" stroke-width="1.6"/>
  <circle cx="24" cy="22" r="15" fill="#ef8c08" stroke="#fff5a0" stroke-width="1.3"/>
  <circle cx="24" cy="23.6" r="13.3" fill="#ffbb0e"/>
  <path d="M24 10l9 13-9 13-9-13z" fill="#dc7807"/>
  <path d="M24 9l9 12-9 12-9-12z" fill="#fff281"/><path d="M24 9l9 12-9 12z" fill="#ffd029"/>
  <path d="M9 12q6-9 18-9" stroke="#ffffce" stroke-linecap="round" stroke-width="3" fill="none"/></g>
</defs>`)
export const coin = svg('<use href="#coinFace"/>')
export const heart =
  svg(`<path d="M24 45C17 39 2 30 2 16C2 3 17 0 24 10C32 0 46 3 46 16C46 29 34 38 24 45Z" stroke="#7e1831" stroke-width="3" fill="url(#red)"/>
<path d="M4 18C4 4 17 3 24 13C34 0 44 9 44 17C42 7 29 8 24 17C20 7 7 6 4 18Z" fill="#ffae96"/>
<ellipse cx="12" cy="15" rx="3" ry="5" transform="rotate(36 12 15)" fill="#fff3cb"/><path d="M13 32l11 6 14-9-14 13Z" fill="#ff5261"/>`)
export const swords = svg('<use href="#sword"/><use href="#sword" transform="translate(48 0) scale(-1 1)"/>')
export const brokenShield = svg(`
<g stroke-linejoin="round" stroke="#311634" stroke-width="1.5">
  <g>
    <path d="M3 7 24 1 17 20 24 19 14 31 19 32 15 42Q3 33 3 21Z" fill="url(#coinGold)"/>
    <path d="M7 10 20 6 14 23 18 22 10 31 14 33 13 35Q7 29 7 21Z" fill="url(#red)" stroke="#a44429"/>
    <path d="M10 15h3v3h2l-1 5 4-1-5 6H10l1-6-1-1z" fill="#ffefae" stroke="none"/>
  </g>
  <g>
    <path d="M29 4 46 10 44 26Q42 38 24 47L19 44 26 29 21 30 31 15 24 17Z" fill="url(#coinGold)"/>
    <path d="M31 9 42 13 40 25Q38 35 24 42L31 26 27 27 36 11 30 12Z" fill="url(#red)" stroke="#a44429"/>
    <path d="M35 17h3v6l-2 2-1 6-5-1 1-4-4 1 6-7h2z" fill="#ffefae" stroke="none"/>
  </g>
</g>`)
export const shield =
  svg(`<path d="M5 8L24 2l19 6v16Q41 38 24 47Q7 38 5 24Z" fill="#9b530b" stroke="#18152a" stroke-width="2"/>
<path d="M5 7L24 1l19 6v15Q41 36 24 45Q7 36 5 22Z" fill="url(#coinGold)" stroke="#ffdd73" stroke-width=".9"/>
<path d="M9 10l15-5 15 5v12q-2 11-15 18-13-7-15-18Z" fill="url(#blue)" stroke="#94511d" stroke-width="1.3"/>
<path d="M24 6l14 5v11q-2 10-14 17Z" fill="#183bb6" opacity=".47"/>
<path d="M14 15h4v3h3v-3h6v3h3v-3h4v7l-2 2 1 7H15l1-7-2-2Z" fill="#9b4308"/>
<path d="M14 13h4v3h3v-3h6v3h3v-3h4v7l-2 2 1 7H15l1-7-2-2Z" fill="url(#coinGold)"/>
<path d="M21 30v-4a3 3 0 0 1 6 0v4" fill="#183d86"/><path d="M14 19h20" stroke="#fff495" stroke-width="1.4"/>`)
export const meteor =
  svg(`<path d="M44 1Q40 12 28 16L40 14Q30 19 28 25L45 18C38 26 38 43 20 46C9 47 1 39 3 29Q5 18 18 10L14 20Q18 11 44 1" fill="url(#fire)" stroke="#9b270d" stroke-width="1"/>
<path d="M35 9L18 26L36 20L26 30L33 28C31 37 28 43 17 43C1 41 5 27 12 22L11 28Z" fill="#fffba0"/>
<path d="M7 32l5-8 10-1 7 7-2 9-10 5-8-4Z" fill="#742340" stroke="#fff955" stroke-width="1.6"/>
<path d="M7 32l5-8 10-1-5 8-6 3Z" fill="#eb5724"/><path d="M12 36l6-4 5 3-6 6Z" fill="#a2343c"/>
<path d="M17 23l1 7 7 4 3-3m-10-1-6 6-4-1" stroke="#ffac17" fill="none" stroke-width="2"/>
<path d="M9 13l4-5m11-2 4-3m10 33 5-7" stroke="#ffb818" fill="none" stroke-width="2.2" stroke-linecap="round"/>`)
export const star = svg(
  '<path d="M24 2l7 14 15 2-11 11 3 16-14-8-14 8 3-16L2 18l15-2z" fill="url(#coinGold)" stroke="#9b5317" stroke-width="2" stroke-linejoin="round"/>',
)
export const icon = (k) =>
  svg(
    `<g stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">${
      {
        winter: '<path d="M24 4v40M7 14l34 20M7 34l34-20M18 8l6 5 6-5M18 40l6-5 6 5M8 21l7-2-1-7M40 27l-7 2 1 7M8 27l7 2-1 7M40 21l-7-2 1-7"/>',
        person: '<circle cx="24" cy="15" r="8"/><path d="M8 41v-3c0-7 7-11 16-11s16 4 16 11v3Z"/>',
        music: '<path d="M20 33V11l20-5v22M20 19l20-5"/><ellipse cx="13" cy="35" rx="7" ry="6"/><ellipse cx="33" cy="30" rx="7" ry="6"/>',
        home: '<path d="M4 22L24 5l20 17M9 18v24h11V28h8v14h11V18"/>',
        pause:
          '<rect x="10" y="6" width="10" height="36" rx="3" fill="currentColor" stroke="none"/><rect x="28" y="6" width="10" height="36" rx="3" fill="currentColor" stroke="none"/>',
        play: '<path d="M11 7L40 24 11 41Z" fill="currentColor"/>',
        skip: '<path d="m8 10 14 14L8 38m17-28 14 14-14 14" stroke-width="6"/>',
        down: '<path d="M11 19l13 12 13-12" stroke-width="6"/>',
        close: '<path d="M11 11l26 26m-26 0 26-26" stroke-width="6"/>',
        lock: '<rect x="10" y="21" width="28" height="20" rx="4" fill="currentColor"/><path d="M15 21V14a9 9 0 0 1 18 0v7"/>',
        up: '<path d="M9 23L24 9l15 14M9 38l15-14 15 14" stroke-width="6"/>',
        restart: '<path d="M8 22a16 16 0 1 1 3 12M7 8v15h14"/>',
        sound:
          '<path d="M4 18h8L23 8v32L12 30H4Z" fill="currentColor"/><path d="M31 16q8 8 0 16m6-22q14 14 0 28"/>',
        muted: '<path d="M4 18h8L23 8v32L12 30H4Z" fill="currentColor"/><path d="M32 18l11 12m0-12L32 30"/>',
        chart:'<path d="M5 42H43M10 33V23M23 33V7M36 33V15" stroke-width="6"/>',
        tower:'<path d="M10 40l3-18-5-5V6h7v7h6V6h6v7h6V6h7v11l-5 5 3 18ZM13 22h22M21 40V30h6v10"/>',
        bag: '<path d="M8 14h32l3 28H5ZM16 18V11a8 8 0 0 1 16 0v7M24 23l5 6-5 6-5-6z"/>',
        map: '<path d="M5 11l13-5 12 5 13-5v30l-13 5-12-5-13 5zm13-5v30m12-25v30"/>',
        training: '<path d="M3 16 24 6l21 10-21 10L3 16Zm8 5v12q13 10 26 0V21m8-5v16"/>',
        clock: '<circle cx="24" cy="24" r="19"/><path d="M24 12v13l8 5"/>',
        help: '<circle cx="24" cy="24" r="19"/><path d="M17 18a7 7 0 1 1 10 6q-3 2-3 4m0 6v.1"/>',
      }[k]
    }</g>`,
  )
