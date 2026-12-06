/* Checklists salvos no aparelho (localStorage). Cada celular guarda o seu. */
window.CHECK = (() => {
  const KEY = 'orl26-check';
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  const is = (scope, id) => !!(state[scope] && state[scope][id]);
  const set = (scope, id, val) => {
    state[scope] = state[scope] || {};
    if (val) state[scope][id] = Date.now(); else delete state[scope][id];
    save();
  };
  const count = scope => Object.keys(state[scope] || {}).length;

  /* Itens marcáveis de um dia (rota do parque ou passeios de Miami) */
  const itemsOf = day => {
    if (day.route) return day.route.flatMap((s, si) => s.items.map((it, ii) => `${si}-${ii}`));
    if (day.timeline) return day.timeline.map((t, i) => t.check ? `t${i}` : null).filter(Boolean);
    return [];
  };
  const progress = day => {
    const ids = itemsOf(day);
    if (!ids.length) return null;
    const done = ids.filter(id => is('d' + day.id, id)).length;
    return { done, total: ids.length, pct: Math.round(done / ids.length * 100) };
  };

  const confetti = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti';
    const colors = ['var(--t1)', 'var(--t3)', '#ffd166', '#06d6a0', '#ef476f'];
    box.innerHTML = [...Array(60)].map((_, i) =>
      `<i style="left:${Math.random() * 100}%;background:${colors[i % colors.length]};animation-delay:${Math.random() * .4}s;animation-duration:${1.6 + Math.random()}s;transform:rotate(${Math.random() * 360}deg)"></i>`).join('');
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3200);
  };

  return { is, set, count, progress, itemsOf, confetti };
})();
