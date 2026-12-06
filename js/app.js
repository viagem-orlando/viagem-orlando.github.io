{
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DAYS = TRIP.days;
  const view = $('#view');
  const MONTH = 'dezembro';

  /* ---------- Datas ---------- */
  const sim = new URLSearchParams(location.search).get('data'); // ?data=2026-12-14 simula outro dia
  const etParts = () => {
    const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    const o = Object.fromEntries(f.formatToParts(new Date()).map(p => [p.type, p.value]));
    return { date: `${o.year}-${o.month}-${o.day}`, mins: (+o.hour % 24) * 60 + +o.minute };
  };
  const today = () => (sim && /^\d{4}-\d{2}-\d{2}$/.test(sim) ? sim : etParts().date);
  const todayDay = () => DAYS.find(d => d.date === today());
  const dayNum = d => +d.date.slice(8);
  const price = p => ({ $: 'até US$20', $$: 'US$20–40', $$$: 'US$40+' }[p] || '');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Encantamento: partículas por tema ---------- */
  const FX = {
    home:     { g: ['❄', '✦', '❅', '·'], mode: 'fall', n: 34 },
    chegada:  { g: ['☁'], mode: 'drift', n: 8 },
    ilhas:    { g: ['✦', '✧', '⋆'], mode: 'float', n: 22 },
    mar:      { g: ['○', '◦', '°'], mode: 'rise', n: 24 },
    compras:  { g: ['♦', '●', '■', '♥'], mode: 'fall', n: 22 },
    compras2: { g: ['✦', '●', '◆'], mode: 'fall', n: 22 },
    castelo:  { g: ['✦', '✧', '⋆', '·'], mode: 'fall', n: 30 },
    cosmos:   { g: ['✦', '·', '⋆', '✧'], mode: 'twinkle', n: 34 },
    cinema:   { g: ['★', '✦'], mode: 'twinkle', n: 20 },
    savana:   { g: ['•'], mode: 'firefly', n: 18 },
    coringa:  { g: ['♠', '♥', '♣', '♦'], mode: 'float', n: 16 },
    coringa2: { g: ['♠', '♥', '♣', '♦'], mode: 'float', n: 16 },
    estrada:  { g: ['✦', '·'], mode: 'float', n: 14 },
    wynwood:  { g: ['●', '✱', '◆'], mode: 'pop', n: 18 },
    retorno:  { g: ['☁', '✦'], mode: 'drift', n: 10 }
  };
  const particles = theme => {
    const fx = FX[theme];
    if (!fx || reduced) return '';
    const n = innerWidth < 600 ? Math.ceil(fx.n * .55) : fx.n; // menos partículas no celular
    return `<div class="fx fx-${fx.mode}" aria-hidden="true">${[...Array(n)].map((_, i) => {
      const s = (Math.random() * .9 + .6).toFixed(2);
      return `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;font-size:${(s * 14).toFixed(1)}px;animation-delay:-${(Math.random() * 12).toFixed(1)}s;animation-duration:${(7 + Math.random() * 9).toFixed(1)}s">${fx.g[i % fx.g.length]}</i>`;
    }).join('')}</div>`;
  };

  /* Rastro de brilhos no cursor (só em mouse) e cartões que inclinam */
  if (!reduced && matchMedia('(pointer: fine)').matches) {
    let last = 0;
    addEventListener('pointermove', e => {
      const now = performance.now();
      if (now - last < 45) return; last = now;
      const s = document.createElement('span');
      s.className = 'spark'; s.textContent = ['✦', '✧', '⋆'][Math.floor(Math.random() * 3)];
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }, { passive: true });
    addEventListener('pointermove', e => {
      const t = e.target.closest && e.target.closest('.ticket');
      document.querySelectorAll('.ticket.tilt').forEach(x => { if (x !== t) { x.classList.remove('tilt'); x.style.transform = ''; } });
      if (!t) return;
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      t.classList.add('tilt');
      t.style.transform = `perspective(700px) rotateY(${px * 12}deg) rotateX(${-py * 10}deg) translateY(-6px)`;
      t.style.setProperty('--mx', `${(px + .5) * 100}%`);
    }, { passive: true });
  }

  /* ---------- Componentes ---------- */
  const bar = pr => pr ? `<div class="prog" role="progressbar" aria-valuenow="${pr.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pr.pct}%"></i></div><p class="prog-t">${pr.done} de ${pr.total} feitos</p>` : '';
  const foodCard = r => `<article class="food">
      <h4>${esc(r.name)}</h4><p>${esc(r.kind)}</p>
      ${r.note ? `<p class="muted">${esc(r.note)}</p>` : ''}
      <p class="price"><b>${esc(r.usd || price(r.price))}</b>${r.usd ? ' / pessoa' : ''}${r.where ? ` · ${esc(r.where)}` : ''}</p>
      ${r.best ? `<span class="badge">${esc(r.best)}</span>` : ''}
    </article>`;
  const foodList = day => {
    if (!day.food) return [];
    if (day.food.groups) return day.food.groups.map(g => ({ title: TRIP.foodGroups[g].title, list: TRIP.foodGroups[g].list }));
    return day.food.list.length ? [{ title: day.food.note, list: day.food.list }] : [];
  };

  /* ---------- Início ---------- */
  const homeStatus = () => {
    const t = today(), d = todayDay();
    if (t < TRIP.start) return `<p class="h-lead">Faltam</p><div class="count" id="count"></div><p class="h-lead">para a magia começar em Fort Lauderdale ✈️</p>`;
    if (t > TRIP.end) return `<p class="lead big">Que viagem! ✦</p><p class="lead">${CHECK_TOTAL()} atrações e passeios marcados como feitos.</p>`;
    const nx = nextItem(d);
    return `<a class="today" href="#dia-${d.id}" data-dt="${d.theme}">
        <span class="today-k">Hoje · ${d.dow}, ${dayNum(d)} de ${MONTH}</span>
        <strong>${d.icon} ${esc(d.title)}</strong>
        <span>${d.hours ? `Abre ${esc(d.hours.open)} · fecha ${esc(d.hours.close)}` : esc(d.sub)}</span>
        ${nx ? `<span class="next">Agora/próximo: <b>${esc(nx)}</b></span>` : ''}
        <span class="wx-now" id="wxnow"></span>
        <span class="go">Abrir o dia →</span>
      </a>`;
  };
  const nextItem = d => {
    if (!d.timeline) return null;
    const m = etParts().mins;
    const timed = d.timeline.map(x => { const r = /(\d{2})h(\d{2})/.exec(x.t); return r ? { x, start: +r[1] * 60 + +r[2] } : null; }).filter(Boolean);
    if (!timed.length) return null;
    const cur = [...timed].reverse().find(o => o.start <= m) || timed[0];
    return `${cur.x.t} · ${cur.x.title || cur.x.text}`;
  };
  const CHECK_TOTAL = () => DAYS.reduce((a, d) => a + ((CHECK.progress(d) || {}).done || 0), 0);

  const renderHome = () => {
    document.documentElement.dataset.dt = 'home';
    const tot = DAYS.reduce((a, d) => { const p = CHECK.progress(d); return p ? [a[0] + p.done, a[1] + p.total] : a; }, [0, 0]);
    const todo = TRIP.guide.todo.length, todoDone = CHECK.count('todo');
    view.innerHTML = `
      <section class="hero2">
        <div class="h-sky">${ART.hero()}</div>
        ${particles('home')}
        <div class="h-inner">
          <p class="h-kick"><span>✦</span> Família em viagem · dezembro de 2026 <span>✦</span></p>
          <h1 class="h-title"><span class="h-l1">Orlando</span><span class="h-amp">&amp;</span><span class="h-l2">Miami</span></h1>
          <p class="h-sub">14 dias de parques, magia de Natal, compras e mar azul-turquesa.</p>
          ${homeStatus()}
          <a class="h-cta" href="#inicio" data-go="days">Escolher um dia <span aria-hidden="true">✨</span></a>
        </div>
      </section>
      <section class="band days-band" id="days">
        <div class="sec-head"><div><p class="eyebrow">Sua jornada</p><h2>Escolha um dia</h2></div>
          <div class="arrows"><button class="arr" data-scroll="-1" aria-label="Dias anteriores">‹</button><button class="arr" data-scroll="1" aria-label="Próximos dias">›</button></div></div>
        <div class="tickets" id="tickets">
          ${DAYS.map(d => { const p = CHECK.progress(d); return `
            <a class="ticket${d.date === today() ? ' is-today' : ''}${d.date < today() ? ' is-past' : ''}" href="#dia-${d.id}" data-dt="${d.theme}">
              <div class="t-art">${ART.scene(d.theme)}<span class="t-ic">${d.icon}</span></div>
              <div class="t-body">
                <span class="t-date"><b>${dayNum(d)}</b> ${d.dow.split('-')[0].toLowerCase()} · ${TRIP.cities[d.city].name}</span>
                <h3>${esc(d.title)}</h3><p>${esc(d.tagline || d.sub)}</p>
                ${p ? `<div class="prog sm"><i style="width:${p.pct}%"></i></div>` : ''}
              </div>
              <span class="shine" aria-hidden="true"></span>
            </a>`; }).join('')}
        </div>
      </section>
      <section class="band route-band">
        <div class="rb-map">${ART.florida()}</div>
        <div class="rb-txt">
          <p class="eyebrow">Nossa rota</p><h2>Do castelo à areia de South Beach</h2>
          <p class="rb-p">Chegada por Fort Lauderdale, onze noites em Orlando — com um pulo na savana de Tampa — e duas noites de Art Déco em Miami.</p>
          <div class="stats">
            <div class="stat"><b>${tot[0]}<small>/${tot[1]}</small></b><span>atrações e passeios feitos</span></div>
            <a class="stat" href="#guia"><b>${todoDone}<small>/${todo}</small></b><span>pendências resolvidas →</span></a>
            <div class="stat"><b>6</b><span>parques para explorar</span></div>
            <a class="stat" href="#mapa"><b>17</b><span>lugares no mapa →</span></a>
          </div>
        </div>
      </section>`;
    const tk = $('#tickets'), cur = $('.is-today', tk) || $('.ticket:not(.is-past)', tk);
    if (cur) tk.scrollLeft = cur.offsetLeft - tk.offsetLeft - 8;
    view.querySelectorAll('[data-scroll]').forEach(b => b.onclick = () => tk.scrollBy({ left: +b.dataset.scroll * tk.clientWidth * .8, behavior: 'smooth' }));
    tk.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') tk.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 260, behavior: 'smooth' }); });
    const sky = $('.h-sky svg'); if (sky && innerWidth < 700) sky.setAttribute('viewBox', '120 0 620 640');
    $('[data-go=days]').onclick = e => { e.preventDefault(); $('#days').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };
    const c = $('#count');
    if (c) tickCountdown(c);
    const wn = $('#wxnow'), td = todayDay();
    if (wn && td) WEATHER.current(td.city).then(w => { if (w && wn.isConnected) wn.textContent = `${w.icon} ${w.temp}° agora em ${TRIP.cities[td.city].name}`; });
  };
  let timer;
  const tickCountdown = el => {
    clearInterval(timer);
    const target = Date.parse(TRIP.departure);
    const base = sim ? Date.parse(sim + 'T12:00:00-05:00') - Date.now() : 0;
    const labels = ['dias', 'horas', 'min', 'seg'];
    el.innerHTML = labels.map(l => `<span class="cd"><b>00</b><small>${l}</small></span>`).join('');
    const bs = el.querySelectorAll('b');
    const draw = () => {
      if (!el.isConnected) return clearInterval(timer);
      const s = Math.max(0, Math.floor((target - Date.now() - base) / 1000));
      [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60].forEach((n, i) => {
        const v = String(n).padStart(2, '0');
        if (bs[i].textContent !== v) { bs[i].textContent = v; bs[i].classList.remove('flip'); void bs[i].offsetWidth; bs[i].classList.add('flip'); }
      });
    };
    draw(); timer = setInterval(draw, 1000);
  };

  /* Barra do horário do parque (6h–24h) com o ponto de chegada */
  const clock = h => {
    const toM = s => { const r = /(\d{1,2})h(\d{2})?/.exec(s || ''); return r ? +r[1] * 60 + (+r[2] || 0) : null; };
    const o = toM(h.open), c = toM(h.close);
    if (o == null || c == null) return '';
    let a = toM(h.arrive);
    if (/min antes/.test(h.arrive)) a = o - Math.max(...h.arrive.match(/\d+/g).map(Number));
    else if (a == null) a = o;
    const L = 6 * 60, R = 24 * 60, p = m => ((m - L) / (R - L) * 100).toFixed(1);
    return `<div class="clock" aria-hidden="true">
        <div class="ck-track"><i class="ck-open" style="left:${p(o)}%;width:${(p(c) - p(o)).toFixed(1)}%"></i><span class="ck-pin" style="left:${p(a)}%"></span></div>
        <div class="ck-ticks">${[6, 9, 12, 15, 18, 21, 24].map(t => `<span style="left:${p(t * 60)}%">${t}h</span>`).join('')}</div>
      </div>`;
  };

  /* ---------- Dia ---------- */
  const renderDay = id => {
    const i = DAYS.findIndex(d => d.id === id);
    if (i < 0) return renderHome();
    const d = DAYS[i], prev = DAYS[i - 1], next = DAYS[i + 1];
    document.documentElement.dataset.dt = d.theme;
    const pr = CHECK.progress(d);
    const h = d.hours;
    const status = { oficial: 'Horário oficial', calendário: 'Calendário do parque', reportado: 'Horário reportado', referência: 'Referência' };
    view.innerHTML = `
      <nav class="daystrip" aria-label="Todos os dias da viagem">
        <div class="ds-track" id="ds">
          <span class="ds-sep">Orlando</span>
          ${DAYS.map(x => `${x.id === '21' ? '<span class="ds-sep">Miami</span>' : ''}<a href="#dia-${x.id}" class="ds-i${x.id === d.id ? ' on' : ''}${x.date === today() ? ' today' : ''}" data-dt="${x.theme}"${x.id === d.id ? ' aria-current="page"' : ''}>
            <span class="ds-ic">${x.icon}</span><b>${dayNum(x)}</b><small>${x.dow.slice(0, 3).toLowerCase()}</small></a>`).join('')}
        </div>
      </nav>
      <header class="dhead">
        <div class="d-art">${ART.scene(d.theme)}</div>
        ${particles(d.theme)}
        <div class="d-txt">
          <p class="d-dow"><span class="d-chip">${d.icon} ${d.dow}</span><span class="d-chip">📍 ${TRIP.cities[d.city].name}</span></p>
          <p class="d-num">${dayNum(d)}<small>de ${MONTH}</small></p>
          <h1>${esc(d.title)}</h1>
          <p class="d-tag">${esc(d.tagline || d.sub)}</p>
        </div>
      </header>
      <div class="band dbody">
        <div class="facts">
          ${h ? `<section class="card hours">
              <h2 class="h-sm">⏰ Relógio do parque</h2>
              <div class="hr-big"><div><small>Abre</small><b>${esc(h.open)}</b></div><span class="hr-arrow" aria-hidden="true">→</span><div><small>Fecha</small><b>${esc(h.close)}</b></div></div>
              ${clock(h)}
              <p class="hr-arrive"><span>🏃</span> Chegar: <b>${esc(h.arrive)}</b></p>
              ${h.event ? `<p class="event">🎄 ${esc(h.event)}</p>` : ''}
              ${h.note ? `<p class="muted">${esc(h.note)}</p>` : ''}
              <p class="src">${status[h.status] || ''} · confirme no app no dia</p>
            </section>` : ''}
          ${d.city ? `<section class="card wxc loading" id="wx"><div class="wxc-main"><span class="wxc-k">Previsão do tempo</span><span class="wxc-desc">Consultando as nuvens…</span></div></section>` : ''}
        </div>
        ${d.intro ? `<p class="intro">${esc(d.intro)}</p>` : ''}
        ${d.route ? renderRoute(d, pr) : ''}
        ${d.timeline ? renderTimeline(d, pr) : ''}
        ${d.steps ? `<ol class="steps">${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="outro">${esc(d.outro)}</p>` : ''}
        ${!d.route && d.tactics ? `<section class="card tactics"><h2 class="h-sm">Dicas do dia</h2><ul>${d.tactics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>` : ''}
        ${d.priorities ? `<section class="card prio"><h2 class="h-sm">⭐ Prioridades</h2><ul>${d.priorities.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>` : ''}
        ${d.notes ? d.notes.map(n => `<p class="note">${esc(n)}</p>`).join('') : ''}
        ${foodList(d).length ? `<section class="food-sec" id="comer"><h2>Onde comer</h2>
            ${d.food.note && d.food.groups ? `<p class="muted">${esc(d.food.note)}</p>` : ''}
            ${foodList(d).map(g => `<h3 class="h-sm">${esc(g.title)}</h3><div class="foods">${g.list.map(foodCard).join('')}</div>`).join('')}
          </section>` : ''}
        ${d.places.length || d.links ? `<section class="links"><h2 class="h-sm">Como chegar e links</h2><div class="chips">
            ${d.places.map(k => { const p = TRIP.places[k]; return `<a class="chip" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ', Florida')}">📍 ${esc(p.name)}</a>`; }).join('')}
            ${(d.links || []).map(l => `<a class="chip" target="_blank" rel="noopener" href="${esc(l.url)}">${esc(l.label)} ↗</a>`).join('')}
          </div></section>` : ''}
        <nav class="dnext" aria-label="Dia anterior e próximo">
          ${prev ? `<a href="#dia-${prev.id}" class="dn" data-dt="${prev.theme}"><small>‹ Dia anterior</small><b>${prev.icon} ${dayNum(prev)} · ${esc(prev.title)}</b></a>` : '<span></span>'}
          ${next ? `<a href="#dia-${next.id}" class="dn nx" data-dt="${next.theme}"><small>Próximo dia ›</small><b>${next.icon} ${dayNum(next)} · ${esc(next.title)}</b></a>` : '<span></span>'}
        </nav>
      </div>`;
    const ds = $('#ds'), on = $('.on', ds);
    if (on) ds.scrollLeft = on.offsetLeft - ds.clientWidth / 2 + on.offsetWidth / 2;
    const wx = $('#wx');
    if (wx) WEATHER.fill(wx, d.city, d.date);
    bindChecks(d);
  };

  const renderRoute = (d, pr) => `
    <section class="route">
      <div class="sec-head"><div><p class="eyebrow">A ordem que foge das filas</p><h2>${esc(d.routeTitle || 'Rota anti-fila')}</h2></div></div>
      <div class="prog-wrap">${bar(pr)}</div>
      <section class="card tactics"><h3 class="h-sm">Táticas para fugir das filas</h3><ul>${d.tactics.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>
      <ol class="trail">
        ${d.route.map((s, si) => `<li class="station">
          <span class="st-n" aria-hidden="true">${si + 1}</span>
          <div class="st-body"><h3>${esc(s.area)}</h3><p class="when">${esc(s.when)}</p>
            <ul class="checks">${s.items.map((it, ii) => { const id = `${si}-${ii}`; return `<li>
              ${chkRow(d, id, `${esc(it.n)}${it.star ? ` <span class="star" title="Prioridade">${'★'.repeat(it.star)}</span>` : ''}${it.opt ? ' <em class="opt">opcional</em>' : ''}${it.note ? ` <em class="opt">${esc(it.note)}</em>` : ''}`, it.n, `${si}|${ii}`)}
              ${it.warn ? `<p class="warn">⚠️ ${esc(it.warn)}</p>` : ''}</li>`; }).join('')}</ul>
          </div></li>`).join('')}
      </ol>
    </section>`;

  const renderTimeline = (d, pr) => `
    <section class="tl-sec">
      <div class="sec-head"><div><p class="eyebrow">Programação</p><h2>${esc(d.routeTitle || 'Programação')}</h2></div></div>
      ${pr ? `<div class="prog-wrap">${bar(pr)}</div>` : ''}
      <ol class="tl">
        ${d.timeline.map((x, i) => { const id = 't' + i, on = CHECK.is('d' + d.id, id); return `<li class="tl-i">
          <span class="tl-t">${esc(x.t)}</span>
          <div class="tl-b">
            ${x.check ? chkRow(d, id, `<b>${x.icon} ${esc(x.title)}</b>`, x.title, 't|' + i) : `<p class="tl-h">${x.icon} ${x.title ? `<b>${esc(x.title)}</b>` : ''}${x.title ? '' : esc(x.text)}</p>`}
            ${x.title ? `<p>${esc(x.text)}</p>` : ''}
            ${x.tags ? `<div class="tags">${x.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
            ${x.warn ? `<p class="warn">ℹ️ ${esc(x.warn)}</p>` : ''}
            ${x.food ? `<a class="mini" href="#comer" data-jump>${TRIP.foodGroups[x.food].list.map(r => esc(r.name)).join(' · ')} ↓</a>` : ''}
          </div></li>`; }).join('')}
      </ol>
    </section>`;

  /* Linha de checklist. Se a atração tiver ficha (js/attractions.js), o nome vira um botão que abre foto + resumo. */
  const chkRow = (d, id, html, name, ref) => {
    const on = CHECK.is('d' + d.id, id);
    const input = `<input type="checkbox" data-id="${id}"${on ? ' checked' : ''}><span class="box" aria-hidden="true"></span>`;
    if (!(window.ATT && ATT[name])) return `<label class="chk${on ? ' done' : ''}">${input}<span class="lbl">${html}</span></label>`;
    return `<div class="chk chk-att${on ? ' done' : ''}"><label class="boxl" aria-label="Marcar ${esc(name)} como feito">${input}</label>
      <button type="button" class="lbl att" data-att="${esc(ref)}" aria-haspopup="dialog">${html}<span class="att-i" aria-hidden="true">📷 ver</span></button></div>`;
  };

  /* ---------- Ficha da atração (foto + resumo) ---------- */
  const LVL = ['', 'Tranquila', 'Moderada', 'Radical'];
  let sheet = null, lastFocus = null;
  const closeSheet = () => {
    if (!sheet) return;
    const s = sheet; sheet = null;
    document.documentElement.classList.remove('sheet-open');
    s.classList.remove('in');
    setTimeout(() => s.remove(), reduced ? 0 : 260);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  };
  const openAtt = (d, ref) => {
    const [a, b] = ref.split('|');
    let name, area, star = 0, warn = '', id;
    if (a === 't') { const x = d.timeline[+b]; name = x.title; area = x.t; id = 't' + b; }
    else { const s = d.route[+a], it = s.items[+b]; name = it.n; area = s.area; star = it.star || 0; warn = it.warn || ''; id = `${a}-${b}`; }
    const info = ATT[name]; if (!info) return;
    closeSheet();
    lastFocus = document.activeElement;
    const inp = view.querySelector(`input[data-id="${id}"]:not([data-scope])`);
    const where = d.routeTitle ? d.title : (d.city === 'miami' ? 'Miami' : d.title);
    const file = info.img;
    const src = file && `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`;
    const more = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(name + ' ' + where)}`;
    const doneTxt = on => on ? '✓ Já fomos!' : 'Marcar como feito';
    const el = document.createElement('div');
    el.className = 'sheet-bg';
    el.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t" tabindex="-1">
        <span class="sh-grab" aria-hidden="true"></span>
        <button type="button" class="sh-x" aria-label="Fechar">×</button>
        <figure class="sh-img">
          <div class="sh-art">${ART.scene(d.theme)}</div>
          ${src ? `<img src="${src}" alt="Foto: ${esc(name)}" decoding="async">
            <figcaption><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">Foto: Wikimedia Commons ↗</a></figcaption>` : `<a class="sh-gal" href="${more}" target="_blank" rel="noopener">📸 Ver fotos reais ↗</a>`}
        </figure>
        <div class="sh-body">
          <p class="eyebrow">${esc(area)} · ${esc(where)}</p>
          <h2 id="sh-t">${esc(name)}${star ? ` <span class="star" title="Prioridade">${'★'.repeat(star)}</span>` : ''}</h2>
          <div class="sh-tags">
            ${info.type ? `<span>${esc(info.type)}</span>` : ''}
            ${info.lvl ? `<span class="lv lv${info.lvl}" title="Intensidade"><i></i><i></i><i></i>${LVL[info.lvl]}</span>` : ''}
            ${info.indoor ? '<span>🏠 Coberta</span>' : ''}
          </div>
          <p class="sh-sum">${esc(info.sum)}</p>
          ${warn ? `<p class="warn">⚠️ ${esc(warn)}</p>` : ''}
          <div class="sh-act">
            ${inp ? `<button type="button" class="sh-done${inp.checked ? ' on' : ''}" aria-pressed="${inp.checked}">${doneTxt(inp.checked)}</button>` : ''}
            <a class="sh-more" href="${more}" target="_blank" rel="noopener">📸 Mais fotos ↗</a>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);
    sheet = el;
    document.documentElement.classList.add('sheet-open');
    const box = $('.sheet', el), img = $('img', el);
    if (img) {
      const show = () => img.classList.add('ok');
      img.onload = show; if (img.complete && img.naturalWidth) show();
      img.onerror = () => { img.remove(); $('figcaption', el)?.remove(); };
    }
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('.sh-x')) closeSheet(); });
    const db = $('.sh-done', el);
    if (db) db.onclick = () => {
      inp.click(); // dispara o mesmo "change" da lista: salva, atualiza progresso e confete
      db.classList.toggle('on', inp.checked); db.setAttribute('aria-pressed', inp.checked); db.textContent = doneTxt(inp.checked);
    };
    // arrastar para baixo fecha (iPhone)
    let y0 = null, dy = 0;
    box.addEventListener('touchstart', e => { y0 = box.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    box.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); box.style.transform = dy ? `translateY(${dy}px)` : ''; }, { passive: true });
    box.addEventListener('touchend', () => { if (y0 == null) return; y0 = null; box.style.transform = ''; if (dy > 90) closeSheet(); });
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    box.focus({ preventScroll: true });
  };
  document.addEventListener('keydown', e => {
    if (!sheet) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') { // mantém o foco dentro da ficha
      const f = [...sheet.querySelectorAll('button, a[href]')]; if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener('hashchange', closeSheet);

  const bindChecks = d => {
    view.querySelectorAll('input[type=checkbox][data-id]').forEach(inp => inp.addEventListener('change', () => {
      const scope = inp.dataset.scope || 'd' + d.id;
      CHECK.set(scope, inp.dataset.id, inp.checked);
      inp.closest('.chk').classList.toggle('done', inp.checked);
      if (scope === 'todo') return;
      const pr = CHECK.progress(d), w = $('.prog-wrap', view);
      if (w) w.innerHTML = bar(pr);
      if (inp.checked && pr && pr.done === pr.total) CHECK.confetti();
    }));
    view.querySelectorAll('[data-att]').forEach(b => b.onclick = () => openAtt(d, b.dataset.att));
    view.querySelectorAll('[data-jump]').forEach(a => a.onclick = e => { e.preventDefault(); $('#comer').scrollIntoView({ behavior: 'smooth' }); });
  };

  /* ---------- Mapa ---------- */
  const renderMap = () => {
    document.documentElement.dataset.dt = 'home';
    const withPlaces = DAYS.filter(d => d.places.length);
    view.innerHTML = `
      <section class="band page-head"><h1>Mapa da viagem</h1><p class="tag">Toque num ponto para ver o dia e abrir a rota no Google Maps.</p>
        <div class="chips filter" role="group" aria-label="Filtrar por dia">
          <button class="chip on" data-f="all">Todos</button>
          ${withPlaces.map(d => `<button class="chip" data-f="${d.id}">${d.icon} ${dayNum(d)}/12</button>`).join('')}
        </div></section>
      <div class="mapbox" id="map"></div>`;
    TRIPMAP.mount($('#map'));
    view.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
      view.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b));
      TRIPMAP.filter(b.dataset.f);
    });
  };

  /* ---------- Restaurantes ---------- */
  const renderFood = () => {
    document.documentElement.dataset.dt = 'home';
    const draw = f => DAYS.filter(d => foodList(d).length).map(d => {
      const groups = foodList(d).map(g => ({ ...g, list: g.list.filter(r => f === 'all' || r.price === f) })).filter(g => g.list.length);
      if (!groups.length) return '';
      return `<section class="food-day" data-dt="${d.theme}"><h2><a href="#dia-${d.id}">${dayNum(d)}/12 · ${d.icon} ${esc(d.title)}</a></h2>
        ${groups.map(g => `<h3 class="h-sm">${esc(g.title)}</h3><div class="foods">${g.list.map(foodCard).join('')}</div>`).join('')}</section>`;
    }).join('') || '<p class="empty">Nenhum restaurante nessa faixa de preço.</p>';
    view.innerHTML = `
      <section class="band page-head"><h1>Onde comer</h1><p class="tag">${esc(TRIP.guide.food.rule)}</p>
        <div class="chips filter" role="group" aria-label="Filtrar por preço">
          <button class="chip on" data-p="all">Todos</button><button class="chip" data-p="$">$ · até US$20</button><button class="chip" data-p="$$">$$ · US$20–40</button><button class="chip" data-p="$$$">$$$ · US$40+</button>
        </div></section>
      <div class="band" id="fl">${draw('all')}</div>`;
    view.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
      view.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === b));
      $('#fl').innerHTML = draw(b.dataset.p);
    });
  };

  /* ---------- Guia ---------- */
  const renderGuide = () => {
    document.documentElement.dataset.dt = 'home';
    const g = TRIP.guide;
    view.innerHTML = `
      <section class="band page-head"><h1>Guia da viagem</h1><p class="tag">Pendências, Natal nos parques, filas, comida e acessibilidade.</p></section>
      <div class="band guide">
        <section class="card"><h2>Pendências</h2><ul class="checks">
          ${g.todo.map((t, i) => { const on = CHECK.is('todo', 'p' + i); return `<li><label class="chk${on ? ' done' : ''}"><input type="checkbox" data-scope="todo" data-id="p${i}"${on ? ' checked' : ''}><span class="box" aria-hidden="true"></span><span class="lbl">${esc(t)}</span></label></li>`; }).join('')}
        </ul></section>
        <section class="card"><h2>Natal nos parques</h2>
          <table class="stack"><thead><tr><th>Evento</th><th>Datas</th><th>Obs.</th></tr></thead><tbody>
          ${g.christmas.map(r => `<tr>${r.map((c, i) => `<td data-l="${['Evento', 'Datas', 'Obs.'][i]}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>
        <section class="card wide"><h2>Como fugir das filas</h2><dl class="defs">
          ${g.queues.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
        <section class="card"><h2>🍴 Alimentação</h2><p>${esc(g.food.rule)}</p><h3 class="h-sm">Exceções especiais</h3>
          <ul>${g.food.exceptions.map(([k, v]) => `<li><b>${esc(k)}</b> — ${esc(v)}</li>`).join('')}</ul><p class="note">${esc(g.food.note)}</p></section>
        <section class="card"><h2>♿ Acessibilidade</h2><ul>${g.access.map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>
        <section class="card"><h2>📱 Apps úteis</h2><dl class="defs">${g.apps.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
      </div>
      <p class="bye">✦ Boa viagem para a nossa família ✦</p>`;
    bindChecks({ id: 'x' });
  };

  /* Barra de status / Safari com a cor do tema do dia */
  const probe = document.createElement('i'); probe.style.cssText = 'position:absolute;width:0;height:0;background:var(--pagebg)'; document.body.appendChild(probe);
  const metaTheme = document.querySelector('meta[name=theme-color]');
  const tintStatusBar = () => { if (metaTheme) metaTheme.content = getComputedStyle(probe).backgroundColor; };

  /* ---------- Roteador ---------- */
  const navSync = name => document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === name));
  const route = () => {
    const h = location.hash.slice(1) || 'inicio';
    const m = /^dia-(\d{2})$/.exec(h);
    if (m) { renderDay(m[1]); navSync('dias'); }
    else if (h === 'mapa') { renderMap(); navSync('mapa'); }
    else if (h === 'restaurantes') { renderFood(); navSync('restaurantes'); }
    else if (h === 'guia') { renderGuide(); navSync('guia'); }
    else { renderHome(); navSync('inicio'); }
    window.scrollTo(0, 0);
    view.focus({ preventScroll: true });
    tintStatusBar();
  };

  /* Link "Dias": vai para hoje durante a viagem, senão para o primeiro dia */
  const daysLink = $('[data-nav=dias]');
  const td = todayDay();
  daysLink.href = '#dia-' + (td ? td.id : (today() > TRIP.end ? DAYS[DAYS.length - 1].id : DAYS[0].id));
  if (td) daysLink.querySelector('span').textContent = 'Hoje';

  /* Swipe entre dias */
  let sx = null, sy = null;
  view.addEventListener('touchstart', e => { const x0 = e.touches[0].clientX; if (x0 < 28 || x0 > innerWidth - 28 || e.target.closest('.leaflet-container,.tickets,.daystrip,.chips')) return; sx = x0; sy = e.touches[0].clientY; }, { passive: true });
  view.addEventListener('touchend', e => {
    if (sx == null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    const m = /^#dia-(\d{2})$/.exec(location.hash);
    if (!m || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .6) return;
    const i = DAYS.findIndex(d => d.id === m[1]), t = DAYS[i + (dx < 0 ? 1 : -1)];
    if (t) location.hash = 'dia-' + t.id;
  }, { passive: true });

  window.addEventListener('hashchange', route);
  if (!location.hash && td) location.hash = 'dia-' + td.id; else route();
}
