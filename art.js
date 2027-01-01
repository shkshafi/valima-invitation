// Original artwork painted on canvas: vines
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
})();
