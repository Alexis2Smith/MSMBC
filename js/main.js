/* ═══════════════════════════════════════════════════════
   MAGGIE STREET MBC — MAIN JAVASCRIPT
═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── STICKY NAV ───────────────────────────────────────
  const header = document.getElementById('site-header');

  function handleScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNav();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ─── MOBILE NAV ───────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('main-nav');

  hamburger.addEventListener('click', function () {
    this.classList.toggle('open');
    mainNav.classList.toggle('open');
  });

  // Close mobile nav when a link is clicked
  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
    });
  });

  // ─── ACTIVE NAV LINK ──────────────────────────────────
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // ─── SMOOTH SCROLL ────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const targetY = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  // ─── SCROLL REVEAL ────────────────────────────────────
  const revealEls = document.querySelectorAll(
    '.time-card, .welcome-inner > *, .leader-card, .ministry-card, ' +
    '.give-card, .sermon-block, .sermon-video, .social-block, ' +
    '.contact-info, .contact-form-wrap, .footer-inner > *'
  );

  revealEls.forEach(el => {
    el.classList.add('js-reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger siblings in the same grid
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.js-reveal:not(.revealed)'));
        const delay = siblings.indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));

  // ─── CONTACT FORM ─────────────────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn.textContent;

      btn.textContent = 'Message Sent ✓';
      btn.style.background = '#2a7a2a';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3500);
    });
  }

  // ─── VIDEO PLACEHOLDER CLICK ──────────────────────────
  const videoPlaceholder = document.querySelector('.video-placeholder');
  if (videoPlaceholder) {
    videoPlaceholder.addEventListener('click', function () {
      window.open('https://www.youtube.com/@maggiestreet7293', '_blank');
    });
    videoPlaceholder.style.cursor = 'pointer';
  }

  // Initial call
  handleScroll();
})();
