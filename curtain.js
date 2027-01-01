// Curtains that gather upward into tie-backs, then the text fades in
(() => {
  const cv = document.getElementById('drapes'), g = cv.getContext('2d');
  const W = cv.width = 750, H = cv.height = 1624;
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

  // One half, drawn for the left side; p = 0 closed, 1 tied back
  function half(p) {
    const topW = mix(W / 2 + 4, 190, p);   // width along the rail
    const tieY = mix(800, 560, p);          // tie height
    const tieW = mix(W / 2 + 4, 34, p);     // width at the tie
    const endY = mix(H + 20, 780, p);       // hem rises
    const endW = mix(W / 2 + 4, 70, p);
    const N = 14;
    const fold = k => {
      const f = k / N;
      g.bezierCurveTo(topW * f, tieY * .5, mix(topW * f, tieW * f, p), tieY * .85, tieW * f, tieY);
      g.bezierCurveTo(tieW * f + 30 * p * f, mix(tieY + 270, tieY + 70, p), endW * f, endY - (endY - tieY) * .4, endW * f, endY + Math.sin(f * 19) * 14 * p);
    };
    for (let k = N; k > 0; k--) {
      const x = topW * k / N;
      const gr = g.createLinearGradient(x - topW / N, 0, x, 0);
      gr.addColorStop(0, '#c7b189'); gr.addColorStop(.5, '#fffaec'); gr.addColorStop(1, '#d5c29b');
      g.fillStyle = p < .5 ? gr : ['#d8c6a0', '#fbf4e2', '#e9dcbc'][k % 3];
      g.beginPath(); g.moveTo(0, 0); g.lineTo(x, 0); fold(k); g.lineTo(0, endY); g.closePath();
      g.shadowColor = '#4a331055'; g.shadowBlur = 12; g.shadowOffsetX = 4; g.fill();
      g.shadowColor = 'transparent';
    }
    // pearl edge
    g.beginPath(); g.moveTo(topW, 0); fold(N);
    g.setLineDash([0, 17]); g.lineCap = 'round'; g.lineWidth = 12; g.strokeStyle = '#fffdf3';
    g.shadowColor = '#4a331088'; g.shadowBlur = 4; g.stroke();
    g.setLineDash([]); g.shadowColor = 'transparent';
    // tie rope and tassel
    const a = Math.max(0, (p - .55) / .45);
    if (!a) return;
    g.globalAlpha = a;
    g.strokeStyle = '#a8864a'; g.lineWidth = 11;
    g.beginPath(); g.moveTo(0, tieY - 26); g.quadraticCurveTo(tieW + 18, tieY - 8, tieW + 4, tieY + 6); g.quadraticCurveTo(20, tieY + 26, 0, tieY + 8); g.stroke();
    g.lineWidth = 4; g.strokeStyle = '#b79453';
    for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(tieW, tieY + 14); g.quadraticCurveTo(tieW + i * 2, tieY + 60, tieW + i * 5, tieY + 104); g.stroke(); }
    g.fillStyle = '#e8d39a'; g.beginPath(); g.arc(tieW, tieY + 10, 16, 0, 7); g.fill();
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
    // swag along the rail
    g.globalAlpha = p;
    for (let x = 0; x < W; x += W / 3) for (const [d, c] of [[96, '#e3d3ac'], [60, '#f8f0da']]) {
      g.fillStyle = c; g.shadowColor = '#4a331066'; g.shadowBlur = 10; g.shadowOffsetY = 5;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + W / 3, 0); g.quadraticCurveTo(x + W / 6, d * 1.5, x, 0); g.fill();
      g.shadowColor = 'transparent';
    }
    g.globalAlpha = 1;
  }
  draw(0);

  const parts = [...document.querySelectorAll('.hero .bis, .hero div.en > *, .hero div.ur > *')];
  parts.forEach((el, i) => el.style.setProperty('--i', [...el.parentNode.children].indexOf(el) + (el.classList.contains('bis') ? 0 : 1)));

  new Image().src = 'hero.jpg?v=9';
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
