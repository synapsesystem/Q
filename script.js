// Custom cursor
const cur = document.getElementById('cursor');
const ring = document.getElementById('cring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
});

(function animR() {
  rx += (mx - rx) * .12; ry += (my - ry) * .12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animR);
})();

document.querySelectorAll('a,button,.chip,.menu-card,.hblock,.estat,.sband-item,.hcard-cta').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.transform = 'translate(-50%,-50%) scale(2.5)';
    ring.style.transform = 'translate(-50%,-50%) scale(1.4)';
    ring.style.borderColor = 'rgba(200,146,58,.8)';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.transform = 'translate(-50%,-50%) scale(1)';
    ring.style.transform = 'translate(-50%,-50%) scale(1)';
    ring.style.borderColor = 'rgba(200,146,58,.5)';
  });
});

// Navbar scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 70));

// Particles
const pc = document.getElementById('parts');
for (let i = 0; i < 24; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.bottom = (Math.random() * 35) + '%';
  p.style.setProperty('--d', (6 + Math.random() * 8) + 's');
  p.style.setProperty('--dl', (Math.random() * 9) + 's');
  pc.appendChild(p);
}

// Scroll reveal
const obs = new IntersectionObserver(e => {
  e.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('vis'); obs.unobserve(x.target); }
  });
}, { threshold: .1 });
document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));

// Reservation form
function handleBook(e) {
  e.preventDefault();
  const lbl = document.getElementById('btnlbl');
  const btn = e.target.querySelector('.rform-sub');
  lbl.textContent = '✓ Reservation Confirmed!';
  btn.style.background = 'linear-gradient(135deg,#4caf50,#66bb6a)';
  btn.style.boxShadow = '0 8px 30px rgba(76,175,80,.3)';
  setTimeout(() => {
    lbl.textContent = 'Confirm Reservation';
    btn.style.background = '';
    btn.style.boxShadow = '';
    e.target.reset();
  }, 3500);
}
