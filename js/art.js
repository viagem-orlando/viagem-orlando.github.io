/* Ilustrações SVG próprias de cada tema (sem arte oficial dos parques). viewBox 400x220 */
window.ART = (() => {
  const stars = (n, seed, color = '#fff', maxY = 120) => {
    let s = seed, out = '';
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) {
      out += `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * maxY).toFixed(1)}" r="${(r() * 1.4 + .4).toFixed(2)}" fill="${color}" opacity="${(r() * .6 + .4).toFixed(2)}"/>`;
    }
    return out;
  };
  const lights = (y, colors) => {
    let out = `<path d="M0 ${y} Q100 ${y + 18} 200 ${y} T400 ${y}" stroke="#0004" fill="none" stroke-width="1.2"/>`;
    for (let i = 0; i < 21; i++) {
      const x = i * 20, yy = y + Math.sin(i / 20 * Math.PI * 2) * 0 + (i % 10 === 5 ? 9 : (i % 10 < 5 ? (i % 10) * 1.8 : (10 - i % 10) * 1.8));
      out += `<circle class="bulb" style="animation-delay:${(i % 4) * .4}s" cx="${x}" cy="${yy + 5}" r="3.2" fill="${colors[i % colors.length]}"/>`;
    }
    return out;
  };
  const wrap = (defs, body) =>
    `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
  const grad = (id, a, b, vertical = true) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const cloud = (x, y, s, o = .9) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="-16" cy="-8" rx="16" ry="13"/><ellipse cx="12" cy="-12" rx="20" ry="16"/></g>`;
  const palm = (x, y, s, c = '#1d4d4f') =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-2 0 Q2 -40 -4 -80 L2 -80 Q8 -40 4 0Z"/><path d="M0 -80 Q-30 -92 -48 -72 Q-26 -84 0 -78Z"/><path d="M0 -80 Q30 -94 50 -70 Q26 -84 0 -78Z"/><path d="M0 -80 Q-10 -108 -34 -110 Q-12 -98 0 -80Z"/><path d="M0 -80 Q14 -110 38 -106 Q12 -98 0 -80Z"/></g>`;

  const scenes = {
    chegada: () => wrap(grad('g1', '#7cc6f2', '#fde2c7'),
      `<rect width="400" height="220" fill="url(#g1)"/><circle cx="320" cy="70" r="34" fill="#fff4d6"/>
      ${cloud(70, 150, 1.4)}${cloud(250, 175, 1.8)}${cloud(360, 130, .9, .7)}
      <g class="float" transform="translate(150 70) rotate(-12)"><path d="M0 0 L90 0 Q104 0 104 7 Q104 14 90 14 L0 14 Q-8 7 0 0Z" fill="#fff"/><path d="M40 7 L20 -26 L32 -26 L64 7Z" fill="#e9eef5"/><path d="M40 7 L20 40 L32 40 L64 7Z" fill="#d6dfeb"/><path d="M2 5 L-8 -14 L4 -14 L14 5Z" fill="#e85d4a"/><g fill="#7cc6f2">${[0,1,2,3,4,5].map(i => `<circle cx="${52 + i * 7}" cy="5" r="1.8"/>`).join('')}</g></g>`),

    ilhas: () => wrap(grad('g2', '#1b2a4a', '#5a4b7a'),
      `<rect width="400" height="220" fill="url(#g2)"/>${stars(40, 7)}<circle cx="330" cy="52" r="20" fill="#f6efd6"/>
      <path d="M30 220 L30 70 Q36 40 40 20 Q44 40 50 70 L50 220Z" fill="#2c6b4f"/><path d="M40 42 Q20 30 6 44 M40 42 Q58 26 74 38" stroke="#2c6b4f" stroke-width="6" fill="none"/>
      <g fill="#3a2e4f">
        <path d="M90 220 L90 150 L110 122 L130 150 L130 220Z"/><path d="M128 220 L128 135 L146 100 L164 135 L164 220Z"/>
        <path d="M162 220 L162 158 L184 128 L206 158 L206 220Z"/><path d="M204 220 L204 140 L220 112 L236 140 L236 220Z"/><path d="M234 220 L234 160 L256 132 L278 160 L278 220Z"/>
      </g>
      <g fill="#f4f6ff"><path d="M90 150 L110 122 L130 150 L124 152 L110 132 L96 152Z"/><path d="M128 135 L146 100 L164 135 L158 138 L146 112 L134 138Z"/><path d="M162 158 L184 128 L206 158 L200 160 L184 138 L168 160Z"/><path d="M204 140 L220 112 L236 140 L230 142 L220 122 L210 142Z"/><path d="M234 160 L256 132 L278 160 L272 162 L256 142 L240 162Z"/></g>
      <g fill="#ffcf6b">${[[104,170],[118,190],[140,155],[150,180],[178,175],[192,195],[214,160],[226,185],[250,178],[264,198]].map(([x,y]) => `<rect class="win" x="${x}" y="${y}" width="6" height="8" rx="1"/>`).join('')}</g>
      <path d="M300 220 Q300 160 322 130 Q330 112 348 108 Q364 106 368 118 Q356 116 350 126 Q340 150 342 220Z" fill="#2c6b4f"/><circle cx="356" cy="115" r="2" fill="#ffcf6b"/>
      ${stars(30, 3, '#fff', 220).replace(/r="[\d.]+"/g, 'r="1.2"')}`),

    mar: () => wrap(grad('g3', '#0b3a66', '#0a7f9a'),
      `<rect width="400" height="220" fill="url(#g3)"/>${lights(18, ['#ff6b6b', '#ffd166', '#06d6a0', '#f4f1de'])}
      <g fill="#ffffff22">${[60,140,230,320].map((x,i) => `<path d="M${x} 220 L${x + 10} 60 L${x + 22} 220Z" opacity=".${3 + i}"/>`).join('')}</g>
      <g class="float"><path d="M120 150 Q170 70 250 110 Q236 108 226 116 Q252 128 262 150 Q238 132 214 136 Q180 140 150 158 Q136 166 120 150Z" fill="#cfe7f2"/><path d="M196 108 L206 86 L214 112Z" fill="#cfe7f2"/><circle cx="238" cy="116" r="2.4" fill="#0b3a66"/></g>
      <path d="M0 180 Q50 168 100 180 T200 180 T300 180 T400 180 V220 H0Z" fill="#0a5b7a"/><path d="M0 196 Q50 186 100 196 T200 196 T300 196 T400 196 V220 H0Z" fill="#08465f"/>
      <g fill="#ffffff55">${[[40,120,3],[60,90,2],[330,100,4],[350,70,2.5],[300,140,2]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`),

    compras: () => scenes._bags('#f7d6dc', '#e8a0ad', ['#c2185b', '#f2b134', '#1b1b2f', '#ef7b8b']),
    compras2: () => scenes._bags('#f6e6c8', '#e0bf7a', ['#1b1b2f', '#b8862b', '#c2185b', '#2a6f6a']),
    _bags: (a, b, c) => wrap(grad('g4', a, b),
      `<rect width="400" height="220" fill="url(#g4)"/><g fill="#ffffff55">${[0,1,2,3,4,5,6,7,8,9].map(i => `<rect x="${i * 44}" y="0" width="22" height="220"/>`).join('')}</g>
      ${[[70, 90, 70, 100, c[0]], [150, 70, 80, 120, c[1]], [240, 100, 64, 90, c[2]], [310, 80, 72, 110, c[3]]].map(([x, y, w, h, col], i) =>
        `<g class="${i % 2 ? 'float' : 'float2'}"><path d="M${x + w * .28} ${y} Q${x + w * .28} ${y - 26} ${x + w / 2} ${y - 26} Q${x + w * .72} ${y - 26} ${x + w * .72} ${y}" stroke="#1b1b2f" stroke-width="3" fill="none"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${col}"/><rect x="${x}" y="${y}" width="${w}" height="10" fill="#0002"/></g>`).join('')}
      <g transform="translate(222 44) rotate(18)"><path d="M0 0 H44 L56 12 L44 24 H0Z" fill="#fff"/><circle cx="44" cy="12" r="3" fill="${a}"/><text x="6" y="17" font-size="12" font-weight="700" fill="#c2185b" font-family="sans-serif">-70%</text></g>`),

    castelo: () => wrap(grad('g5', '#151a4a', '#6a3d7a'),
      `<rect width="400" height="220" fill="url(#g5)"/>${stars(50, 11)}
      ${[[90, 60, '#ffd166'], [300, 50, '#ef476f'], [200, 34, '#9be7ff'], [350, 100, '#ffd166']].map(([x, y, col], k) =>
        `<g class="burst" style="animation-delay:${k * .7}s" stroke="${col}" stroke-width="2" stroke-linecap="round">${[...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; return `<line x1="${x + Math.cos(a) * 8}" y1="${y + Math.sin(a) * 8}" x2="${x + Math.cos(a) * 26}" y2="${y + Math.sin(a) * 26}"/>`; }).join('')}</g>`).join('')}
      <g fill="#e9e3ff">
        <rect x="150" y="130" width="100" height="90"/><rect x="186" y="96" width="28" height="60"/><path d="M182 98 L200 40 L218 98Z"/>
        <rect x="140" y="110" width="20" height="110"/><path d="M137 112 L150 72 L163 112Z"/><rect x="240" y="110" width="20" height="110"/><path d="M237 112 L250 72 L263 112Z"/>
        <rect x="164" y="118" width="16" height="30"/><path d="M162 120 L172 92 L182 120Z"/><rect x="220" y="118" width="16" height="30"/><path d="M218 120 L228 92 L238 120Z"/>
      </g>
      <g fill="#7b6bc4"><path d="M182 98 L200 40 L218 98Z"/><path d="M137 112 L150 72 L163 112Z"/><path d="M237 112 L250 72 L263 112Z"/><path d="M162 120 L172 92 L182 120Z"/><path d="M218 120 L228 92 L238 120Z"/></g>
      <path d="M188 220 V186 Q200 170 212 186 V220Z" fill="#151a4a"/><g fill="#ffd166">${[[194,120],[203,120],[146,150],[246,150],[168,160],[226,160]].map(([x,y]) => `<rect class="win" x="${x}" y="${y}" width="5" height="9" rx="2"/>`).join('')}</g>
      <path d="M0 210 Q200 196 400 210 V220 H0Z" fill="#0d1033"/>`),

    cosmos: () => wrap(`<radialGradient id="g6" cx=".5" cy=".6" r=".8"><stop offset="0" stop-color="#3b1d6e"/><stop offset="1" stop-color="#0b0820"/></radialGradient><radialGradient id="p6"><stop offset="0" stop-color="#9be7ff"/><stop offset=".6" stop-color="#7a5cff" stop-opacity=".5"/><stop offset="1" stop-color="#7a5cff" stop-opacity="0"/></radialGradient>`,
      `<rect width="400" height="220" fill="url(#g6)"/>${stars(90, 21, '#fff', 220)}
      <circle cx="200" cy="120" r="70" fill="url(#p6)"/><g class="spin" style="transform-origin:200px 120px"><ellipse cx="200" cy="120" rx="58" ry="58" fill="none" stroke="#9be7ff" stroke-width="2" stroke-dasharray="4 8"/><ellipse cx="200" cy="120" rx="44" ry="44" fill="none" stroke="#f7c6ff" stroke-width="1.5" stroke-dasharray="12 6"/></g>
      <circle cx="70" cy="60" r="22" fill="#ff9f68"/><ellipse cx="70" cy="60" rx="38" ry="8" fill="none" stroke="#ffd7b8" stroke-width="3" transform="rotate(-18 70 60)"/>
      <circle cx="330" cy="160" r="30" fill="#4cc9a6"/><path d="M308 150 Q330 140 352 156" stroke="#2f9b7d" stroke-width="5" fill="none"/><circle cx="350" cy="40" r="9" fill="#f7c6ff"/>`),

    cinema: () => wrap(grad('g7', '#1a0f12', '#5a1520'),
      `<rect width="400" height="220" fill="url(#g7)"/>
      <path d="M40 0 L120 220 H-20Z" fill="#fff" opacity=".07"/><path d="M360 0 L420 220 H280Z" fill="#fff" opacity=".07"/>
      <g transform="rotate(-8 200 120)"><rect x="-20" y="150" width="440" height="50" fill="#111"/>${[...Array(23)].map((_, i) => `<rect x="${-14 + i * 20}" y="154" width="10" height="7" rx="1" fill="#e9d8a6"/><rect x="${-14 + i * 20}" y="189" width="10" height="7" rx="1" fill="#e9d8a6"/>`).join('')}${[0,1,2,3,4].map(i => `<rect x="${10 + i * 84}" y="165" width="70" height="20" fill="${['#e63946','#f4a261','#2a9d8f','#e9c46a','#e63946'][i]}" opacity=".85"/>`).join('')}</g>
      <g transform="translate(150 40) rotate(-6)"><rect x="0" y="30" width="110" height="70" rx="4" fill="#222"/><g class="clap" style="transform-origin:0 30px"><rect x="0" y="12" width="110" height="18" fill="#fff"/>${[0,1,2,3,4].map(i => `<path d="M${i * 24} 12 L${i * 24 + 12} 12 L${i * 24 + 4} 30 L${i * 24 - 8} 30Z" fill="#111"/>`).join('')}</g><text x="10" y="58" fill="#e9d8a6" font-family="sans-serif" font-size="11" font-weight="700">CENA 17</text><text x="10" y="80" fill="#e9d8a6" font-family="sans-serif" font-size="11">TAKE 1</text></g>`),

    savana: () => wrap(grad('g8', '#f4a261', '#e76f51'),
      `<rect width="400" height="220" fill="url(#g8)"/><circle cx="260" cy="130" r="56" fill="#ffd27a"/>${lights(14, ['#2a9d8f', '#ffd166', '#e63946', '#fff'])}
      <path d="M0 170 Q100 160 200 172 T400 166 V220 H0Z" fill="#7a3b1d"/>
      <g fill="#3d1f12"><path d="M60 172 L64 110 L68 172Z"/><ellipse cx="64" cy="108" rx="52" ry="12"/><ellipse cx="44" cy="100" rx="24" ry="8"/><ellipse cx="88" cy="102" rx="22" ry="7"/></g>
      <g fill="#3d1f12" class="float2"><path d="M300 172 L304 140 L308 172Z M320 172 L322 140 L326 172Z M296 146 Q300 128 330 130 Q338 132 334 146 Q316 150 296 146Z"/><path d="M326 136 L340 78 L348 80 L336 138Z"/><path d="M338 82 Q348 70 356 78 L352 84 Q346 82 342 86Z"/><path d="M342 74 L344 66 M348 74 L350 67" stroke="#3d1f12" stroke-width="2"/></g>`),

    coringa: () => scenes._cards('#1f5e3b', '#2f7d50'),
    coringa2: () => scenes._cards('#3b2f5e', '#5a4b8a'),
    _cards: (a, b) => wrap(`<radialGradient id="g9" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient>`,
      `<rect width="400" height="220" fill="url(#g9)"/>
      ${[-24, -8, 8, 24].map((r, i) => `<g transform="rotate(${r} 200 250)"><rect x="160" y="50" width="80" height="116" rx="8" fill="#fffdf6" stroke="#0002"/><text x="200" y="${118}" text-anchor="middle" font-size="40" font-family="Georgia,serif" fill="${i % 2 ? '#c1121f' : '#1b1b2f'}">${['♠', '♥', '♣', '?'][i]}</text><text x="170" y="70" font-size="12" font-family="Georgia,serif" fill="${i % 2 ? '#c1121f' : '#1b1b2f'}">${['A', 'K', 'Q', 'J'][i]}</text></g>`).join('')}`),

    estrada: () => wrap(grad('ga', '#ffb38a', '#3fb6b0') + grad('gr', '#2b2d42', '#4a4e69'),
      `<rect width="400" height="220" fill="url(#ga)"/>
      <g stroke="#fff6" stroke-width="10">${[...Array(9)].map((_, i) => { const a = Math.PI + i / 8 * Math.PI; return `<line x1="200" y1="120" x2="${200 + Math.cos(a) * 300}" y2="${120 + Math.sin(a) * 300}"/>`; }).join('')}</g>
      <circle cx="200" cy="120" r="40" fill="#ffe3a3"/><rect x="0" y="120" width="400" height="100" fill="#3fb6b0"/>
      <path d="M180 120 L220 120 L340 220 L60 220Z" fill="url(#gr)"/><g class="road" fill="#ffd166">${[0,1,2,3].map(i => `<path d="M${198 - i * 2} ${126 + i * 24} L${202 + i * 2} ${126 + i * 24} L${203 + i * 3} ${140 + i * 26} L${197 - i * 3} ${140 + i * 26}Z"/>`).join('')}</g>
      ${palm(70, 200, 1.1)}${palm(340, 210, 1.3)}${palm(120, 150, .5)}${palm(290, 150, .55)}`),

    wynwood: () => wrap('',
      `<rect width="400" height="220" fill="#f4efe6"/><g stroke="#00000010">${[...Array(12)].map((_, i) => `<line x1="0" y1="${i * 20}" x2="400" y2="${i * 20}"/>`).join('')}</g>
      <path d="M-10 60 Q80 10 160 70 T340 50 T420 80 V130 Q330 100 260 140 T80 120 T-10 150Z" fill="#ff5d8f"/>
      <path d="M-10 150 Q90 110 180 150 T420 130 V180 Q300 210 200 180 T-10 200Z" fill="#00bbf9"/>
      <circle cx="300" cy="70" r="44" fill="#fee440"/><circle cx="90" cy="180" r="30" fill="#9b5de5"/>
      <path d="M150 40 l20 30 l-34 6 z" fill="#00f5d4"/><g fill="#1b1b2f">${[...Array(30)].map((_, i) => `<circle cx="${(i * 53) % 400}" cy="${(i * 37) % 220}" r="${(i % 3) + 1}" opacity=".5"/>`).join('')}</g>
      <text x="200" y="125" text-anchor="middle" font-family="'Permanent Marker',cursive" font-size="44" fill="#1b1b2f" transform="rotate(-6 200 120)">Miami</text>`),

    retorno: () => wrap(grad('gb', '#fbd3c2', '#8ecae6'),
      `<rect width="400" height="220" fill="url(#gb)"/><circle cx="90" cy="170" r="50" fill="#ffe8b6"/>${cloud(300, 80, 1.2)}${cloud(120, 60, .8, .7)}
      <path d="M0 190 Q100 178 200 190 T400 186 V220 H0Z" fill="#219ebc"/><path d="M0 204 Q100 196 200 204 T400 200 V220 H0Z" fill="#126782"/>
      <path d="M60 160 Q200 150 330 50" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" fill="none"/>
      <g class="takeoff" transform="translate(300 64) rotate(-30)"><path d="M0 0 L70 0 Q82 0 82 6 Q82 12 70 12 L0 12 Q-6 6 0 0Z" fill="#fff"/><path d="M32 6 L16 -22 L26 -22 L52 6Z" fill="#e9eef5"/><path d="M32 6 L16 34 L26 34 L52 6Z" fill="#d6dfeb"/><path d="M2 4 L-6 -12 L4 -12 L12 4Z" fill="#fb8500"/></g>`)
  };

  /* Mapa estilizado da Flórida para a capa */
  const flPts = [[-87.6,31],[-85,31],[-84.86,30.7],[-82.2,30.57],[-81.45,30.7],[-81.3,29.9],[-81,29.2],[-80.6,28.4],[-80.45,27.5],[-80.05,26.7],[-80.1,25.8],[-80.35,25.2],[-80.9,25.15],[-81.2,25.6],[-81.7,25.9],[-82,26.5],[-82.6,27.4],[-82.8,27.9],[-82.7,28.7],[-83.3,29.2],[-83.9,29.9],[-84.4,30],[-85.4,29.7],[-86.1,30.3],[-87.6,30.3]];
  const P = (lon, lat) => [((lon + 85.6) * 62).toFixed(1), ((31.2 - lat) * 70).toFixed(1)];
  const florida = () => {
    const d = 'M' + flPts.map(([lo, la]) => P(lo, la).join(' ')).join(' L') + 'Z';
    const pin = (lon, lat, label, anchor = 'start', dx = 12) => {
      const [x, y] = P(lon, lat);
      return `<g class="pin"><circle cx="${x}" cy="${y}" r="9" fill="var(--accent)" opacity=".25"/><circle cx="${x}" cy="${y}" r="5" fill="var(--accent)" stroke="#fff" stroke-width="2"/><text x="${+x + (anchor === 'end' ? -dx : dx)}" y="${+y + 4}" text-anchor="${anchor}">${label}</text></g>`;
    };
    const [fx, fy] = P(-80.15, 26.07), [ox, oy] = P(-81.5, 28.42), [tx, ty] = P(-82.42, 28.04), [mx, my] = P(-80.19, 25.78);
    return `<svg viewBox="0 0 400 440" class="florida" role="img" aria-label="Mapa da rota: Fort Lauderdale, Orlando, Tampa e Miami">
      <path d="${d}" class="land"/>
      <path class="route" d="M${fx} ${fy} Q${+fx - 40} ${(+fy + +oy) / 2} ${ox} ${oy}"/>
      <path class="route r2" d="M${ox} ${oy} Q${(+ox + +tx) / 2} ${+oy - 30} ${tx} ${ty}"/>
      <path class="route r3" d="M${ox} ${oy} Q${+ox + 10} ${(+oy + +my) / 2} ${mx} ${my}"/>
      ${pin(-81.5, 28.42, 'Orlando · 10–21')}${pin(-82.42, 28.04, 'Tampa · 18', 'end')}${pin(-80.15, 26.07, 'FLL · chegada', 'end')}${pin(-80.19, 25.78, 'Miami · 21–23', 'end', 14)}
    </svg>`;
  };

  /* Cena da capa: noite mágica na Flórida — castelo, montanha-russa, skyline Art Déco e fogos */
  const hero = () => {
    const burst = (x, y, r, col, delay, n = 16) => `<g class="hb" style="animation-delay:${delay}s;transform-origin:${x}px ${y}px">${[...Array(n)].map((_, i) => {
      const a = i / n * Math.PI * 2, x2 = x + Math.cos(a) * r, y2 = y + Math.sin(a) * r;
      return `<line x1="${x + Math.cos(a) * r * .25}" y1="${y + Math.sin(a) * r * .25}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="3.2" fill="#fff"/>`;
    }).join('')}</g>`;
    const tower = (x, base, w, h, cap) => `<rect x="${x}" y="${base - h}" width="${w}" height="${h}"/><path d="M${x - 4} ${base - h} L${x + w / 2} ${base - h - cap} L${x + w + 4} ${base - h}Z"/>`;
    const deco = [[1010, 120, 70], [1086, 190, 56], [1148, 150, 64], [1218, 230, 50], [1274, 170, 72], [1352, 120, 60]];
    return `<svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090726"/><stop offset=".42" stop-color="#26185a"/><stop offset=".7" stop-color="#6b2a74"/><stop offset=".88" stop-color="#e2635c"/><stop offset="1" stop-color="#ffb35c"/></linearGradient>
        <radialGradient id="hmoon"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="#ffeeb0" stop-opacity=".35"/><stop offset="1" stop-color="#ffeeb0" stop-opacity="0"/></radialGradient>
        <linearGradient id="hwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f5c"/><stop offset="1" stop-color="#0c0a2a"/></linearGradient>
        <linearGradient id="hcastle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2f86"/><stop offset="1" stop-color="#1b1446"/></linearGradient>
      </defs>
      <rect width="1440" height="640" fill="url(#hsky)"/>
      <g class="hstars">${stars(60, 5, '#fff', 330)}</g>${stars(110, 17, '#fff', 380)}
      <circle cx="1190" cy="118" r="130" fill="url(#hmoon)"/><circle cx="1190" cy="118" r="44" fill="#fff7d6"/><circle cx="1206" cy="106" r="40" fill="#26185a" opacity=".18"/>
      ${burst(330, 150, 70, '#ffd166', 0)}${burst(720, 90, 90, '#ff6fb1', 1.1, 20)}${burst(560, 200, 55, '#7df9ff', 2.2)}${burst(930, 170, 64, '#b18cff', .6)}${burst(170, 250, 46, '#ff9f43', 1.7, 12)}
      <path d="M0 520 Q240 470 480 505 T960 492 T1440 500 V560 H0Z" fill="#2a1650" opacity=".8"/>
      <g fill="url(#hcastle)">
        <rect x="200" y="420" width="250" height="140"/>${tower(300, 430, 50, 120, 90)}${tower(250, 440, 28, 90, 60)}${tower(372, 440, 28, 90, 60)}${tower(204, 470, 22, 70, 46)}${tower(424, 470, 22, 70, 46)}
      </g>
      <g fill="#ffd36e" class="hwin">${[[318, 360], [336, 360], [262, 380], [384, 380], [232, 470], [290, 470], [350, 470], [410, 470], [320, 410]].map(([x, y], i) => `<rect style="animation-delay:${i * .3}s" x="${x}" y="${y}" width="7" height="12" rx="3.5"/>`).join('')}</g>
      <path d="M318 560 V520 Q325 504 332 520 V560Z" fill="#0c0a2a"/>
      <g stroke="#1d1446" stroke-width="5" fill="none"><path d="M520 560 Q560 380 640 380 Q720 380 720 460 Q720 520 660 520 Q610 520 620 470 Q640 410 720 420 Q820 430 860 560"/></g>
      <g stroke="#1d1446" stroke-width="2.5">${[540, 580, 640, 700, 760, 820].map(x => `<line x1="${x}" y1="560" x2="${x}" y2="${x < 640 ? 440 : 470}"/>`).join('')}</g>
      <circle r="6" fill="#ff6fb1" class="hcar"><animateMotion dur="7s" repeatCount="indefinite" path="M520 560 Q560 380 640 380 Q720 380 720 460 Q720 520 660 520 Q610 520 620 470 Q640 410 720 420 Q820 430 860 560"/></circle>
      <g fill="#1d1446">${deco.map(([x, h, w]) => `<rect x="${x}" y="${560 - h}" width="${w}" height="${h}"/>`).join('')}</g>
      <g fill="none" stroke-width="2.5" class="hneon">${deco.map(([x, h, w], i) => `<path d="M${x + 8} ${560 - h + 14} H${x + w - 8} M${x + w / 2} ${560 - h} V${560 - h - 18}" stroke="${['#ff6fb1', '#7df9ff', '#ffd166'][i % 3]}"/>`).join('')}</g>
      <g fill="#ffd36e" opacity=".8">${deco.flatMap(([x, h, w], i) => [...Array(Math.floor(h / 34))].map((_, k) => `<rect x="${x + 10 + (k % 2) * (w - 30)}" y="${560 - h + 30 + k * 30}" width="10" height="6"/>`)).join('')}</g>
      <rect y="556" width="1440" height="84" fill="url(#hwater)"/>
      <g class="hshimmer" stroke="#ffd36e" stroke-width="2" stroke-linecap="round" opacity=".55">${[[330, 580, 60], [300, 600, 110], [1190, 586, 70], [1160, 610, 130], [700, 596, 40], [920, 620, 50]].map(([x, y, w]) => `<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}"/>`).join('')}</g>
      ${palm(60, 600, 2.6, '#0a0820')}${palm(150, 620, 1.7, '#0a0820')}${palm(1390, 610, 2.4, '#0a0820')}${palm(1300, 630, 1.5, '#0a0820')}
    </svg>`;
  };

  return { scene: t => (scenes[t] || scenes.chegada)(), florida, hero };
})();
