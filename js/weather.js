/* Previsão do tempo via Open-Meteo (gratuita, sem chave). Cache de 1h no aparelho. */
window.WEATHER = (() => {
  const TTL = 60 * 60 * 1000;
  const mem = {};
  const CODES = [
    [[0, 1], 'sun', 'Céu limpo', '☀️'], [[2], 'partly', 'Sol entre nuvens', '⛅'], [[3], 'cloud', 'Nublado', '☁️'],
    [[45, 48], 'fog', 'Neblina', '🌫️'], [[51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82], 'rain', 'Chuva', '🌧️'],
    [[71, 73, 75, 77, 85, 86], 'cloud', 'Frio intenso', '🌨️'], [[95, 96, 99], 'storm', 'Tempestade', '⛈️']
  ];
  const describe = code => {
    const hit = CODES.find(([list]) => list.includes(code));
    return hit ? { kind: hit[1], text: hit[2], icon: hit[3] } : { kind: 'cloud', text: '—', icon: '🌡️' };
  };

  /* Ícones animados */
  const cloudPath = (x, y, s, fill) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${fill}" d="M10 40 Q0 40 0 30 Q0 20 12 20 Q14 6 30 6 Q44 6 48 18 Q62 16 64 28 Q66 40 54 40Z"/></g>`;
  const sun = (cx, cy, r) => `<g class="wx-sun" style="transform-origin:${cx}px ${cy}px">${[...Array(10)].map((_, i) => { const a = i / 10 * Math.PI * 2; return `<line x1="${cx + Math.cos(a) * (r + 6)}" y1="${cy + Math.sin(a) * (r + 6)}" x2="${cx + Math.cos(a) * (r + 16)}" y2="${cy + Math.sin(a) * (r + 16)}" stroke="#fff3b0" stroke-width="4" stroke-linecap="round"/>`; }).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe066"/><circle cx="${cx - r * .3}" cy="${cy - r * .3}" r="${r * .45}" fill="#fff6c4" opacity=".7"/>`;
  const drops = n => [...Array(n)].map((_, i) => `<line class="wx-drop" style="animation-delay:${(i * .23).toFixed(2)}s" x1="${34 + i * 12}" y1="70" x2="${30 + i * 12}" y2="82" stroke="#bfe3ff" stroke-width="3.5" stroke-linecap="round"/>`).join('');
  const ICON = {
    sun: () => sun(60, 50, 24),
    partly: () => sun(46, 38, 18) + `<g class="wx-drift">${cloudPath(36, 34, 1.15, '#fff')}</g>`,
    cloud: () => `<g class="wx-drift2">${cloudPath(14, 18, .9, '#e8eef7')}</g><g class="wx-drift">${cloudPath(34, 34, 1.15, '#fff')}</g>`,
    rain: () => `<g class="wx-drift">${cloudPath(22, 14, 1.2, '#eef4fb')}</g>${drops(6)}`,
    storm: () => `<g>${cloudPath(22, 10, 1.2, '#c9cfe6')}</g><path class="wx-bolt" d="M62 56 L50 76 L60 76 L52 96 L74 70 L63 70 L70 56Z" fill="#ffd60a"/>${drops(4)}`,
    fog: () => `${cloudPath(28, 8, 1, '#fff')}${[0, 1, 2].map(i => `<rect class="wx-fog" style="animation-delay:${i * .6}s" x="${16 + i * 6}" y="${60 + i * 12}" width="${80 - i * 10}" height="6" rx="3" fill="#fff" opacity=".85"/>`).join('')}`
  };
  const icon = kind => `<svg viewBox="0 0 120 100" aria-hidden="true">${(ICON[kind] || ICON.cloud)()}</svg>`;

  const tip = (d, kind) => {
    const t = [];
    if (kind === 'storm') t.push('⛈️ Tempestade à vista: parques fecham atrações externas com raios. Tenham um plano indoor.');
    else if (d.rain >= 50) t.push('☔ Chance alta de chuva: capa na mochila — e as atrações indoor salvam o dia.');
    else if (d.rain >= 30) t.push('🌂 Pode pingar à tarde: levem uma capa leve.');
    if (d.min <= 13) t.push('🧥 Noite fria: casaco para os fogos e shows noturnos.');
    if (d.max >= 28) t.push('🧴 Sol forte: protetor solar e garrafinha d’água.');
    return t.length ? t.join(' ') : '😎 Clima perfeito para aproveitar o dia inteiro.';
  };

  const load = key => {
    if (mem[key]) return mem[key];
    const c = TRIP.cities[key];
    mem[key] = (async () => {
      try {
        const cached = JSON.parse(localStorage.getItem('wx-' + key) || 'null');
        if (cached && Date.now() - cached.at < TTL) return cached.data;
      } catch (e) { /* sem storage */ }
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}` +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
        '&current=temperature_2m,weather_code&timezone=America%2FNew_York&forecast_days=16&past_days=14';
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      const data = { current: j.current, days: {} };
      j.daily.time.forEach((d, i) => {
        data.days[d] = {
          code: j.daily.weather_code[i], max: Math.round(j.daily.temperature_2m_max[i]),
          min: Math.round(j.daily.temperature_2m_min[i]), rain: j.daily.precipitation_probability_max[i]
        };
      });
      try { localStorage.setItem('wx-' + key, JSON.stringify({ at: Date.now(), data })); } catch (e) {}
      return data;
    })().catch(() => { delete mem[key]; return null; });
    return mem[key];
  };

  /* Card animado de clima */
  const LO = 5, HI = 33;
  const pos = t => Math.max(0, Math.min(100, (t - LO) / (HI - LO) * 100));
  const fill = async (el, cityKey, date) => {
    const city = TRIP.cities[cityKey];
    const data = await load(cityKey);
    if (!el.isConnected) return;
    const f = data && data.days[date];
    const live = !!(f && f.max != null);
    const d = live ? f : { max: city.avg.max, min: city.avg.min, rain: null, code: 2 };
    const w = describe(d.code);
    el.className = `card wxc wx-${w.kind}`;
    el.innerHTML = `
      <div class="wxc-art">${icon(w.kind)}</div>
      <div class="wxc-main">
        <span class="wxc-k">${live ? 'Previsão' : 'Média de dezembro'} · ${city.name}</span>
        <span class="wxc-temp">${d.max}°</span>
        <span class="wxc-desc">${live ? w.text : 'Clima típico da época'}</span>
      </div>
      <div class="wxc-bars">
        <div class="wxc-row"><span>${d.min}°</span><div class="wxc-range"><i style="left:${pos(d.min)}%;width:${pos(d.max) - pos(d.min)}%"></i></div><span>${d.max}°</span></div>
        ${d.rain != null ? `<div class="wxc-row"><span>💧</span><div class="wxc-rain"><i style="width:${d.rain}%"></i></div><span>${d.rain}%</span></div>` : ''}
      </div>
      <p class="wxc-tip">${live ? tip(d, w.kind) : (data ? 'A previsão real aparece até 16 dias antes da data.' : 'Sem conexão com a previsão agora — mostrando a média da época.')}</p>`;
  };

  const current = async cityKey => {
    const data = await load(cityKey);
    if (!data || !data.current) return null;
    return { temp: Math.round(data.current.temperature_2m), ...describe(data.current.weather_code) };
  };

  return { fill, current, describe };
})();
