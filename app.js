const $ = id => document.getElementById(id);

function petal() {
  if (document.hidden) return;
  const p = document.createElement('span');
  p.className = 'petal';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = 5 + Math.random() * 5 + 's';
  p.onanimationend = () => p.remove();
  document.body.append(p);
}

$('gate').onclick = () => {
  const gate = $('gate');
  if (gate.classList.contains('open')) return;
  gate.classList.add('open');
  document.body.classList.remove('closed');
  setTimeout(() => gate.remove(), 3700);
  setInterval(petal, 700);
};

$('lang').onclick = () => {
  const ur = document.body.classList.toggle('urdu');
  $('lang').textContent = ur ? 'English' : 'اردو';
};

const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(s => io.observe(s));

// Flower and glitter burst from the heart
function burst() {
  const r = document.querySelector('.heart').getBoundingClientRect();
  const colors = ['#a98b4f', '#fff6df', '#cd8c85', '#7d8b5a', '#43572f'];
  for (let i = 0; i < 90; i++) {
    const p = document.createElement('span');
    p.className = 'burst';
    p.textContent = ['✿', '❀', '✦', '✨', '●'][i % 5];
    p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;color:${colors[i % 4 + (i % 7 === 0)]};font-size:${10 + Math.random() * 20}px`;
    document.body.append(p);
    const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 240;
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    p.animate([
      { transform: 'translate(0,0) scale(.3)', opacity: 1 },
      { transform: `translate(${x}px,${y}px) rotate(260deg) scale(1.2)`, opacity: 1, offset: .55 },
      { transform: `translate(${x}px,${y + 180}px) rotate(520deg)`, opacity: 0 }
    ], { duration: 1800 + Math.random() * 900, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' })
      .onfinish = () => p.remove();
  }
}

// Scratch card
const cv = $('scratch'), cx = cv.getContext('2d');
const gr = cx.createLinearGradient(0, 0, 270, 245);
gr.addColorStop(0, '#5d7048'); gr.addColorStop(.5, '#b5c29a'); gr.addColorStop(1, '#6a7d52');
cx.fillStyle = gr; cx.fillRect(0, 0, 270, 245);
for (let i = 0; i < 500; i++) {
  cx.fillStyle = `rgba(255,255,255,${Math.random() * .7})`;
  cx.fillRect(Math.random() * 270, Math.random() * 245, 2, 2);
}
cx.globalCompositeOperation = 'destination-out';
cx.fillStyle = '#000'; // opaque, so one pass fully erases
let down = false, done = false, strokes = 0;
function scratch(e) {
  if (!down || done) return;
  const r = cv.getBoundingClientRect();
  cx.beginPath();
  cx.arc((e.clientX - r.left) * 270 / r.width, (e.clientY - r.top) * 245 / r.height, 24, 0, 7);
  cx.fill();
  if (++strokes % 8) return;
  const a = cx.getImageData(0, 0, 270, 245).data;
  let clear = 0;
  for (let i = 3; i < a.length; i += 64) if (!a[i]) clear++;
  if (clear > a.length / 64 * .4) {
    done = true;
    cv.style.opacity = 0; cv.style.pointerEvents = 'none';
    burst();
    setTimeout(burst, 600);
    for (let i = 0; i < 40; i++) setTimeout(petal, i * 40);
  }
}
cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); scratch(e); };
cv.onpointermove = scratch;
cv.onpointerup = cv.onpointercancel = () => down = false;

// Countdown to after Isha, 8:30 PM IST on 14 Jan 2027
const target = Date.parse('2027-01-14T20:30:00+05:30');
function tick() {
  let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  $('d').textContent = Math.floor(s / 86400);
  $('h').textContent = Math.floor(s / 3600) % 24;
  $('mi').textContent = Math.floor(s / 60) % 60;
  $('s').textContent = s % 60;
}
tick(); setInterval(tick, 1000);

$('cal').onclick = () => {
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Valima Ceremony - Md. Mujeeb Ullah Khan',
    dates: '20270114/20270115',
    details: 'Dinner: After Isha Prayer',
    location: 'Qamar Function Hall, Near Jahan Aara Masjid, Humayun Nagar, Hyderabad'
  });
  window.open('https://calendar.google.com/calendar/render?' + q, '_blank', 'noopener');
};
