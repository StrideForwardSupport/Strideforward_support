# StrideForward Support

A responsive, accessible static website for the planned ASC/ADHD specialist mentoring, study skills, private coaching and short-course services of StrideForward Support Ltd. Particular emphasis on minority and underrepresented university students. This first version is a pre-launch website, with no claims of registration, accreditation or existing service capacity.

Repository: https://github.com/StrideForwardSupport/Strideforward_support.git

## Run locally

Python 3 is the only build requirement; no package installation is needed.

```sh
python3 scripts/build.py
python3 scripts/check.py
python3 -m http.server 4173 --directory dist --bind 127.0.0.1
```

Open http://127.0.0.1:4173. Rebuild and refresh after changes.

## Structure

- `scripts/build.py`: page content, shared header/footer, and static generation.
- `assets/styles.css`: responsive styles, print styles and reduced-motion support.
- `assets/app.js`: keyboard-accessible mobile menu, workshop filters and local support-route guide.
- `site.config.json`: working business metadata; contact details are deliberately unset. Adding an email here alone does not activate a contact form.
- `scripts/check.py`: generated link/asset/heading checks.
- `.github/workflows/pages.yml`: checks pushes/PRs and permits manual publication from `main`.

## GitHub Pages

After the website source is pushed and reviewed on `main`, select **Settings → Pages → Build and deployment → GitHub Actions** in the repository. Run **Check and publish website** manually from the Actions tab on `main`. Checks on ordinary pushes do not deploy. The workflow builds the site and publishes `dist/`. Relative links support a GitHub Pages project URL without a custom domain.

GitHub credentials must be configured in the user's environment before fetching or pushing. No credentials are stored in this project. If the remote already has commits, fetch and reconcile them before pushing; do not force-push this independent initial branch over existing history.

## Pages and working interactions

Home, specialist support, coaching/courses, institutions, about, resources, next-step guide, privacy, accessibility, feedback/complaints and safeguarding. Course filters, FAQ accordions, navigation and the next-step guide work locally. The downloadable preparation checklist is plain text. No personal enquiry data is collected or stored; the route guide processes only its displayed non-identifying choices within the current page.

## Before public launch

Confirm incorporation/name/trademark, DfE registration and approved roles, qualifications, insurance, actual delivery coverage and availability. Supply verified contact information, named leads, full privacy/controller/hosting details and adopted public policies. Confirm private course prices and terms. Review under-18 delivery arrangements. Configure an appropriate secure enquiry channel and test it before exposing a form. Update pre-launch wording and remove `noindex,nofollow` only when appropriate. Do not upload diagnostic information or student records through GitHub.

The current content intentionally avoids invented testimonials, performance statistics, team profiles, accreditations and booking availability. It does not advertise specialist mental health or SpLD provision. Assistive technology training is not offered.

## Design and asset notes

Clear Links' public institutions page was reviewed for inspiration about audience routes and service clarity. This is an original design and copy; no Clear Links branding, photographs, testimonials or claims were reused.

The local stock photograph is from Unsplash, image `photo-1523240795612-9a054b0db644`, downloaded from `https://images.unsplash.com/photo-1523240795612-9a054b0db644`. People pictured are illustrative stock subjects, not claimed staff or clients. Review the asset's licence and attribution needs before replacing or extending use. No external image, font, analytics or tracking request is made by the delivered pages.

## Content maintenance

Change shared copy in the generator and styles/scripts in `assets/`, then rebuild and run checks. The policy pages describe this preview and planned practice; they are not a substitute for completing and adopting the business-specific provider pack. Cookie-free design in this preview does not mean a future analytics/contact integration can be added without revisiting privacy and consent.

## December design revision
Simplified navigation to Student Support (Specialist Mentoring / Study Skills Tutoring), Coaching, About us and Get in touch. Service enquiry links preselect the service. The enquiry form is currently a clearly labelled, browser-only preview: it does not send or save entries. A recipient or approved form endpoint and final privacy details are required before enabling delivery. The 24-hour response promise applies when enquiries open. The owner supplied the statement of 40 years' combined mentoring, learning & development and teaching experience; exact qualification titles remain to be provided.

The current cover uses Pexels photo 3184398 (https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg). It depicts stock subjects, not the StrideForward team or clients. YorLinc was reviewed for clear service organisation; its copy, brand assets and claims were not copied.

## Contact update
Contact email: info@strideforward-support.co.uk. The current form prepares a mailto draft in the visitor's own email app; the visitor must send it. It does not submit online or store entries. Direct web delivery remains unconfigured. Team copy now lists owner-supplied bachelor's degrees in English, Law and History, master's degrees in Law and Education, and assessors on the team. No accreditation, registration or assessor specialism is implied.

## Logo, DSA guide and recruitment revision
The supplied horizontal logo is used unchanged in the header and footer. The cover is a real Pexels photograph by Keira Burton, photo 6147160 (https://www.pexels.com/photo/multiethnic-students-walking-near-entrance-with-books-and-backpacks-6147160/), showing stock subjects, not our staff or clients.

Experience and qualifications are on About us. The homepage links to Student Support without listing the specialist roles. Student Support contains Specialist Mentoring (SM-ASC) and Study Skills Tutoring (ASC). The Applying for DSA page follows GOV.UK's Student Finance England steps and links separately to other UK funding bodies. The first-session offer is a future launch offer, separate from DSA billing and approved hours, with funding approval and provider eligibility made clear. No assessor incentive or guaranteed allocation is claimed. Final launch terms and capacity must be set before activating the offer.

Join our team accepts name, email, optional phone, experience, CV and cover letter. It creates a local .eml draft with MIME attachments, maximum 5 MB per attachment. It does not upload or submit an application. Applicants must open the draft in a compatible email app and send it, or email the details/documents directly. A secure backend, recruitment privacy notice and retention arrangements are required before enabling direct web submissions. Do not send real applicant data through GitHub.

## Navy and orange redesign
The site now follows the supplied logo palette. The homepage uses an actual Pexels photograph, photo 6146960 by Keira Burton, as a full-width background with a navy overlay (https://www.pexels.com/photo/multiethnic-students-studying-together-in-park-6146960/). No image generation was used. Subjects are stock models, not clients or staff.

Student Support is a choice page leading to mentoring.html and study-skills.html. Private 1-1 Support remains separate from DSA-funded provision. About us describes the owner-supplied Cardiff base and Wales/South West England coverage. The DSA page ends with the requested concise first-session offer.

The availability checker uses business-supplied coverage, not a live booking system. Both roles show remote and in-person support for Bristol, Cardiff, Newport and Bath. Named Welsh counties/county boroughs and South West England counties/areas show remote-only support. Results appear only after Check availability is submitted, and changing either selection hides stale results. Role and area carry into the enquiry form. The area list is in scripts/build.py and the in-person city rule is in assets/app.js; update both when coverage changes; do not infer appointment availability from this coverage indicator. Preview/registration gates still apply before funded services begin.

## Slogan and arranging support
The homepage now uses “Small Steps, Bigger Strides” and “Student support that suits you”. Only the location line above the headline was removed; the other homepage location details remain, as requested. Student Support includes an original You/Us arranging-support section inspired by the supplied Amano screenshots, followed by changing-provider guidance. The latter makes funding-body confirmation and provider capacity checks clear. It does not claim automatic transfer or copy Amano's contact details or service times. Entitlement letters are requested through an agreed secure route, not the open enquiry form.

## Service sub-headings
Student Support and Private 1-1 Support now open click-controlled navigation submenus. Each includes Specialist Mentoring (SM-ASC) and Study Skills Tutoring (ASC), plus an overview link. The Student Support overview uses the full labels as headings. The private overview also includes both services alongside the existing coaching topics. Separate private service pages and enquiry selections make the payment route explicit. No funded eligibility is implied for private sessions.

## Session details and launch improvements
Confirmed by the owner: mentoring and study skills sessions last one hour, cost £55 in total including any applicable VAT, and use Google Meet online or a suitable private room at the student's university in person. Both private and proposed DSA hourly rates are £55. At least 24 hours' cancellation notice is required. Private cancellations with less than 24 hours’ notice are charged at the booked session rate: £55 for an individual session, with any package rate agreed beforehand. Mentors/tutors arrange bookings directly with students. DSA cancellation billing follows the student's funder rules, not the private fee policy.

The homepage now routes funded students directly to arranging support. Accessibility improvements include keyboard focus on skip-to-main, current-page semantics, submenu focus-out handling and submenu reset when closing the mobile menu. Static checks passed for unique IDs, form labels, ARIA references and main landmarks on 18 pages; core text/button colour pairs exceed 4.5:1. Browser keyboard checks passed for skip-to-main and submenu exit. This is not an independent WCAG audit or testing by screen-reader users.

Team profiles and original photography remain pending owner-supplied material. A one-off reminder was created for Monday 7 December 2026 at 14:00 Europe/London. Tally Free was approved for two embedded forms. The enquiry form has been drafted in the guest editor; saving and connecting it is waiting for the owner to complete the business account step. It supports free file uploads up to 10 MB and business notifications; provider branding and manual submission deletion remain on the free tier. Business-owned account access, form IDs, recipient verification and privacy details are still required. Current email-draft forms remain active until a real delivery service is verified. Do not publish a success message or remove the fallback before both submissions and recipient delivery have been tested.


### Tally setup — 7 December 2026

Business workspace: StrideForward Support. Enquiry form J16ODr and recruitment form Vp0zMj are saved. Self email notifications are enabled to info@strideforward-support.co.uk on both forms. Both forms are closed pending the controller's full legal name, updated privacy notice and final validation/delivery tests; the website has not been connected. Recruitment has separate CV and cover-letter uploads, PDF/DOC/DOCX, one file each, 5 MB limit. User approved six-month retention for closed enquiries and unsuccessful applications. Free-plan deletion needs a manual process; no automatic deletion has been configured. The company is unregistered and the working name may change. Do not identify an unregistered company as the controller. Required dropdown/upload validation still needs a functional check; HTML required attributes alone do not establish Tally custom validation. No test submissions or emails have been sent.


### Tally opened for owner testing — 7 December 2026

At the user's explicit request, both Tally forms were reopened and verified rendering their live fields. Notification settings remain enabled. They are not embedded or linked into the website yet; `forms.enabled` remains false for website integration. The controller identity and privacy notice are still unfinished. No submissions, email delivery or attachment upload tests have been performed. Six-month retention is a manual policy, not an automated Tally setting.


### Website form connection — 7 December 2026

At the user's request, contact.html embeds enquiry form J16ODr and careers.html embeds recruitment form Vp0zMj. Both include titled iframes, direct-form and email fallbacks. Service/area URL context is shown on our page without automatically forwarding it to Tally. The privacy page now describes actual Tally collection, notification and manual six-month deletion; it explicitly notes the unresolved individual controller identity. Existing preview/noindex/booking-closed status remains. Static checks and JavaScript syntax pass. Browser checks verify embedded fields render; no actual test submissions or notification-delivery confirmation have been performed.


### Design, body doubling and matching — 8 December 2026

Refreshed the home and About pages with split photo/text layouts, stronger navy sections, rounded shapes and clearer routes, inspired by the supplied screenshots without copying their content or assets. Retained supplied logo, real campus photo, slogan and click-open service menus. Private body doubling has its own page and submenu entry; pricing remains by enquiry pending confirmation. Matching form YjQxgv is supplied after the initial enquiry, not linked in public navigation. Only email is required; preferences are optional and reviewed by a person, with no diagnostic scores or fixed learning-style categories. A team member sends the form link manually; no automated after-enquiry messaging has been configured. Website privacy wording includes the new purpose.


### Sentio-inspired quality rebuild — 8 December 2026

Studied the supplied Sentio DSA page visually and rebuilt the visual system around a light framed canvas, locally hosted Manrope, asymmetric real-photo compositions, original line illustrations and pastel information panels. No Sentio photos, illustrations, claims, statistics or testimonials were copied. Main home, Student Support and Applying for DSA layouts were rebuilt; service menus, private body doubling, questionnaire distribution and Tally delivery are preserved. Uses existing real Pexels photographs 6147160 and 6146960 by Keira Burton. Manrope is distributed under the SIL Open Font License; assets/manrope-license.txt contains the licence. No external font requests are made.


### Internal preference summaries

Student-facing pages describe a person-reviewed support-preference summary. Internal labels and calculation rules must stay in the business Tally account and local staff material, not public website files or this repository. Student confirmations and respondent emails must not display internal results. The questionnaire includes an additional optional quiet co-working question (16 questions total). Human review remains required; incomplete or mixed evidence must not force a categorical match.
