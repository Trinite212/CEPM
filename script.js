const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Reveal page elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Keep the active navigation item in sync with the visible section.
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

const roadProjectSlides = document.querySelectorAll('.project-three .project-slide');
if (roadProjectSlides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let currentRoadSlide = 0;
  window.setInterval(() => {
    roadProjectSlides[currentRoadSlide].classList.remove('active');
    currentRoadSlide = (currentRoadSlide + 1) % roadProjectSlides.length;
    roadProjectSlides[currentRoadSlide].classList.add('active');
  }, 4500);
}

document.getElementById('year').textContent = new Date().getFullYear();

// This static site has no server. The form prepares an email for the company.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get('name').trim();
  const email = data.get('email').trim();
  const subject = data.get('subject');
  const message = data.get('message').trim();

  const emailSubject = encodeURIComponent(`Website enquiry: ${subject}`);
  const emailBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${subject}\n\nMessage:\n${message}`
  );
  document.getElementById('formFeedback').textContent = 'Opening your email application with the enquiry details...';
  window.location.href = `mailto:niyonshutijeanclaude98@gmail.com?subject=${emailSubject}&body=${emailBody}`;
});
