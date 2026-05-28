// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
});
function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('a, button, .project-item, .skill-block, .contact-link').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '56px';
    ring.style.height = '56px';
    cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px) scale(1.5)`;
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px';
    ring.style.height = '36px';
  });
});

// NAV SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  const prog = document.getElementById('progress');
  const h = document.documentElement.scrollHeight - window.innerHeight;
  prog.style.width = (window.scrollY / h * 100) + '%';
});

// SKILL BARS ANIMATION (Intersection Observer)
const bars = document.querySelectorAll('.skill-bar-fill');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = getComputedStyle(e.target).getPropertyValue('--w');
    }
  });
}, { threshold: 0.5 });
bars.forEach(b => obs.observe(b));

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth' });
  });
});

window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('loaded');
    setTimeout(() => preloader.remove(), 450);
  }
});

const revealTargets = document.querySelectorAll('section, .project-item, .skill-block, .timeline-item, .contact-link, .readme-card, .linkedin-card');
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealTargets.forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
