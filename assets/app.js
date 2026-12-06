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
    document.querySelector('#enquiry-status').textContent = 'This preview is not connected yet. Your enquiry has not been sent or saved.';
  });
}
