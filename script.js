/* =========================================
   Ashley Wellness – Main JavaScript
   ========================================= */

/* ---------- Navbar scroll effect ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ---------- Mobile nav toggle ---------- */
const hamburger = document.querySelector('.hamburger');
const mobileNav  = document.querySelector('.mobile-nav');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

/* Close mobile nav on link click */
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Smooth scroll for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---------- Scroll reveal / fade-up ---------- */
const fadeItems = document.querySelectorAll('.fade-up');
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
fadeItems.forEach(el => revealObserver.observe(el));

/* ---------- Appointment form ---------- */
const appointmentForm = document.getElementById('appointmentForm');
const formSuccess      = document.querySelector('.form-success');

if (appointmentForm) {
  appointmentForm.addEventListener('submit', e => {
    e.preventDefault();

    /* Basic client-side validation */
    const inputs = appointmentForm.querySelectorAll('[required]');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#e05c75';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });

    if (!valid) return;

    /* Simulate submission (replace with real endpoint as needed) */
    const submitBtn = appointmentForm.querySelector('.form-submit');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      appointmentForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'block';
    }, 1200);
  });
}

/* ---------- Active nav link on scroll ---------- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop - navbar.offsetHeight - 60;
    if (window.scrollY >= sectionTop) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = 'var(--color-primary)';
    }
  });
}, { passive: true });

/* ---------- Stagger fade-up for grid children ---------- */
document.querySelectorAll('.services-grid, .testimonials-grid, .process-steps').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.classList.add('fade-up');
    child.style.transitionDelay = (i * 0.1) + 's';
    revealObserver.observe(child);
  });
});
