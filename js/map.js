/* Mapa interativo com Leaflet + OpenStreetMap. Leaflet é carregado só quando o mapa é aberto. */
window.TRIPMAP = (() => {
  let map, layer, ready;
  const ensureLeaflet = () => ready || (ready = new Promise((resolve, reject) => {
    if (window.L) return resolve();
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(css);
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    s.onload = resolve;
    s.onerror = () => { ready = null; reject(new Error('Leaflet não carregou')); };
    document.head.appendChild(s);
  }));

  const dayOf = id => TRIP.days.find(d => d.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const icon = (p, label) => L.divIcon({
    className: 'mk-wrap',
    html: `<span class="mk mk-${p.kind}" data-dt="${dayOf(p.days[0]).theme}">${label}</span>`,
    iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -16]
  });

  const draw = filter => {
    layer.clearLayers();
    const pts = [];
    Object.entries(TRIP.places).forEach(([key, p]) => {
      if (filter !== 'all' && !p.days.includes(filter)) return;
      const d = dayOf(p.days[0]);
      const days = p.days.map(id => `<a href="#dia-${id}">${id}/12</a>`).join(' · ');
      const gm = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ', Florida')}`;
      L.marker([p.lat, p.lon], { icon: icon(p, p.kind === 'base' ? '🏨' : d.icon) })
        .bindPopup(`<b>${esc(p.name)}</b><br><span class="pop-days">${days}</span><br><a href="${gm}" target="_blank" rel="noopener">Abrir no Google Maps ↗</a>`)
        .addTo(layer);
      pts.push([p.lat, p.lon]);
    });
    if (filter === 'all') {
      const P = TRIP.places;
      L.polyline([[P.fll.lat, P.fll.lon], [P.celebration.lat, P.celebration.lon], [P.lummus.lat, P.lummus.lon]],
        { color: '#e85d4a', weight: 3, dashArray: '6 8', opacity: .8 }).addTo(layer);
      L.polyline([[P.celebration.lat, P.celebration.lon], [P.busch.lat, P.busch.lon]],
        { color: '#e76f51', weight: 2, dashArray: '2 8', opacity: .8 }).addTo(layer);
    }
    if (pts.length === 1) map.setView(pts[0], 13);
    else if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 13 });
  };

  const mount = async (el, filter = 'all') => {
    try { await ensureLeaflet(); } catch (e) {
      el.innerHTML = '<p class="empty">Não foi possível carregar o mapa agora. Verifique a conexão e tente de novo.</p>';
      return;
    }
    if (!el.isConnected) return;
    if (map) { map.remove(); map = null; }
    map = L.map(el, { zoomControl: true, scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
    draw(filter);
  };

  return { mount, filter: f => map && draw(f) };
})();
