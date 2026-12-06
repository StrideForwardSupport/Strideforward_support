'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  navigation?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('open', !expanded);
  menuButton.setAttribute('aria-expanded', String(!expanded));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (navigation && !navigation.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
});
window.matchMedia('(min-width: 851px)').addEventListener('change', (event) => { if (event.matches) closeMenu(); });
const filters = document.querySelectorAll('[data-filter]');
const courses = document.querySelectorAll('[data-category]');
filters.forEach((filter) => filter.addEventListener('click', () => {
  filters.forEach((button) => {
    const active = button === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  let visible = 0;
  courses.forEach((course) => {
    course.hidden = filter.dataset.filter !== 'all' && course.dataset.category !== filter.dataset.filter;
    if (!course.hidden) visible += 1;
  });
  const result = document.querySelector('#filter-result');
  if (result) result.textContent = `${visible} planned courses shown.`;
}));
const planner = document.querySelector('#route-planner');
const routes = {
  dsa: {
    title: 'Your specialist support route',
    steps: ['Check your DSA award or speak to your university disability team about applying.', 'Look at which support role and hours your funding body has authorised.', 'Use a registered provider with qualified capacity for your role and preferred delivery method.'],
    note: 'StrideForward is preparing to launch and cannot accept funded work yet.',
    url: 'support.html', link: 'Explore mentoring and study skills'
  },
  private: {
    title: 'Your private coaching route',
    steps: ['Think about the goal you would like to work towards.', 'Explore the proposed coaching and workshop themes.', 'Before booking, check the practitioner, full price, dates, adjustments and cancellation terms.'],
    note: 'Private coaching is paid separately. Our prices and booking dates are still being finalised.',
    url: 'coaching.html', link: 'Explore coaching and courses'
  },
  unsure: {
    title: 'Start with what would help',
    steps: ['For routines, university transitions and accessing study, explore specialist mentoring.', 'For reading, note-taking, assignment planning and revision strategies, explore study skills.', 'For interviews, presentations and wider personal goals, explore private coaching.'],
    note: 'You do not have to work it all out at once. Our free checklist can help you prepare for a conversation.',
    url: 'resources.html', link: 'Find useful resources'
  }
};
planner?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(planner);
  const route = routes[data.get('route')] || routes.unsure;
  const audience = data.get('audience');
  const result = document.querySelector('#route-result');
  result.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = audience === 'institution' ? 'Before making a referral' : route.title;
  result.append(heading);
  const steps = audience === 'institution' ? ['Confirm the provider’s registration, approved roles and practitioner eligibility.', 'Check current capacity, regional coverage and the student’s delivery preference before requesting a quote.', 'Share personal information only through an agreed, lawful and secure referral route.'] : route.steps;
  const list = document.createElement('ol');
  steps.forEach((text) => { const li = document.createElement('li'); li.textContent = text; list.append(li); });
  result.append(list);
  const note = document.createElement('p');
  note.textContent = audience === 'supporter' ? `${route.note} The student’s voice and preferences remain central; parent/carer access to records is not automatic.` : route.note;
  result.append(note);
  const link = document.createElement('a');
  link.href = audience === 'institution' ? 'institutions.html' : route.url;
  link.textContent = audience === 'institution' ? 'Read our institution approach' : route.link;
  link.className = 'text-link'; result.append(link);
  result.hidden = false;
  result.focus();
});
