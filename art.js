// Original artwork painted on canvas: vines, doors, curtains
(() => {
  const { canvas, rose, leaf, pearl, shadow, rnd } = F;
  const root = document.documentElement.style;
  const cssVar = (name, c) => root.setProperty(name, `url(${c.toDataURL()})`);

  // Rose vine down both edges (tiles vertically)
  {
    const [c, g] = canvas(112, 720);
    for (const off of [-720, 0, 720]) {
      g.strokeStyle = '#6a5a34'; g.lineWidth = 6; shadow(g, 5, 3); g.beginPath();
      for (let y = 0; y <= 720; y += 12) g.lineTo(44 + Math.sin(y / 720 * 12.566) * 16, y + off);
      g.stroke();
    }
    for (let y = 30; y < 700; y += 24) {
      const x = 44 + Math.sin(y / 720 * 12.566) * 16, s = (y / 24 | 0) % 2;
      leaf(g, x, y, s ? -.6 + rnd() * .3 : 3.7 - rnd() * .3, 34 + rnd() * 16, rnd() > .5);
    }
    [[40, 80, 30, 1], [62, 210, 21, 0], [38, 340, 33, 0], [56, 470, 24, 2], [42, 590, 31, 1], [58, 670, 16, 0]].forEach(([x, y, r, k]) => {
      leaf(g, x, y, -.9, r * 1.9, true); leaf(g, x, y, 2.4, r * 1.8); rose(g, x, y, r, k);
    });
    cssVar('--vine', c);
  }

  // Embossed velvet door with gilded frame
  {
    const [c, g] = canvas(400, 1700);
    const bg = g.createLinearGradient(0, 0, 400, 0);
    bg.addColorStop(0, '#46542f'); bg.addColorStop(.5, '#71825a'); bg.addColorStop(1, '#4b5a33');
    g.fillStyle = bg; g.fillRect(0, 0, 400, 1700);
    for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() > .5 ? '#ffffff0a' : '#00000012'; g.fillRect(rnd() * 400, rnd() * 1700, 2, 2); }
    g.globalAlpha = .75;
    for (let y = 60; y < 1750; y += 210) for (const [x, dir] of [[70, -1.1], [300, -2.1]]) {
      g.strokeStyle = '#8c9b6c'; g.lineWidth = 4; shadow(g, 6, 6, .6);
      g.beginPath(); g.moveTo(x, y + 110); g.quadraticCurveTo(x + Math.cos(dir) * 50, y + 50, x + Math.cos(dir) * 110, y - 60); g.stroke();
      for (let i = 0; i < 6; i++) {
        const t = i / 6, px = x + Math.cos(dir) * 105 * t, py = y + 100 - 150 * t;
        leaf(g, px, py, dir + (i % 2 ? .8 : -.8), 58 - i * 4, true);
      }
    }
    g.globalAlpha = 1;
    const gold = g.createLinearGradient(0, 0, 400, 300);
    ['#8a6c34', '#f3e2ac', '#a8864a', '#fff0c0', '#8a6c34'].forEach((col, i) => gold.addColorStop(i / 4, col));
    g.strokeStyle = gold; shadow(g, 8, 4, .6);
    [[22, 10], [46, 3]].forEach(([m, w]) => { g.lineWidth = w; g.strokeRect(m, m, 400 - 2 * m, 1700 - 2 * m); });
    for (let y = 90; y < 1650; y += 34) pearl(g, 378, y, 8);
    cssVar('--door', c);
  }

  // Satin curtain with deep folds and pearl edge
  {
    const [c, g] = canvas(440, 1600);
    for (let x = 0; x < 440; x++) {
      const f = Math.sin(x / 440 * 38) * .65 + Math.sin(x / 440 * 91 + 1) * .2;
      g.fillStyle = `hsl(40 ${40 + f * 10}% ${80 + f * 16}%)`; g.fillRect(x, 0, 1, 1600);
    }
    const v = g.createLinearGradient(0, 0, 0, 1600);
    v.addColorStop(0, '#4a33103d'); v.addColorStop(.25, '#0000'); v.addColorStop(.85, '#0000'); v.addColorStop(1, '#4a331055');
    g.fillStyle = v; g.fillRect(0, 0, 440, 1600);
    for (let y = 14; y < 1600; y += 25) pearl(g, 426, y, 12);
    const url = c.toDataURL();
    document.querySelectorAll('.curtain').forEach(d => d.innerHTML = `<img alt="" src="${url}">`);
  }
})();
