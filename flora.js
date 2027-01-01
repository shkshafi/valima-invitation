// Shaded flower, leaf and pearl painters
const F = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const shadow = (g, b, y, a = .35) => { g.shadowColor = `rgba(45,32,10,${a})`; g.shadowBlur = b; g.shadowOffsetY = y; };

  const TONES = [['#fffdf6', '#f3e4c6', '#c7a978'], ['#f8d3cc', '#dc9890', '#93534f'], ['#fdeee2', '#eec3ad', '#b57d66']];
  function rose(g, x, y, r, k = 0) {
    const [hi, mid, lo] = TONES[k];
    g.save(); g.translate(x, y); g.rotate(rnd() * 6.28);
    for (let ring = 0; ring < 5; ring++) {
      const n = 7 - ring, R = r * (1 - ring * .17);
      for (let i = 0; i < n; i++) {
        g.save(); g.rotate(i / n * 6.283 + ring * .7);
        const gr = g.createRadialGradient(0, -R * .1, R * .05, 0, -R * .35, R * .85);
        gr.addColorStop(0, lo); gr.addColorStop(.55, mid); gr.addColorStop(1, hi);
        g.fillStyle = gr; shadow(g, r * .14, r * .05, .3);
        g.beginPath(); g.moveTo(0, 0);
        g.bezierCurveTo(-R * .85, -R * .25, -R * .65, -R * 1.08, 0, -R * .93);
        g.bezierCurveTo(R * .65, -R * 1.08, R * .85, -R * .25, 0, 0);
        g.fill(); g.restore();
      }
    }
    g.shadowColor = 'transparent'; g.strokeStyle = lo; g.lineWidth = r * .05;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, r * (.06 + i * .055), i * 2, i * 2 + 3.8); g.stroke(); }
    g.restore();
  }

  function leaf(g, x, y, angle, len, dark) {
    g.save(); g.translate(x, y); g.rotate(angle);
    const gr = g.createLinearGradient(0, -len * .3, 0, len * .3);
    gr.addColorStop(0, dark ? '#6f8449' : '#a6b47a'); gr.addColorStop(.5, dark ? '#51683a' : '#7d9157'); gr.addColorStop(1, dark ? '#2c3d20' : '#4d6034');
    g.fillStyle = gr; shadow(g, len * .12, len * .06);
    g.beginPath(); g.moveTo(0, 0);
    g.quadraticCurveTo(len * .45, -len * .45, len, 0); g.quadraticCurveTo(len * .45, len * .45, 0, 0); g.fill();
    g.shadowColor = 'transparent'; g.strokeStyle = '#dfe6c255'; g.lineWidth = len * .025;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(len * .92, 0);
    for (let i = 1; i < 5; i++) { const p = len * i / 5.5; g.moveTo(p, 0); g.lineTo(p + len * .14, -len * .14); g.moveTo(p, 0); g.lineTo(p + len * .14, len * .14); }
    g.stroke(); g.restore();
  }

  function pearl(g, x, y, r) {
    const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r);
    gr.addColorStop(0, '#fff'); gr.addColorStop(.45, '#f4ead4'); gr.addColorStop(1, '#a89269');
    g.save(); shadow(g, r, r * .5); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore();
  }

  function bouquet(g, x, y, r) {
    for (let i = 0; i < 11; i++) leaf(g, x, y, i / 11 * 6.28 + rnd() * .4, r * (1.6 + rnd() * .7), i % 2);
    for (let i = 0; i < 4; i++) { const a = i * 1.6 + rnd(); rose(g, x + Math.cos(a) * r, y + Math.sin(a) * r * .6, r * (.55 + rnd() * .2), (i + 1) % 3); }
    rose(g, x, y, r, rnd() > .5 ? 0 : 2);
    for (let i = 0; i < 14; i++) pearl(g, x + (rnd() - .5) * r * 3.4, y + (rnd() - .5) * r * 2.4, r * .07);
  }

  return { canvas, rose, leaf, pearl, bouquet, shadow, rnd };
})();
