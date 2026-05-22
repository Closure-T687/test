/* Cursor glow tracking */
(() => {
  const root = document.documentElement;
  let rafId = null;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      root.style.setProperty('--mx', `${x}%`);
      root.style.setProperty('--my', `${y}%`);
    });
  }, { passive: true });
})();

/* Mobile nav toggle */
(() => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    links.classList.toggle('is-open');
  });

  document.addEventListener('click', (e) => {
    const withinNav = e.target.closest('.navbar');
    if (!withinNav && links.classList.contains('is-open')) {
      links.classList.remove('is-open');
    }
  });
})();

/* Scroll reveal */
(() => {
  const els = document.querySelectorAll('.section-reveal');
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
})();

/* Typing effect */
(() => {
  const el = document.querySelector('.typing-text');
  if (!el) return;

  let words = [];
  try {
    words = JSON.parse(el.dataset.words || '[]');
  } catch {
    words = [];
  }
  if (!words.length) return;

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const typeSpeed = 55;
  const deleteSpeed = 30;
  const pauseAfterType = 900;
  const pauseAfterDelete = 250;

  const tick = () => {
    const current = words[wordIndex] ?? '';
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        deleting = true;
        setTimeout(tick, pauseAfterType);
        return;
      }
      setTimeout(tick, typeSpeed);
    } else {
      charIndex--;
      el.textContent = current.slice(0, Math.max(0, charIndex));
      if (charIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, pauseAfterDelete);
        return;
      }
      setTimeout(tick, deleteSpeed);
    }
  };

  el.textContent = '';
  setTimeout(tick, 250);
})();

/* Simple form UX (no backend) */
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const prev = btn ? btn.textContent : 'Send Message';

    if (btn) btn.textContent = 'Sending...';

    // Fake success
    setTimeout(() => {
      if (btn) btn.textContent = 'Message Sent ✓';
      form.reset();
      setTimeout(() => {
        if (btn) btn.textContent = prev;
      }, 1200);
    }, 700);
  });
})();
