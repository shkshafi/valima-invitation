// Original SVG artwork: floral borders, embossed doors, curtains, garden
(() => {
  const url = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const svg = (w, h, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" ${extra}>${body}</svg>`;

  const leaf = (x, y, a, s, c) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" fill="${c}" d="M0 0Q7-9 18 0Q7 9 0 0Z"/>`;
  const petals = (r, n, off, c) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 6.283 + off;
    return `<circle cx="${(Math.cos(a) * r * .55).toFixed(1)}" cy="${(Math.sin(a) * r * .55).toFixed(1)}" r="${r * .55}" fill="${c}" stroke="#00000018"/>`;
  }).join('');
  const ROSE = [['#fbf3e4', '#f0e2c8', '#d9c29a'], ['#e3b0a6', '#cd8c85', '#a96661']];
  const rose = (x, y, r, k = 0) => {
    const [a, b, c] = ROSE[k];
    return `<g transform="translate(${x} ${y})">${petals(r, 6, 0, a)}${petals(r * .65, 5, .6, b)}<circle r="${r * .28}" fill="${c}"/></g>`;
  };

  // Vertical flower vine, repeats down both edges
  let vine = '<path d="M17 0C29 40 5 80 17 120S29 200 17 240" fill="none" stroke="#6b6a3e" stroke-width="2"/>';
  for (let y = 6; y < 240; y += 13) {
    const x = 17 + Math.sin(y / 240 * 12.566) * 6, side = (y / 13 | 0) % 2;
    vine += leaf(x, y, side ? -35 : 215, .85, side ? '#5d6f43' : '#7d8b5a');
  }
  vine += rose(15, 42, 10, 1) + rose(22, 112, 7) + rose(15, 172, 11) + rose(20, 222, 6, 1);
  document.documentElement.style.setProperty('--vine', url(svg(34, 240, vine)));

  // Embossed leaf pattern for the doors
  const branch = (c, dx) => {
    let s = `<g transform="translate(${dx} ${dx})"><path d="M30 250Q80 170 70 40M70 300Q120 270 150 200" fill="none" stroke="${c}" stroke-width="3"/>`;
    for (let i = 0; i < 8; i++) {
      s += leaf(48 + i * 3, 215 - i * 23, i % 2 ? -30 : 215, 2.1, c);
      if (i < 5) s += leaf(85 + i * 14, 285 - i * 18, i % 2 ? 10 : 260, 1.8, c);
    }
    return s + '</g>';
  };
  document.documentElement.style.setProperty('--door', url(svg(180, 320, branch('#3f4d2e', 2) + branch('#899867', 0))));

  // One closed curtain panel with folds and a pearl edge (stretched to fit)
  let folds = '<rect width="200" height="800" fill="#eadfc6"/>';
  for (let i = 0; i < 6; i++) folds += `<rect x="${i * 33}" width="33" height="800" fill="url(#f)"/>`;
  for (let y = 6; y < 800; y += 13) folds += `<circle cx="193" cy="${y}" r="6" fill="#f7efdc" stroke="#b9a478"/>`;
  const panel = svg(200, 800, `<defs><linearGradient id="f"><stop stop-color="#8f7a52" stop-opacity=".38"/><stop offset=".45" stop-color="#fffaf0" stop-opacity=".75"/><stop offset="1" stop-color="#8f7a52" stop-opacity=".32"/></linearGradient></defs>${folds}`, 'preserveAspectRatio="none"');
  document.querySelectorAll('.curtain').forEach(c => c.innerHTML = panel);

  // Swag valance and tied-back side drapes on the first screen
  const pearls = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#f7efdc" stroke="#b9a478" stroke-width=".8"/>`).join('');
  const quad = (p0, p1, p2, n) => Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [0, 1].map(k => +(u * u * p0[k] + 2 * u * t * p1[k] + t * t * p2[k]).toFixed(1));
  });
  let swag = '';
  for (let i = 0; i < 4; i++) {
    const x = i * 120;
    swag += `<path fill="#eadfc6" d="M${x} 0H${x + 120}V28Q${x + 60} 112 ${x} 28Z"/>`;
    [48, 74].forEach(d => swag += `<path fill="none" stroke="#ac946a" stroke-width="3" d="M${x} ${d / 4}Q${x + 60} ${d} ${x + 120} ${d / 4}"/>`);
    swag += pearls(quad([x, 28], [x + 60, 112], [x + 120, 28], 16));
  }
  const drape = `<path fill="#eadfc6" d="M0 0H118C104 130 60 225 22 258C44 300 50 360 46 420H0Z"/>
    <g fill="none" stroke="#ac946a" stroke-width="3"><path d="M88 0C78 120 45 215 12 256"/><path d="M58 0C52 130 30 210 6 254"/><path d="M28 0C28 120 16 200 3 250"/><path d="M8 268Q24 340 20 420M18 264Q40 340 36 420"/></g>
    <path fill="none" stroke="#b9a478" stroke-width="7" stroke-linecap="round" d="M0 250L24 260"/>
    <path fill="#c9b48b" d="M20 262l9 0 6 40h-22z"/><circle cx="24" cy="262" r="7" fill="#f7efdc" stroke="#b9a478"/>` +
    pearls(quad([118, 0], [90, 190], [22, 258], 24));
  document.querySelector('.valance').innerHTML = svg(480, 80, swag, 'style="width:100%;height:auto"');
  document.querySelectorAll('.side').forEach(d => d.innerHTML = svg(122, 420, drape, 'style="width:100%;height:auto"'));

  // Garden with fountain
  const cypress = (x, h) => `<path fill="#3f5233" d="M${x} ${232 - h}Q${x + 17} ${232 - h * .45} ${x + 9} 232H${x - 9}Q${x - 17} ${232 - h * .45} ${x} ${232 - h}Z"/>` +
    Array.from({ length: h / 14 | 0 }, (_, i) => leaf(x - 8 + (i % 3) * 5, 225 - i * 12, -70, .6, '#6b7f4b')).join('');
  const urn = (x, y) => `<path fill="#efe4cb" stroke="#b9a478" d="M${x - 18} ${y}h36q-2 18-13 22l3 10h6v26h-28v-26h6l3-10q-11-4-13-22Z"/>` +
    [[-13, -5, 0], [0, -14, 1], [13, -5, 0], [-2, -2, 0]].map(([a, b, k]) => leaf(x + a, y + b, a * 8, 1, '#5d6f43') + rose(x + a, y + b, 8, k)).join('');
  let g = [[26, 165], [58, 205], [128, 130], [352, 130], [422, 205], [454, 165]].map(([x, h]) => cypress(x, h)).join('');
  for (let x = 0; x <= 480; x += 24) g += `<circle cx="${x}" cy="224" r="19" fill="${x % 48 ? '#566a3d' : '#4a5c35'}"/>`;
  g += '<rect y="232" width="480" height="28" fill="#e9dcc0"/><path stroke="#b9a478" d="M0 232H480"/>';
  g += urn(92, 162) + urn(388, 162);
  g += `<g stroke="#b9a478"><ellipse cx="240" cy="236" rx="86" ry="17" fill="#f3e9d2"/><ellipse cx="240" cy="232" rx="74" ry="11" fill="#9db9b2"/>
    <path fill="#efe4cb" d="M232 232l4-38h8l4 38zM206 188h68q-8 14-34 14t-34-14zM237 188l1-26h4l1 26zM222 158h36q-5 9-18 9t-18-9z"/></g>
    <g fill="none" stroke="#a9c9c6" stroke-width="1.6" stroke-dasharray="4 4" class="water"><path d="M240 158q0-34-22-4M240 158q0-34 22-4M240 156v-22M208 190q-16 8-18 38M272 190q16 8 18 38"/></g>`;
  for (const [x, y, r, k] of [[18, 244, 17, 0], [48, 252, 13, 1], [78, 246, 11, 0], [112, 254, 14, 0], [146, 250, 9, 1], [334, 250, 9, 1], [368, 254, 14, 0], [402, 246, 11, 0], [432, 252, 13, 1], [462, 244, 17, 0]]) {
    g += leaf(x - 4, y - 6, 200, 1.7, '#5d6f43') + leaf(x + 4, y - 6, -30, 1.7, '#7d8b5a') + rose(x, y, r, k);
  }
  document.querySelector('.garden').innerHTML = svg(480, 260, g, 'style="width:100%;height:auto;display:block"').replace('viewBox="0 0 480 260" width="480" height="260"', 'viewBox="0 24 480 236"');
})();
