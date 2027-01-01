const $ = id => document.getElementById(id);

// Soft generated chimes (no copyrighted audio)
let ac, timer, muted = false;
const notes = [293.66, 369.99, 440, 587.33, 440, 369.99, 329.63, 440];
let n = 0;
function chime() {
  if (muted || document.hidden) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.frequency.value = notes[n++ % notes.length];
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.06, t + 0.08);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
  o.connect(g).connect(ac.destination);
  o.start(t); o.stop(t + 2.5);
}
$('snd').onclick = () => { muted = !muted; $('snd').textContent = muted ? '🔇' : '🔊'; };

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
  try { ac = new AudioContext(); chime(); timer = setInterval(chime, 900); } catch {}
  setTimeout(() => gate.remove(), 2000);
  setInterval(petal, 700);
};

$('lang').onclick = () => {
  const ur = document.body.classList.toggle('urdu');
  $('lang').textContent = ur ? 'English' : 'اردو';
};

const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(s => io.observe(s));

// Scratch card
const cv = $('scratch'), cx = cv.getContext('2d');
const gr = cx.createLinearGradient(0, 0, 270, 245);
gr.addColorStop(0, '#9c7230'); gr.addColorStop(.5, '#f0da9c'); gr.addColorStop(1, '#a87c36');
cx.fillStyle = gr; cx.fillRect(0, 0, 270, 245);
for (let i = 0; i < 500; i++) {
  cx.fillStyle = `rgba(255,255,255,${Math.random() * .7})`;
  cx.fillRect(Math.random() * 270, Math.random() * 245, 2, 2);
}
cx.globalCompositeOperation = 'destination-out';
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
    for (let i = 0; i < 40; i++) setTimeout(petal, i * 40);
  }
}
cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); scratch(e); };
cv.onpointermove = scratch;
cv.onpointerup = cv.onpointercancel = () => down = false;

// Countdown to 8 PM IST (approximate Isha) on 14 Jan 2027
const target = Date.parse('2027-01-14T20:00:00+05:30');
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
    text: 'Walima Ceremony - Md. Mujeeb Ullah Khan',
    dates: '20270114/20270115',
    details: 'Dinner: After Isha',
    location: 'Qamar Function Hall, Near Jahan Aara Masjid, Humayun Nagar, Hyderabad'
  });
  window.open('https://calendar.google.com/calendar/render?' + q, '_blank', 'noopener');
};
