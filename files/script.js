/* =====================================================
   EPILEPSY SAFE SCHOOL PROJECT — JAVASCRIPT
   ===================================================== */

'use strict';

// ---- NAVBAR: scroll + active links + hamburger ----

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

hamburger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link[data-section]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ---- SCROLL REVEAL ----

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ---- SCROLL TO TOP ----

const scrollTopBtn = document.getElementById('scrollTop');
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---- FOOTER YEAR ----

document.getElementById('footerYear').textContent = new Date().getFullYear();

// ---- MYTH vs FACT DATA ----

const mythFacts = [
  {
    myth: 'Epilepsy is contagious — you can catch it from someone having a seizure.',
    fact:  'Epilepsy is a neurological condition. It is not infectious or contagious in any way.'
  },
  {
    myth: 'You should put something in the mouth of a person having a seizure to stop them swallowing their tongue.',
    fact:  'It is physically impossible to swallow your tongue. Placing anything in the mouth is dangerous and can cause serious injury to both the person and the helper.'
  },
  {
    myth: 'Children with epilepsy cannot participate in physical education or sports.',
    fact:  'Most children with epilepsy can fully participate in physical activities. Appropriate supervision and an individual seizure action plan are usually sufficient.'
  },
  {
    myth: 'Epilepsy is a form of mental illness or intellectual disability.',
    fact:  'Epilepsy is a neurological condition caused by abnormal electrical activity in the brain. It is entirely separate from mental illness and does not indicate reduced intelligence.'
  },
  {
    myth: 'A seizure is always dramatic — involving falling and full-body convulsions.',
    fact:  'Seizures have many forms. Some involve brief staring spells, sudden jerks, or momentary confusion. Many seizures are not immediately obvious to an untrained observer.'
  },
  {
    myth: 'Epilepsy is a rare condition that unlikely to affect any child in a typical classroom.',
    fact:  'Epilepsy affects approximately 1 in every 100 children. In a school of 500 pupils, statistically 4 to 5 children may have the condition.'
  },
  {
    myth: 'Children with epilepsy should be held back academically as a precaution.',
    fact:  'With appropriate support, most children with epilepsy achieve the same academic outcomes as their peers. Exclusion from learning is never a medical recommendation.'
  },
  {
    myth: 'Epilepsy is always caused by a spiritual problem or witchcraft.',
    fact:  'Epilepsy has documented neurological causes including genetic factors, birth injury, brain infection, and head trauma. It responds to medical treatment.'
  }
];

const mythFactGrid = document.getElementById('mythFactGrid');
mythFacts.forEach(item => {
  const card = document.createElement('article');
  card.className = 'myth-fact-card';
  card.setAttribute('data-reveal', '');
  card.innerHTML = `
    <div class="mf-myth" role="region" aria-label="Myth">
      <span class="mf-label" aria-hidden="true">Myth</span>
      <p class="mf-text">${item.myth}</p>
    </div>
    <div class="mf-fact" role="region" aria-label="Fact">
      <span class="mf-label" aria-hidden="true">Fact</span>
      <p class="mf-text">${item.fact}</p>
    </div>
  `;
  mythFactGrid.appendChild(card);
});

// Observe newly added elements
mythFactGrid.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// ---- RESOURCES DATA ----

const resources = [
  {
    category: 'poster',
    icon: 'fa-image',
    iconBg: '#F3E8FF',
    iconColor: '#6D28D9',
    title: 'Seizure First Aid Poster',
    desc: 'A5 and A4 colour poster illustrating the five-step seizure response protocol. Designed for classroom and corridor display.',
  },
  {
    category: 'poster',
    icon: 'fa-image',
    iconBg: '#F3E8FF',
    iconColor: '#6D28D9',
    title: 'Epilepsy Awareness Poster',
    desc: 'Community-facing awareness poster covering what epilepsy is, common myths, and how to respond. Available in English and Hausa.',
  },
  {
    category: 'form',
    icon: 'fa-file-lines',
    iconBg: '#EFF6FF',
    iconColor: '#2563EB',
    title: 'Individual Seizure Action Plan',
    desc: 'A personalised one-page form for children with epilepsy, completed in collaboration with parents and the child\'s neurologist.',
  },
  {
    category: 'form',
    icon: 'fa-file-lines',
    iconBg: '#EFF6FF',
    iconColor: '#2563EB',
    title: 'School Incident Report Form',
    desc: 'Standardised documentation template for recording seizure events at school, designed to support clinical handover.',
  },
  {
    category: 'checklist',
    icon: 'fa-list-check',
    iconBg: '#F0FDF4',
    iconColor: '#16A34A',
    title: 'School Preparedness Checklist',
    desc: 'A 20-point self-assessment tool for school administrators to evaluate current epilepsy safety readiness.',
  },
  {
    category: 'checklist',
    icon: 'fa-list-check',
    iconBg: '#F0FDF4',
    iconColor: '#16A34A',
    title: 'Classroom Inclusion Checklist',
    desc: 'Practical guidance for teachers on creating an inclusive and supportive classroom environment for pupils with epilepsy.',
  },
  {
    category: 'leaflet',
    icon: 'fa-bookmark',
    iconBg: '#FFF7ED',
    iconColor: '#EA580C',
    title: 'Parent Information Leaflet',
    desc: 'A clear, jargon-free guide for parents and guardians covering what to tell the school, what to expect, and how to support their child.',
  },
  {
    category: 'leaflet',
    icon: 'fa-bookmark',
    iconBg: '#FFF7ED',
    iconColor: '#EA580C',
    title: 'Teacher Quick Reference Card',
    desc: 'Pocket-sized laminated card summarising seizure first aid steps, when to call for help, and what to document.',
  },
  {
    category: 'questionnaire',
    icon: 'fa-clipboard-question',
    iconBg: '#FDF4FF',
    iconColor: '#9333EA',
    title: 'Pre-Training Knowledge Assessment',
    desc: 'Validated questionnaire measuring teachers\' baseline knowledge of epilepsy and seizure management prior to training.',
  },
  {
    category: 'questionnaire',
    icon: 'fa-clipboard-question',
    iconBg: '#FDF4FF',
    iconColor: '#9333EA',
    title: 'Post-Training Evaluation Form',
    desc: 'Follow-up assessment measuring knowledge change and training satisfaction after the two-day staff programme.',
  },
  {
    category: 'questionnaire',
    icon: 'fa-clipboard-question',
    iconBg: '#FDF4FF',
    iconColor: '#9333EA',
    title: 'Student Attitude Survey',
    desc: 'Age-appropriate survey assessing student attitudes toward peers with epilepsy before and after the children\'s awareness session.',
  },
  {
    category: 'leaflet',
    icon: 'fa-bookmark',
    iconBg: '#FFF7ED',
    iconColor: '#EA580C',
    title: 'Community Awareness Leaflet',
    desc: 'Outward-facing leaflet for distribution at community events, churches, and mosques addressing epilepsy stigma in plain language.',
  },
];

//const resourceGrid  = document.getElementById('resourceGrid');
//const filterButtons = document.querySelectorAll('.filter-btn');    
// I ACTUALLY COMMENTED THIS OUT THIS BECAUSE THE DOWNLOADABLE FILE ARE NOT YET AVAILABLE SO WHEN THEY BECOME READILY AVAILABLE WE UPDATE THE SITE 

function renderResources(filter) {
  resourceGrid.innerHTML = '';
  const filtered = filter === 'all' ? resources : resources.filter(r => r.category === filter);
  filtered.forEach((r, i) => {
    const card = document.createElement('article');
    card.className = 'resource-card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('data-reveal', '');
    if (i > 0) card.setAttribute('data-reveal-delay', Math.min(i * 60, 320));
    card.innerHTML = `
      <div class="resource-file-icon" style="background:${r.iconBg}; color:${r.iconColor}">
        <i class="fa-solid ${r.icon}" aria-hidden="true"></i>
      </div>
      <span class="rc-cat">${r.category}</span>
      <h4>${r.title}</h4>
      <p>${r.desc}</p>
      <a href="" class="resource-dl-btn" //----aria-label="Download ${r.title}" download>
        <i class="fa-solid fa-download" aria-hidden="true"></i> Download
      </a>
    `;
    resourceGrid.appendChild(card);
  });
  resourceGrid.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderResources(btn.dataset.filter);
  });
});

renderResources('all');

// ---- CONTACT FORM ----

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzRnhjapMW6zPYH9tcKy8_gkhdRiL2BkHL27iV-G3EAq5gyAzRoUBeCtZ_C_lghdqhhhw/exec';

const contactForm     = document.getElementById('contactForm');
const submitBtn       = document.getElementById('submitBtn');
const formSuccess     = document.getElementById('formSuccess');
const formErrorToast  = document.getElementById('formErrorToast');

const fields = {
  name:    { el: document.getElementById('name'),    err: document.getElementById('nameError') },
  email:   { el: document.getElementById('email'),   err: document.getElementById('emailError') },
  subject: { el: document.getElementById('subject'), err: document.getElementById('subjectError') },
  message: { el: document.getElementById('message'), err: document.getElementById('messageError') },
};

function validateField(key) {
  const { el, err } = fields[key];
  const val = el.value.trim();
  let msg = '';
  if (!val) {
    msg = 'This field is required.';
  } else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    msg = 'Please enter a valid email address.';
  } else if (key === 'name' && val.length < 2) {
    msg = 'Please enter your full name.';
  } else if (key === 'message' && val.length < 20) {
    msg = 'Your message must be at least 20 characters.';
  }
  err.textContent = msg;
  el.classList.toggle('error', !!msg);
  return !msg;
}

Object.keys(fields).forEach(key => {
  fields[key].el.addEventListener('blur', () => validateField(key));
  fields[key].el.addEventListener('input', () => {
    if (fields[key].el.classList.contains('error')) validateField(key);
  });
});

function setLoading(loading) {
  const btnText    = submitBtn.querySelector('.btn-text');
  const btnLoading = submitBtn.querySelector('.btn-loading');
  submitBtn.disabled = loading;
  btnText.hidden    = loading;
  btnLoading.hidden = !loading;
}

contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  formErrorToast.hidden = true;

  const valid = Object.keys(fields).map(validateField).every(Boolean);
  if (!valid) {
    const firstErr = Object.values(fields).find(f => f.el.classList.contains('error'));
    if (firstErr) firstErr.el.focus();
    return;
  }

  setLoading(true);

  const payload = {
    name:    fields.name.el.value.trim(),
    email:   fields.email.el.value.trim(),
    subject: fields.subject.el.value.trim(),
    message: fields.message.el.value.trim(),
  };

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body:   JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    contactForm.hidden    = true;
    formSuccess.hidden    = false;
  } catch (err) {
    console.error('Form submit error:', err);
    formErrorToast.hidden = false;
    formErrorToast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } finally {
    setLoading(false);
  }
});
