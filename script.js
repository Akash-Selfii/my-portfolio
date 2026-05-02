/* ============================================================
   AKASH PORTFOLIO — script.js
   Save at: portfolio/js/script.js
   ============================================================ */

'use strict';

/* ─── THEME MANAGEMENT ─── */
const ThemeManager = (() => {
  const html = document.documentElement;
  const KEY = 'ak-theme';

  function init() {
    const saved = localStorage.getItem(KEY) || 'dark';
    apply(saved);
    document.querySelectorAll('.btn-theme, #themeToggle').forEach(btn => {
      btn.addEventListener('click', toggle);
    });
  }

  function apply(theme) {
    html.setAttribute('data-theme', theme);
    document.querySelectorAll('.btn-theme, #themeToggle').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    });
    localStorage.setItem(KEY, theme);
  }

  function toggle() {
    const curr = html.getAttribute('data-theme');
    apply(curr === 'dark' ? 'light' : 'dark');
  }

  return { init };
})();

/* ─── CUSTOM CURSOR ─── */
const Cursor = (() => {
  let mx = 0, my = 0, rx = 0, ry = 0;
  let cursor, ring;

  function init() {
    cursor = document.getElementById('cursor');
    ring   = document.getElementById('cursorRing');
    if (!cursor || !ring) return;
    if (window.matchMedia('(hover: none)').matches) return;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    const hoverable = 'a, button, .skill-card, .project-card, .glass-card, .social-btn, .cert-card';
    document.querySelectorAll(hoverable).forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });

    animate();
  }

  function animate() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animate);
  }

  return { init };
})();

/* ─── MOBILE NAV ─── */
const MobileNav = (() => {
  function init() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  return { init };
})();

/* ─── ACTIVE NAV HIGHLIGHT ─── */
const NavHighlight = (() => {
  function init() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-menu a[href^="#"]');
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          const active = document.querySelector(`.nav-menu a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
  }

  return { init };
})();

/* ─── TYPING EFFECT ─── */
const Typer = (() => {
  const phrases = [
    'Aspiring Software Developer',
    'UI/UX Designer',
    'Creative Problem Solver',
    'Frontend Developer',
    'Figma Enthusiast',
  ];
  let pi = 0, ci = 0, deleting = false;

  function init() {
    const el = document.getElementById('typedText');
    if (!el) return;
    loop(el);
  }

  function loop(el) {
    const word = phrases[pi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(() => loop(el), 1800);
        return;
      }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(() => loop(el), deleting ? 38 : 75);
  }

  return { init };
})();

/* ─── SCROLL REVEAL ─── */
const ScrollReveal = (() => {
  function init() {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .tl-item');
    if (!targets.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Animate skill bars
          const fill = entry.target.querySelector('.skill-bar-fill');
          const pct  = entry.target.dataset.progress;
          if (fill && pct) {
            setTimeout(() => { fill.style.width = pct + '%'; }, 250);
          }

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    targets.forEach(t => observer.observe(t));
  }

  return { init };
})();

/* ─── PARALLAX HERO ORBS ─── */
const Parallax = (() => {
  function init() {
    const orbs = document.querySelectorAll('.orb');
    if (!orbs.length) return;
    if (window.matchMedia('(hover: none)').matches) return;

    document.addEventListener('mousemove', e => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      orbs.forEach((orb, i) => {
        const strength = (i + 1) * 12;
        orb.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      });
    });
  }

  return { init };
})();

/* ─── COUNTER ANIMATION ─── */
const Counter = (() => {
  function init() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el  = entry.target;
        const end = parseInt(el.dataset.count);
        const dur = 1600;
        const step = end / (dur / 16);
        let cur = 0;
        const timer = setInterval(() => {
          cur = Math.min(cur + step, end);
          el.textContent = Math.floor(cur) + (el.dataset.suffix || '');
          if (cur >= end) clearInterval(timer);
        }, 16);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  return { init };
})();

/* ─── CONTACT FORM ─── */
const ContactForm = (() => {
  function init() {
    const form = document.getElementById('contactForm');
    const btn  = document.getElementById('sendBtn');
    if (!form || !btn) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        form.reset();
        setTimeout(() => {
          btn.textContent = 'Send Message →';
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      }, 1200);
    });
  }

  return { init };
})();

/* ─── SMOOTH SCROLL for hash links ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ─── NAVBAR SCROLL STATE ─── */
function initNavScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.style.borderBottomColor = window.scrollY > 10
      ? 'var(--border)'
      : 'transparent';
  }, { passive: true });
}

/* ─── INIT ALL ─── */
document.addEventListener('DOMContentLoaded', () => {
  ThemeManager.init();
  Cursor.init();
  MobileNav.init();
  NavHighlight.init();
  Typer.init();
  ScrollReveal.init();
  Parallax.init();
  Counter.init();
  ContactForm.init();
  initSmoothScroll();
  initNavScroll();
});
