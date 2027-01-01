// First screen: drapes, garden, fountain, lanterns, butterflies
(() => {
  const { canvas, rose, leaf, pearl, bouquet, shadow, rnd } = F;
  const satin = (g, w) => {
    const gr = g.createLinearGradient(0, 0, w, 0);
    for (let i = 0; i <= 14; i++) gr.addColorStop(i / 14, i % 2 ? '#fff8e8' : '#c9b48a');
    return gr;
  };
  const string = (g, p0, p1, p2, n, r) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      pearl(g, u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1], r);
    }
  };
  const put = (sel, c) => document.querySelector(sel).append(c);

  // Swag valance
  {
    const [c, g] = canvas(960, 200);
    for (let x = 0; x < 960; x += 240) {
      for (const [d, col] of [[190, '#d9c7a0'], [140, '#eadcba'], [92, '#f6ecd2']]) {
        const gr = g.createLinearGradient(0, 0, 0, d * .75);
        gr.addColorStop(0, '#fbf4e0'); gr.addColorStop(1, col);
        g.fillStyle = gr; shadow(g, 14, 8);
        g.beginPath(); g.moveTo(x, -20); g.lineTo(x + 240, -20); g.lineTo(x + 240, 30); g.quadraticCurveTo(x + 120, d * 1.25, x, 30); g.fill();
      }
      string(g, [x, 32], [x + 120, 238], [x + 240, 32], 22, 7);
    }
    for (let x = 0; x <= 960; x += 240) bouquet(g, x, 24, 20);
    put('.valance', c);
  }

  // Tied-back side drapes with tassel
  document.querySelectorAll('.side').forEach(el => {
    const [c, g] = canvas(260, 900);
    g.fillStyle = satin(g, 240); shadow(g, 24, 12, .45);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(240, 0); g.bezierCurveTo(210, 280, 130, 480, 44, 545);
    g.bezierCurveTo(100, 640, 110, 760, 96, 890); g.lineTo(0, 890); g.fill();
    g.shadowColor = 'transparent'; g.strokeStyle = '#8f744455'; g.lineWidth = 5;
    for (let x = 30; x < 230; x += 36) { g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x, 360, 30, 540); g.quadraticCurveTo(x * .45, 690, x * .42, 890); g.stroke(); }
    string(g, [242, 0], [190, 400], [46, 545], 34, 7);
    string(g, [0, 520], [30, 575], [52, 545], 5, 11);
    g.strokeStyle = '#b39455'; g.lineWidth = 4;
    for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(50, 570); g.quadraticCurveTo(50 + i * 3, 620, 50 + i * 5, 668); g.stroke(); }
    pearl(g, 50, 565, 18);
    el.append(c);
  });

  // Garden: balustrade, cypress, urns, marble fountain, rose beds
  {
    const [c, g] = canvas(960, 560);
    const marble = (x0, x1) => {
      const gr = g.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, '#b5a282'); gr.addColorStop(.4, '#fffaee'); gr.addColorStop(1, '#a8946f'); return gr;
    };
    const box = (x, y, w, h) => { g.fillStyle = marble(x, x + w); shadow(g, 10, 6); g.fillRect(x, y, w, h); };
    for (let x = 0; x < 960; x += 42) box(x, 340, 18, 100);
    box(0, 322, 960, 24); box(0, 432, 960, 26);
    const cypress = (x, h) => {
      for (let i = 0; i < h * 1.5; i++) {
        const t = rnd(), half = Math.sin(Math.min(1, (1 - t) * 1.15) * 2.6) * h * .13 + 5;
        const dx = (rnd() - .5) * 2 * half;
        leaf(g, x + dx, 450 - t * h, -1.57 + dx / half * .6, 18 + rnd() * 10, dx > -half * .2);
      }
    };
    [[60, 320], [140, 420], [250, 250], [710, 250], [820, 420], [900, 320]].forEach(([x, h]) => cypress(x, h));
    for (const x of [185, 775]) {
      box(x - 34, 370, 68, 90); box(x - 46, 356, 92, 18);
      g.fillStyle = marble(x - 50, x + 50); g.beginPath(); g.moveTo(x - 52, 290); g.quadraticCurveTo(x - 40, 356, x, 356); g.quadraticCurveTo(x + 40, 356, x + 52, 290); g.fill();
      bouquet(g, x, 272, 27);
    }
    const bowl = (y, rx, ry, depth) => {
      g.fillStyle = marble(480 - rx, 480 + rx); shadow(g, 14, 10);
      g.beginPath(); g.moveTo(480 - rx, y); g.bezierCurveTo(480 - rx * .8, y + depth, 480 + rx * .8, y + depth, 480 + rx, y); g.fill();
      const w = g.createRadialGradient(480, y, 5, 480, y, rx);
      w.addColorStop(0, '#d9efe9'); w.addColorStop(1, '#6f9a96');
      g.beginPath(); g.ellipse(480, y, rx, ry, 0, 0, 7); g.fillStyle = marble(480 - rx, 480 + rx); g.fill();
      g.beginPath(); g.ellipse(480, y, rx - 10, ry - 5, 0, 0, 7); g.fillStyle = w; g.fill();
    };
    bowl(468, 190, 34, 90);
    box(462, 380, 36, 92); bowl(376, 100, 17, 62);
    box(470, 306, 20, 66); bowl(304, 52, 10, 36);
    box(475, 262, 10, 40); pearl(g, 480, 258, 13);
    for (let x = 10; x < 960; x += 62) {
      const mid = Math.abs(x - 480) < 190;
      for (let i = 0; i < 4; i++) leaf(g, x + rnd() * 30, 550, -rnd() * 3.14, 50, true);
      bouquet(g, x, (mid ? 552 : 520) + rnd() * 18, mid ? 20 : 30);
    }
    put('.garden', c);
  }

  // Moving parts
  const hero = document.querySelector('.hero');
  const add = (cls, css, html = '') => {
    const e = document.createElement('span'); e.className = cls; e.style.cssText = css; e.innerHTML = html;
    hero.append(e); return e;
  };
  for (const [side, top, delay] of [['left:13%', 0, 0], ['right:13%', 0, -2]])
    add('lantern', `${side};top:${top}px;animation-delay:${delay}s`, '<i></i><b></b>');
  for (let i = 0; i < 3; i++)
    add('fly', `left:${[14, 74, 60][i]}%;bottom:${[150, 190, 90][i]}px;animation-delay:${-i * 3}s`, '<i></i><i></i>');
  for (let i = 0; i < 22; i++)
    add('dust', `left:${rnd() * 100}%;top:${rnd() * 100}%;animation-delay:${-rnd() * 4}s`);
  const garden = document.querySelector('.garden');
  for (let i = 0; i < 26; i++) {
    const d = document.createElement('span');
    d.className = 'drop'; d.style.setProperty('--x', (rnd() - .5) * 74 + 'px'); d.style.animationDelay = -rnd() * 1.4 + 's';
    garden.append(d);
  }

  // Depth: layers shift as the phone tilts or the page scrolls
  const main = document.querySelector('main');
  const depth = v => main.style.setProperty('--tilt', Math.max(-1, Math.min(1, v)));
  addEventListener('deviceorientation', e => e.gamma != null && depth(e.gamma / 25));
  addEventListener('pointermove', e => e.pointerType === 'mouse' && depth(e.clientX / innerWidth * 2 - 1));
  addEventListener('scroll', () => main.style.setProperty('--lift', Math.min(scrollY, 500) + 'px'), { passive: true });
})();
