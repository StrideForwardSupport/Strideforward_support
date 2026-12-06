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
const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  const service = new URLSearchParams(window.location.search).get('service');
  const select = document.querySelector('#service');
  if ([...select.options].some(option => option.value === service)) select.value = service;
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(enquiryForm);
    const subject = `Website enquiry: ${select.options[select.selectedIndex].text}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${select.options[select.selectedIndex].text}\n\n${data.get('message') || ''}`;
    window.location.href = `mailto:info@strideforward-support.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector('#enquiry-status').textContent = 'Your email app should open with a draft. Please send it to complete your enquiry. If nothing opens, email info@strideforward-support.co.uk directly.';
  });
}
