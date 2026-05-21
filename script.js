/* ══════════════════════════════════════
   MASTER OF MASTERS — SCRIPT.JS
   Cinematic Dark Redesign
══════════════════════════════════════ */

const WA = '27820649768';
function wa(msg) {
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ══ PAGE LOADER ══ */
window.addEventListener('DOMContentLoaded', () => {
  const loader   = document.getElementById('loader');
  const progress = document.getElementById('lp');
  const text     = document.getElementById('lt');

  const steps = [
    [0,   'Initialising…'],
    [25,  'Loading services…'],
    [55,  'Setting up security…'],
    [80,  'Almost ready…'],
    [100, 'Welcome'],
  ];

  let i = 0;
  const tick = () => {
    if (i >= steps.length) {
      setTimeout(() => loader.classList.add('gone'), 300);
      return;
    }
    const [pct, msg] = steps[i++];
    progress.style.width = pct + '%';
    text.textContent = msg;
    setTimeout(tick, i === steps.length ? 400 : 480);
  };
  tick();
});

/* ══ CUSTOM CURSOR ══ */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursor-trail');

if (cursor && window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', e => {
    cursor.style.left      = e.clientX + 'px';
    cursor.style.top       = e.clientY + 'px';
    cursorTrail.style.left = e.clientX + 'px';
    cursorTrail.style.top  = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .svc-big, .svc-sm, .combo-card, .pill').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      cursor.style.background = '#C9A84C';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}

/* ══ NAV TOGGLE ══ */
function toggleNav() {
  const toggle  = document.getElementById('nav-toggle');
  const drawer  = document.getElementById('drawer');
  toggle.classList.toggle('open');
  drawer.classList.toggle('open');
}

/* ══ NAV SCROLL ══ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ══ HERO ANIMATED LINES ══ */
(function heroLines() {
  const container = document.getElementById('hero-lines');
  if (!container) return;

  for (let i = 0; i < 8; i++) {
    const line = document.createElement('div');
    const isVert = Math.random() > 0.5;
    const pos    = Math.random() * 100;
    const dur    = 6 + Math.random() * 8;
    const delay  = Math.random() * 4;

    Object.assign(line.style, {
      position:  'absolute',
      background: 'linear-gradient(to ' + (isVert ? 'bottom' : 'right') + ', transparent, rgba(201,168,76,0.06), transparent)',
      opacity:   '0',
      animation: `lineFade ${dur}s ease ${delay}s infinite`,
      ...(isVert ? {
        width:  '1px', height: '100%',
        left:   pos + '%', top: '0',
      } : {
        width:  '100%', height: '1px',
        top:    pos + '%', left: '0',
      }),
    });
    container.appendChild(line);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes lineFade {
      0%   { opacity: 0; }
      30%  { opacity: 1; }
      70%  { opacity: 1; }
      100% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ══ SCROLL REVEAL ══ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity   = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.about-inner > *, .spotlight-inner > *, .contact-inner > *, .svc-big, .svc-sm, .combo-card, .why-item, .spf, .ac'
).forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(32px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  revealObserver.observe(el);
});

/* ══ CCTV CLOCKS ══ */
function updateClocks() {
  const now = new Date().toLocaleTimeString('en-ZA', { hour12: false });
  ['ct1','ct2','ct3','ct4'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = now;
  });
}
updateClocks();
setInterval(updateClocks, 1000);

/* ══ SEND QUOTE VIA WHATSAPP ══ */
function sendQuote() {
  const name   = document.getElementById('fn')?.value.trim();
  const phone  = document.getElementById('fp')?.value.trim();
  const svc    = document.getElementById('fs')?.value;
  const detail = document.getElementById('fd')?.value.trim();

  if (!name || !phone) {
    alert('Please enter your name and WhatsApp number so we can reach you.');
    return;
  }

  const msg =
`🏗️ QUOTE REQUEST — Master of Masters

Good day! I would like to request a free quote.

My Details:
• Name: ${name}
• WhatsApp: ${phone}

Service Required: ${svc || 'Not specified'}

Project Details:
${detail || 'No additional details provided.'}

Please contact me at your earliest convenience. Thank you!`;

  wa(msg);
}

/* ══ HERO PILLS → WA ══ */
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    const service = pill.textContent.replace(/[^a-zA-Z &]/g, '').trim();
    wa(`Hello! I would like a free quote for ${service} from Master of Masters.`);
  });
});

/* ══ SMOOTH ANCHOR SCROLL ══ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ══ STAGGER REVEAL ON LOAD ══ */
window.addEventListener('load', () => {
  document.querySelectorAll('.svc-sm').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.06) + 's';
  });
  document.querySelectorAll('.combo-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.08) + 's';
  });
  document.querySelectorAll('.why-item').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.06) + 's';
  });
});
