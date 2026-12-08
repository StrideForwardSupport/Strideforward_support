'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  navigation?.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  closeDropdowns();
}
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('open', !expanded);
  menuButton.setAttribute('aria-expanded', String(!expanded));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true' && !document.querySelector('.nav-dropdown-toggle[aria-expanded="true"]')) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (navigation && !navigation.contains(event.target) && !menuButton?.contains(event.target)) closeMenu();
});
window.matchMedia('(min-width: 1051px)').addEventListener('change', (event) => { if (event.matches) closeMenu(); });
const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) {
  const requestedService = new URLSearchParams(window.location.search).get('service');
  const service = requestedService;
  if (['mentoring','study-skills','private-mentoring','private-study-skills'].includes(service)) {
    const label = service.includes('mentoring') ? 'Specialist Mentoring (SM-ASC)' : 'Study Skills Tutoring (ASC)';
    const option = new Option((service.startsWith('private-') ? 'Private: ' : '') + label, service);
    document.querySelector('#service').add(option);
  }
  const selectedArea = new URLSearchParams(window.location.search).get('area');
  if (selectedArea) document.querySelector('#enquiry-message').value = `Area: ${selectedArea.slice(0,120)}\n`; 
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

const applicationForm = document.querySelector('#application-form');
function base64Bytes(bytes) {
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 8192) binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  return btoa(binary).match(/.{1,76}/g)?.join('\r\n') || '';
}
applicationForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const status = document.querySelector('#application-status');
  const button = applicationForm.querySelector('button[type="submit"]');
  const data = new FormData(applicationForm);
  const files = [data.get('cv'), data.get('cover')];
  if (files.some(file => !(file instanceof File) || !file.size || file.size > 5 * 1024 * 1024 || !/\.(pdf|docx?)$/i.test(file.name))) {
    status.textContent = 'Please choose a PDF or Word document of up to 5 MB for both attachments.';
    return;
  }
  button.disabled = true;
  status.textContent = 'Preparing your application on this device…';
  try {
    const boundary = `StrideForward_${crypto.randomUUID()}`;
    const text = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\n${data.get('details')}`;
    const parts = ['To: info@strideforward-support.co.uk', 'Subject: StrideForward team application', 'X-Unsent: 1', 'MIME-Version: 1.0', `Content-Type: multipart/mixed; boundary="${boundary}"`, '', `--${boundary}`, 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', base64Bytes(new TextEncoder().encode(text))];
    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      parts.push(`--${boundary}`, 'Content-Type: application/octet-stream', 'Content-Transfer-Encoding: base64', `Content-Disposition: attachment; filename="${safeName}"`, '', base64Bytes(new Uint8Array(await file.arrayBuffer())));
    }
    parts.push(`--${boundary}--`, '');
    const url = URL.createObjectURL(new Blob([parts.join('\r\n')], {type:'message/rfc822'}));
    const download = document.createElement('a');
    download.href = url; download.download = 'StrideForward-application.eml'; download.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    status.textContent = 'Draft downloaded with your CV and cover letter. Nothing has been submitted. Open it in a compatible email app, review and send. Or email the same details and attachments directly to info@strideforward-support.co.uk.';
  } catch (error) {
    status.textContent = 'We could not prepare the draft. Please email your application, CV and cover letter directly to info@strideforward-support.co.uk.';
  } finally { button.disabled = false; }
});

const availabilityForm = document.querySelector('#availability-form');
if (availabilityForm) {
  const role = document.querySelector('#availability-role');
  const area = document.querySelector('#availability-area');
  const result = document.querySelector('#availability-result');
  const pageRole = location.pathname.endsWith('/mentoring.html') ? 'mentoring' : location.pathname.endsWith('/study-skills.html') ? 'study-skills' : '';
  role.value = pageRole;
  function showAvailability(focus = false) {
    if (!role.value || !area.value) { result.hidden = true; return; }
    const available = ['Bristol','Cardiff','Newport','Bath'].includes(area.value);
    result.replaceChildren();
    const heading = document.createElement('h3');
    heading.textContent = `${role.selectedOptions[0].text} · ${area.value}`;
    result.append(heading);
    const modes = available ? ['Remote support available','In-person support available'] : ['Remote support available'];
    modes.forEach(text => {
      const row = document.createElement('p'); row.className = 'availability-status';
      const tick = document.createElement('span'); tick.textContent = '✓'; tick.setAttribute('aria-hidden','true');
      row.append(tick, document.createTextNode(text)); result.append(row);
    });
    const note = document.createElement('p'); note.textContent = 'Please enquire to confirm a suitable practitioner and session time.'; result.append(note);
    const link = document.createElement('a'); link.className = 'text-link'; link.textContent = 'Enquire about this support';
    link.href = `contact.html?service=${encodeURIComponent(role.value)}&area=${encodeURIComponent(area.value)}`; result.append(link);
    result.hidden = false;
    if (focus) result.focus();
  }
  availabilityForm.addEventListener('submit', event => { event.preventDefault(); showAvailability(true); });
  function clearAvailability() { result.hidden = true; result.replaceChildren(); }
  role.addEventListener('change', clearAvailability);
  area.addEventListener('change', clearAvailability);
}

const dropdownToggles = document.querySelectorAll('.nav-dropdown-toggle');
function closeDropdowns(except) {
  dropdownToggles.forEach(toggle => {
    if (toggle === except) return;
    toggle.setAttribute('aria-expanded','false');
    document.getElementById(toggle.getAttribute('aria-controls')).hidden = true;
  });
}
dropdownToggles.forEach(toggle => toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  closeDropdowns(toggle);
  toggle.setAttribute('aria-expanded',String(open));
  document.getElementById(toggle.getAttribute('aria-controls')).hidden = !open;
}));
document.addEventListener('click', event => { if (!event.target.closest('.nav-dropdown')) closeDropdowns(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const open = [...dropdownToggles].find(toggle => toggle.getAttribute('aria-expanded') === 'true');
    if (open) { closeDropdowns(); open.focus(); }
  }
});

// Close a submenu when keyboard focus moves out of its group.
document.querySelectorAll('.nav-dropdown').forEach(group => {
  group.addEventListener('focusout', event => {
    if (event.relatedTarget && !group.contains(event.relatedTarget)) {
      const toggle = group.querySelector('.nav-dropdown-toggle');
      toggle.setAttribute('aria-expanded','false');
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = true;
    }
  });
});

// Keep the requested support visible without forwarding URL data to a third party.
const enquiryContext = document.querySelector('#enquiry-context');
if (enquiryContext) {
 const params = new URLSearchParams(window.location.search);
 const labels = {'body-doubling':'Private body doubling','mentoring':'Specialist Mentoring (SM-ASC)','study-skills':'Study Skills Tutoring (ASC)','private-mentoring':'Private Specialist Mentoring (SM-ASC)','private-study-skills':'Private Study Skills Tutoring (ASC)','coaching':'One-to-one coaching','interviews':'Interview preparation','confidence':'Confidence & presentations','study-habits':'Study habits','institution':'University / needs assessor enquiry','dsa':'Help applying for DSA','support':'Student Support'};
 const service = labels[params.get('service')];
 const area = params.get('area')?.slice(0,120);
 if (service || area) {
  enquiryContext.textContent = `Your selection: ${[service,area].filter(Boolean).join(' — ')}. Please include this in the form below.`;
  enquiryContext.hidden = false;
 }
}
