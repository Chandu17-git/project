/* ============================================================
   VISHWADHARAM SECURITY SERVICES (VSS) — Main JavaScript
   ============================================================ */

/* ── Loading Screen ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    if (loader) loader.classList.add('hidden');
  }, 1900);
});

/* ── Scroll Progress Bar ── */
window.addEventListener('scroll', () => {
  const progress = document.getElementById('scroll-progress');
  if (!progress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollTop / docHeight * 100) + '%';
});

/* ── Sticky Header ── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Mobile Hamburger Menu ── */
const hamburger = document.querySelector('.hamburger');
const navMobile = document.querySelector('.nav-mobile');

if (hamburger && navMobile) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMobile.classList.toggle('open');
    document.body.style.overflow = navMobile.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navMobile.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navMobile.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (header && !header.contains(e.target) && !navMobile.contains(e.target)) {
      hamburger.classList.remove('open');
      navMobile.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ── Active Nav Link ── */
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    if (link.dataset.page === page) link.classList.add('active');
  });
})();

/* ── Hero Slider ── */
(function heroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); startTimer(); });
  });

  goTo(0);
  startTimer();
})();

/* ── Scroll Reveal ── */
(function scrollReveal() {
  const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const elements = document.querySelectorAll(selectors);
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ── Animated Counters ── */
(function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = Date.now();

      const tick = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ── Testimonial Slider ── */
(function testimonialSlider() {
  const track = document.querySelector('.testimonials-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.querySelector('.testimonial-btn.prev');
  const nextBtn = document.querySelector('.testimonial-btn.next');
  const dots = document.querySelectorAll('.t-dot');
  if (!track || !cards.length) return;

  let current = 0;
  let autoTimer = null;

  function getVisibleCount() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function getCardWidth() {
    const card = cards[0];
    const trackStyle = window.getComputedStyle(track);
    // Dynamically retrieve CSS grid/flex gap for flawless offsets on resize
    const gap = parseInt(trackStyle.gap, 10) || 28;
    return card.getBoundingClientRect().width + gap;
  }

  function maxIndex() {
    return Math.max(0, cards.length - getVisibleCount());
  }

  function updateDots() {
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex()));
    const cardW = getCardWidth();
    track.style.transform = `translateX(-${current * cardW}px)`;
    updateDots();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); startAuto(); }));

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      const next = current >= maxIndex() ? 0 : current + 1;
      goTo(next);
    }, 4500);
  }

  updateDots();
  startAuto();
  window.addEventListener('resize', () => goTo(0));
})();

/* ── Interactive Click Events ── */
(function interactiveCards() {
  // 1. Why Choose Us / Features Cards (index.html & about.html)
  const whyCards = document.querySelectorAll('.why-card');
  if (whyCards.length > 0) {
    whyCards.forEach(card => {
      card.addEventListener('click', () => {
        const isActive = card.classList.contains('active');
        whyCards.forEach(c => c.classList.remove('active'));
        if (!isActive) {
          card.classList.add('active');
        }
      });
    });
  }

  // 2. Industries We Serve Cards (index.html & services.html)
  const industryCards = document.querySelectorAll('.industry-page-card, .industry-card');
  if (industryCards.length > 0) {
    industryCards.forEach(card => {
      card.addEventListener('click', () => {
        const isActive = card.classList.contains('active');
        industryCards.forEach(c => c.classList.remove('active'));
        if (!isActive) {
          card.classList.add('active');
        }
      });
    });
  }
})();

/* ── Back To Top ── */
(function backToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ── Button Ripple Effect ── */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-primary, .btn-outline, .btn-submit');
  if (!btn) return;

  const ripple = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `
    position:absolute; border-radius:50%;
    width:${size}px; height:${size}px;
    left:${e.clientX - rect.left - size/2}px;
    top:${e.clientY - rect.top - size/2}px;
    background:rgba(255,255,255,0.25);
    transform:scale(0); animation:rippleAnim 0.6s ease-out forwards;
    pointer-events:none;
  `;

  if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = '@keyframes rippleAnim{to{transform:scale(2.5);opacity:0}}';
    document.head.appendChild(style);
  }

  const prevPosition = btn.style.position;
  if (!btn.style.position) btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
});

/* ── Contact Form Validation ── */
(function contactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const popup = document.getElementById('success-popup');
  const popupClose = document.querySelector('.popup-close');

  function validate(field) {
    const val = field.value.trim();
    const group = field.closest('.form-group');
    const errMsg = group ? group.querySelector('.error-msg') : null;
    let valid = true;
    let msg = '';

    if (field.required && !val) {
      valid = false;
      msg = 'This field is required.';
    } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      valid = false;
      msg = 'Please enter a valid email address.';
    } else if (field.name === 'phone' && val && !/^[+\d\s\-()]{7,15}$/.test(val)) {
      valid = false;
      msg = 'Please enter a valid phone number.';
    }

    field.classList.toggle('error', !valid);
    if (errMsg) {
      errMsg.textContent = msg;
      errMsg.classList.toggle('show', !valid);
    }
    return valid;
  }

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validate(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = form.querySelectorAll('input, select, textarea');
    let allValid = true;
    fields.forEach(f => { if (!validate(f)) allValid = false; });

    if (allValid) {
      if (popup) popup.classList.add('show');
      form.reset();
    }
  });

  if (popupClose && popup) {
    popupClose.addEventListener('click', () => popup.classList.remove('show'));
    popup.addEventListener('click', (e) => {
      if (e.target === popup) popup.classList.remove('show');
    });
  }
})();

/* ── Typing Text Animation ── */
(function typingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'Professional Security Solutions',
    'Trusted Protection Services',
    'Vigilance. Discipline. Reliability.',
    '24/7 Security Support',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];
    el.textContent = isDeleting
      ? current.substring(0, charIndex--)
      : current.substring(0, charIndex++);

    let delay = isDeleting ? 60 : 90;

    if (!isDeleting && charIndex > current.length) {
      delay = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex < 0) {
      isDeleting = false;
      charIndex = 0;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
})();

/* ── Smooth page transition ── */
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')
    || href.startsWith('http') || link.target === '_blank') return;

  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.style.transition = 'opacity 0.25s ease';
    document.body.style.opacity = '0';
    setTimeout(() => { window.location.href = href; }, 260);
  });
});

// Fade in on page load
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => {
    setTimeout(() => { document.body.style.opacity = '1'; }, 50);
  });
});