const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const revealSelectors = [
  '.about-text', '.about-hobbies',
  '.timeline-item',
  '.skills-group',
  '.cert-card',
  '.project-card',
  '.exp-card',
  '.contact-item',
  '.contact-form'
];
revealSelectors.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.animation = 'none';
        bar.offsetHeight; // reflow
        bar.style.animation = '';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-group').forEach(g => skillObserver.observe(g));

const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--purple-l)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    const btn = form.querySelector('button[type="submit"]');
    // If no Formspree action set, show alert
    if (form.action.includes('YOUR_FORMSPREE_URL')) {
      e.preventDefault();
      alert('Please connect Formspree! Go to formspree.io, create a free form, and paste the action URL in index.html');
      return;
    }
    btn.textContent = 'Sending…';
    btn.disabled = true;
  });
}

const konamiCode = [38,38,40,40,37,39,37,39,66,65];
let konamiIndex = 0;
document.addEventListener('keydown', (e) => {
  if (e.keyCode === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      document.body.style.filter = document.body.style.filter ? '' : 'hue-rotate(120deg)';
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

console.log('%c👾 Hey there, curious dev!', 'font-size:1.2rem;color:#a78bfa;font-weight:bold;');
console.log('%cLike what you see? Let\'s connect!', 'color:#22d3ee;');
