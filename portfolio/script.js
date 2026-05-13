const cursor = document.getElementById('cursor');
const trail = document.getElementById('trail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

(function animateTrail() {
  tx += (mx - tx) * 0.1;
  ty += (my - ty) * 0.1;
  trail.style.left = tx + 'px';
  trail.style.top = ty + 'px';
  requestAnimationFrame(animateTrail);
})();

document.querySelectorAll('a, button, .proj-card, .edu-card, .cert-card, .contact-card, .skill-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('big');
    trail.classList.add('big');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('big');
    trail.classList.remove('big');
  });
});

const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const w = fill.getAttribute('data-w');
      setTimeout(() => { fill.style.width = w + '%'; }, 200);
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.sbar-fill').forEach(bar => barObserver.observe(bar));


const termLines = document.querySelectorAll('.term-body p');
termLines.forEach((line, i) => {
  line.style.opacity = '0';
  line.style.transform = 'translateY(6px)';
  line.style.transition = `opacity 0.4s ease ${0.8 + i * 0.18}s, transform 0.4s ease ${0.8 + i * 0.18}s`;
  setTimeout(() => {
    line.style.opacity = '';
    line.style.transform = '';
  }, 100);
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--accent)';
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(section => sectionObserver.observe(section));
