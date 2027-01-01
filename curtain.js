// Curtains that gather upward into tie-backs, then the text fades in
(() => {
  const cv = document.getElementById('drapes'), g = cv.getContext('2d');
  const W = cv.width = 750, H = cv.height = 1624;
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  // Pearl sprite: shaded sphere with nacre tints, reflections and contact shadow
  const bead = document.createElement('canvas'); bead.width = bead.height = 96;
  {
    const c = bead.getContext('2d');
    const disc = (x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    const radial = (x0, y0, r0, x1, y1, r1, stops) => {
      const gr = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
      stops.forEach(([o, col]) => gr.addColorStop(o, col)); return gr;
    };
    c.shadowColor = '#2a1a0499'; c.shadowBlur = 10; c.shadowOffsetX = 3; c.shadowOffsetY = 6;
    disc(48, 45, 36, '#b9a488');
    c.shadowColor = 'transparent';
    disc(48, 45, 36, radial(36, 31, 2, 48, 45, 39, [[0, '#ffffff'], [.22, '#fffaf1'], [.5, '#efe3d0'], [.74, '#cbb89c'], [.9, '#937c5c'], [1, '#6f5a3e']]));
    disc(48, 45, 36, radial(60, 58, 0, 60, 58, 30, [[0, '#f6cfd455'], [1, '#f6cfd400']]));
    disc(48, 45, 36, radial(62, 30, 0, 62, 30, 26, [[0, '#cfe6ef55'], [1, '#cfe6ef00']]));
    // light bounced onto the underside
    c.save(); c.beginPath(); c.arc(48, 45, 36, 0, 7); c.clip();
    disc(52, 80, 30, radial(52, 80, 0, 52, 80, 30, [[0, '#fff3d8cc'], [1, '#fff3d800']]));
    c.restore();
    // specular highlights
    c.save(); c.translate(35, 30); c.rotate(-.7); c.scale(1.5, 1);
    disc(0, 0, 10, radial(0, 0, 0, 0, 0, 10, [[0, '#ffffff'], [.5, '#ffffffee'], [1, '#ffffff00']]));
    c.restore();
    disc(60, 62, 3, '#ffffffaa');
  }

  // Evenly spaced pearls along a chain of bezier segments
  const cubic = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]);
  };
  function pearls(segments, gap = 21, size = 27) {
    size *= 1.18;   // the sprite has room for its shadow
    let last;
    for (const s of segments) for (let i = 0; i <= 160; i++) {
      const [x, y] = cubic(...s, i / 160);
      if (last && Math.hypot(x - last[0], y - last[1]) < gap) continue;
      last = [x, y];
      g.drawImage(bead, x - size / 2, y - size / 2, size, size);
    }
  }
  const trace = segs => segs.forEach(([, a, b, c]) => g.bezierCurveTo(...a, ...b, ...c));

  // One half, drawn for the left side; p = 0 closed, 1 tied back
  function half(p) {
    const topW = mix(W / 2 + 4, 138, p);   // width along the rail
    const tieY = mix(800, 560, p);          // tie height
    const tieW = mix(W / 2 + 4, 24, p);     // width at the tie
    const endY = mix(H - 14, 780, p);       // hem rises
    const endW = mix(W / 2 + 4, 54, p);
    const N = 11;
    const fold = f => {
      const end = [endW * f, endY + Math.sin(f * 19) * 14 * p];
      return [
        [[topW * f, 0], [topW * f, tieY * .5], [mix(topW * f, tieW * f, p), tieY * .85], [tieW * f, tieY]],
        [[tieW * f, tieY], [tieW * f + 34 * p * f, mix(tieY + 270, tieY + 70, p)], [end[0], endY - (endY - tieY) * .4], end]
      ];
    };
    const shape = f => { g.beginPath(); g.moveTo(0, 0); g.lineTo(topW * f, 0); trace(fold(f)); g.lineTo(0, endY); g.closePath(); };

    shape(1);
    g.shadowColor = '#3a2a0a66'; g.shadowBlur = 30; g.shadowOffsetX = 12;
    g.fillStyle = '#eee0bd'; g.fill(); g.shadowColor = 'transparent';

    // velvet-soft folds: layered strokes that follow the drape
    g.save(); shape(1); g.clip();
    const step = topW / N;
    for (let k = 0; k < N; k++) {
      for (const [off, width, colour] of [[.5, 1, '#fffdf4'], [.5, .45, '#ffffff'], [.06, .55, '#c4a97433'], [.04, .3, '#a8894f55'], [.02, .1, '#7a5c2a55']]) {
        g.beginPath();
        const segs = fold((k + off) / N);
        g.moveTo(...segs[0][0]); trace(segs);
        g.strokeStyle = colour; g.globalAlpha = width === 1 ? .6 : .85;
        g.lineWidth = Math.max(2, step * width * (.75 + .25 * Math.sin(k * 2.3))); g.stroke();
      }
    }
    g.globalAlpha = 1;
    const shade = g.createLinearGradient(0, 0, 0, endY);
    shade.addColorStop(0, '#5a401455'); shade.addColorStop(.16, '#0000'); shade.addColorStop(tieY / H, `rgba(90,64,20,${.28 * p})`); shade.addColorStop(1, '#5a401433');
    g.fillStyle = shade; g.fillRect(0, 0, W, H);
    g.restore();

    // pearl borders: inner edge and hem
    pearls(fold(1));
    const hem = Array.from({ length: 9 }, (_, i) => fold(i / 8)[1][3]);
    pearls(hem.slice(1).map((pt, i) => [hem[i], [hem[i][0] + 4, hem[i][1] + 14], [pt[0] - 4, pt[1] + 14], pt]));

    // pearl tie-back and tassel
    const a = Math.max(0, (p - .55) / .45);
    if (!a) return;
    g.globalAlpha = a;
    pearls([[[0, tieY - 30], [tieW * .6, tieY - 22], [tieW + 22, tieY - 12], [tieW + 6, tieY + 8]],
            [[tieW + 6, tieY + 8], [tieW * .6, tieY + 30], [20, tieY + 30], [0, tieY + 12]]], 19, 30);
    g.lineWidth = 3;
    for (let i = -8; i <= 8; i++) {
      g.strokeStyle = i % 2 ? '#a8864a' : '#dcc07e';
      g.beginPath(); g.moveTo(tieW, tieY + 26); g.quadraticCurveTo(tieW + i * 2, tieY + 72, tieW + i * 3.6, tieY + 124 - Math.abs(i)); g.stroke();
    }
    g.drawImage(bead, tieW - 24, tieY - 14, 58, 58);
    g.globalAlpha = 1;
  }

  function draw(p) {
    g.clearRect(0, 0, W, H);
    for (const side of [1, -1]) {
      g.save();
      if (side < 0) { g.translate(W, 0); g.scale(-1, 1); }
      half(p);
      g.restore();
    }
    // swags along the rail, strung with pearls all across
    const w = W / 3;
    g.globalAlpha = p;
    for (let x = 0; x < W - 1; x += w) for (const [d, light, dark] of [[150, '#f3e7c6', '#cdb582'], [106, '#fbf4de', '#dcc896'], [62, '#fffaea', '#e8d8ad']]) {
      const gr = g.createLinearGradient(0, 0, 0, d * .8);
      gr.addColorStop(0, dark); gr.addColorStop(.55, light); gr.addColorStop(1, dark);
      const curve = [[x + w, 6], [x + w * .72, d], [x + w * .28, d], [x, 6]];
      g.fillStyle = gr; g.shadowColor = '#3a2a0a55'; g.shadowBlur = 14; g.shadowOffsetY = 7;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + w, 0); g.lineTo(x + w, 6); trace([curve]); g.fill();
      g.shadowColor = 'transparent'; g.shadowOffsetY = 0;
      if (d > 100) pearls([curve], 20, d > 140 ? 27 : 20);
    }
    pearls([[[0, 10], [W / 3, 10], [W * 2 / 3, 10], [W, 10]]], 20, 24);
    for (let x = 0; x <= W; x += w) g.drawImage(bead, x - 29, -12, 58, 58);
    g.globalAlpha = 1;
  }
  draw(0);

  const parts = [...document.querySelectorAll('.hero .bis, .hero div.en > *, .hero div.ur > *')];
  parts.forEach((el, i) => el.style.setProperty('--i', [...el.parentNode.children].indexOf(el) + (el.classList.contains('bis') ? 0 : 1)));

  new Image().src = 'hero.jpg?v=14';
  document.getElementById('gate').addEventListener('click', () => {
    if (cv.dataset.run) return;
    cv.dataset.run = 1;
    let start;
    const step = now => {
      start ??= now;
      const t = Math.min(1, Math.max(0, (now - start - 700) / 2600));
      draw(ease(t));
      if (t < 1) requestAnimationFrame(step);
      else document.body.classList.add('shown');
    };
    requestAnimationFrame(step);
  });
})();
