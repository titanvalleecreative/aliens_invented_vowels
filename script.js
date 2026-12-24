const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('open', !isOpen);
  menuButton.querySelector('.sr-only').textContent = isOpen ? 'Open menu' : 'Close menu';
});

navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.sr-only').textContent = 'Open menu';
}));

document.getElementById('year').textContent = new Date().getFullYear();

const visitRequestForm = document.getElementById('visit-request-form');
const visitDateInput = document.getElementById('visit-date');

function updateEarliestVisitDate() {
  const earliest = new Date();
  earliest.setHours(12, 0, 0, 0);
  earliest.setDate(earliest.getDate() + 14);
  const year = earliest.getFullYear();
  const month = String(earliest.getMonth() + 1).padStart(2, '0');
  const day = String(earliest.getDate()).padStart(2, '0');
  visitDateInput.min = `${year}-${month}-${day}`;
}

updateEarliestVisitDate();

visitRequestForm.addEventListener('submit', (event) => {
  updateEarliestVisitDate();
  if (!visitRequestForm.reportValidity()) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  const details = new FormData(visitRequestForm);
  const body = [
    'Author visit request',
    '',
    `Name: ${details.get('name')}`,
    `Email: ${details.get('email')}`,
    `Phone number: ${details.get('phone')}`,
    `Preferred contact method: ${details.get('contact_method')}`,
    `Requested date: ${details.get('requested_date')}`,
    `Visit location: ${details.get('location')}`,
    '',
    `Additional details: ${details.get('details') || 'None provided'}`,
  ].join('\n');
  window.location.href = `mailto:titanvalleecreative@gmail.com?subject=${encodeURIComponent('Author Visit Request')}&body=${encodeURIComponent(body)}`;
});

const siteStarfall = document.querySelector('.site-starfall');
if (siteStarfall) {
  const starCount = 48;
  const starSettings = [];
  const stars = document.createDocumentFragment();
  let seed = 2811;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let index = 0; index < starCount; index += 1) {
    const star = document.createElement('span');
    star.textContent = index % 3 === 0 ? '★' : '✦';
    star.style.setProperty('--star-x', `${(2 + random() * 96).toFixed(2)}%`);
    star.style.setProperty('--star-size', `${Math.round(14 + random() * 15)}px`);
    star.style.setProperty('--star-drift', `${Math.round(random() * 110 - 55)}px`);
    star.style.setProperty('--twinkle-delay', `${(-random() * 2.6).toFixed(2)}s`);
    starSettings.push({ star, speed: 92 + random() * 50, phase: (index + random()) / starCount });
    stars.append(star);
  }
  siteStarfall.append(stars);

  let previousDistance = 0;
  const updateStarfall = () => {
    const distance = Math.ceil(siteStarfall.getBoundingClientRect().height + 84);
    if (distance === previousDistance) return;
    previousDistance = distance;
    siteStarfall.style.setProperty('--fall-distance', `${distance}px`);
    starSettings.forEach(({ star, speed, phase }) => {
      const duration = distance / speed;
      star.style.setProperty('--fall-duration', `${duration.toFixed(2)}s`);
      star.style.setProperty('--fall-delay', `${(-duration * phase).toFixed(2)}s`);
    });
  };

  updateStarfall();
  window.addEventListener('load', updateStarfall, { once: true });
  window.addEventListener('resize', updateStarfall, { passive: true });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(updateStarfall);
    observer.observe(document.querySelector('main'));
    observer.observe(document.querySelector('footer'));
  }
}
