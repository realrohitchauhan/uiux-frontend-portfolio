/**
 * ============================================================
 * MASTER PORTFOLIO CONFIGURATION (EDIT IN 60 SECONDS)
 * Replace placeholders with your own Name, Email & WhatsApp!
 * ============================================================
 */
const AGENCY_CONFIG = {
  agencyNameHTML: 'Rohit<span>.studio</span>',
  agencyPlain: 'Rohit Chauhan',
  ownerName: 'Rohit Chauhan',
  location: 'India • Remote',
  portfolioDomain: 'realrohitchauhan.github.io/uiux-frontend-portfolio',
  githubUrl: 'https://github.com/realrohitchauhan',
  availability: 'OPEN FOR FREELANCE PROJECTS & UI/UX + FRONTEND ROLES',
  // Leave blank to hide email/WhatsApp or add your public business contact below:
  email: '',
  phoneDisplay: '',
  whatsappNumber: '', // e.g. '9198XXXXXXXX'
  web3FormsKey: 'c144c1e3-e224-4a63-8eef-6c3d196f80e1',
  clarityProjectId: '' // Optional: paste free Microsoft Clarity ID for heatmaps & visitor counts
};

/**
 * ============================================================
 * ALL 13 PORTFOLIO PROJECTS
 * Update `liveUrl` once you deploy each project on Cloudflare Pages!
 * (Relative paths `../folder/index.html` work automatically locally.)
 * ============================================================
 */
const PORTFOLIO_PROJECTS = [
  {
    title: 'PDF-UA X-Ray — PDF Accessibility Checker',
    category: 'tools',
    badge: 'BROWSER APP',
    audience: 'For Recruiters & Product Teams',
    bannerStyle: 'linear-gradient(135deg, #0F172A, #0F766E); color: #ECFDF5;',
    pitch: 'Checks PDF accessibility (PDF/UA-1) in the browser, with a tag tree, page overlays and quick fixes. Files are not uploaded.',
    tags: ['Accessibility','TypeScript','Web Worker'],
    liveUrl: 'https://pdf-ua-xray.pages.dev/',
    caseStudyUrl: './case-studies/pdf-ua-xray.html',
    linkLabel: 'Open Live App'
  },
  {
    title: 'OpenEN16931 — E-Invoice Validator',
    category: 'tools',
    badge: 'BROWSER APP',
    audience: 'For Recruiters & Product Teams',
    bannerStyle: 'linear-gradient(135deg, #0F172A, #0F766E); color: #ECFDF5;',
    pitch: 'Validates and previews EU e-invoices (UBL and CII XML) in the browser. Beta pre-check of EN 16931 rules.',
    tags: ['XML Parser','React','Tests'],
    liveUrl: 'https://openen16931-studio.pages.dev/',
    caseStudyUrl: './case-studies/openen16931.html',
    linkLabel: 'Open Live App'
  },
  {
    title: 'ODD PAGE — Private PDF Toolkit',
    category: 'tools',
    badge: 'BROWSER APP',
    audience: 'For Recruiters & Product Teams',
    bannerStyle: 'linear-gradient(135deg, #0F172A, #0F766E); color: #ECFDF5;',
    pitch: 'Merge, compress to a target KB and redact PDFs without uploading them.',
    tags: ['PDF','Offline','Vanilla JS'],
    liveUrl: 'https://realrohitchauhan.github.io/odd-page/',
    caseStudyUrl: './case-studies/odd-page.html',
    linkLabel: 'Open Live App'
  },
  {
    title: 'OpenBatteryPass — EU Battery Passport Builder',
    category: 'tools',
    badge: 'BROWSER APP',
    audience: 'For Recruiters & Product Teams',
    bannerStyle: 'linear-gradient(135deg, #0F172A, #0F766E); color: #ECFDF5;',
    pitch: 'Turns battery data or CSV files into validated static passport pages and QR labels.',
    tags: ['Validator','CSV Import','i18n'],
    liveUrl: 'https://openbatterypass-studio.pages.dev',
    caseStudyUrl: './case-studies/openbatterypass.html',
    linkLabel: 'Open Live App'
  },
  {
    title: 'Fauran — Browser-First Emergency Delivery',
    category: 'ux',
    badge: 'UX CASE STUDY • MOBILE WEB',
    audience: 'For Recruiters & Product Teams',
    bannerStyle: 'linear-gradient(135deg, #0F1F38, #15805A); color: #ECFDF5;',
    pitch:
      'Urgent delivery with zero app install and zero upfront signup. Includes WhatsApp-first verification, Receiver Pays UPI flow, 4-digit handover PIN, and 5 failure-state simulators.',
    tags: ['5 Core Screens', '5 Edge Cases', 'No-App UX'],
    liveUrl: './fauran-emergency-delivery/index.html',
    caseStudyUrl: './fauran-emergency-delivery/case-study.html'
  },
  {
    title: 'ODD NINE — Precision Fit Sneakers & Lace Lab',
    category: 'ux',
    badge: 'CAPSTONE E-COMMERCE',
    audience: 'For D2C Brands & Recruiters',
    bannerStyle: 'linear-gradient(135deg, #141416, #FF4D00); color: #FFFFFF;',
    pitch:
      'Streetwear sneaker storefront solving size returns with an A4 Smart Size Finder, live SVG shoelace color/pattern customizer, angle views, and slide-out cart drawer.',
    tags: ['Lace Customizer', 'A4 Size Finder', 'Cart Drawer'],
    liveUrl: './odd-nine-footwear/index.html'
  },
  {
    title: 'StrataIQ — AI Revenue & Retention SaaS',
    category: 'saas',
    badge: 'HEAVY SAAS + DASHBOARD',
    audience: 'For Tech Startups & B2B Founders',
    bannerStyle: 'linear-gradient(135deg, #0A0E1A, #2563EB); color: #DBEAFE;',
    pitch:
      'Two-part enterprise SaaS suite: marketing site with live ARR ROI simulator & SDK switcher, paired with an interactive multi-view dashboard (`app.html`), CSV export & Ctrl+K.',
    tags: ['Live Sandbox App', 'ROI Calculator', 'CSV Export'],
    liveUrl: './strataiq-heavy-saas/index.html'
  },
  {
    title: 'PulseFlow — Client Ops Portal SaaS',
    category: 'saas',
    badge: 'B2B SAAS LANDING PAGE',
    audience: 'For SaaS & Product Agencies',
    bannerStyle: 'linear-gradient(135deg, #0F1016, #7C3AED); color: #EDE9FE;',
    pitch:
      'Linear-inspired product landing page featuring an interactive live workspace tab preview (`Overview`, `Deliverables`, `Invoices`) and Monthly/Annual (Save 20%) toggle.',
    tags: ['Interactive UI Tabs', 'Billing Toggle', 'Dark SaaS'],
    liveUrl: './pulseflow-saas-demo/index.html'
  },
  {
    title: 'IronPulse — Gym & Fitness Studio',
    category: 'local',
    badge: 'LOCAL BUSINESS • HIGH CONVERTING',
    audience: 'For Local Gyms',
    bannerStyle: 'linear-gradient(135deg, #0B0D10, #3F4D12); color: #C8F135;',
    pitch:
      'Bold athletic gym website built to convert local visitors into 3-day free trial leads with ₹ membership tiers, transformation proof, and instant pre-filled WhatsApp booking.',
    tags: ['₹ Plans', 'Trial Lead Form', 'WhatsApp CTA'],
    liveUrl: './ironpulse-gym-demo/index.html'
  },
  {
    title: 'AuraSmile — Gen-Z Dental Studio',
    category: 'local',
    badge: 'GEN-Z HEALTHCARE • BENTO UI',
    audience: 'For Dental Clinics',
    bannerStyle: 'linear-gradient(135deg, #0D2520, #19C783); color: #FFFFFF;',
    pitch:
      'Calm mint-and-ivory clinic experience replacing boring hospital templates with a Bento treatment grid, transparent ₹ packages, and 30-second slot booking.',
    tags: ['Bento Treatments', 'Slot Booking', 'Gen-Z Wellness'],
    liveUrl: './aurasmile-dental-demo/index.html'
  },
  {
    title: 'Roast & Crumb — Specialty Cafe & Bakery',
    category: 'local',
    badge: 'HOSPITALITY • EDITORIAL',
    audience: 'For Cafes & Bakeries',
    bannerStyle: 'linear-gradient(135deg, #241711, #C86D3B); color: #FBF7F2;',
    pitch:
      'Warm espresso editorial cafe showcase featuring an interactive filterable menu (`Coffee`, `Bakes`, `Plates`), remote-work perks, catering boxes, and table reservations.',
    tags: ['Menu Filter', 'Table Booking', 'Warm Serif'],
    liveUrl: './roast-crumb-cafe-demo/index.html'
  },
  {
    title: 'Skyline Residences — Luxury Real Estate',
    category: 'local',
    badge: 'REAL ESTATE • RERA LAUNCH',
    audience: 'For Builders & Brokers',
    bannerStyle: 'linear-gradient(135deg, #0F172A, #9E7736); color: #FAF8F5;',
    pitch:
      'High-trust residential tower showcase with RERA badge, interactive 2/3/4 BHK unit filters, lifestyle amenities, and brochure + site-visit lead capture.',
    tags: ['Unit Filters', 'Brochure Leads', 'Luxury UI'],
    liveUrl: './skyline-realty-demo/index.html'
  },
  {
    title: 'HTML Email Templates (4-Pack)',
    category: 'ux',
    badge: 'HTML EMAILS • TABLE LAYOUT',
    audience: 'For D2C Brands & Agencies',
    bannerStyle: 'linear-gradient(135deg, #111520, #4F46E5); color: #FFFFFF;',
    pitch:
      '4 table-based, inline-CSS email templates (ODD NINE Launch, Fauran Receipt, Roast & Crumb Offer, PulseFlow Onboarding) inside an interactive Desktop/Mobile inbox previewer.',
    tags: ['Table HTML', 'Inline CSS', 'Desktop/Mobile Preview'],
    liveUrl: './html-email-templates/index.html'
  }
];

function applyAgencyConfig() {
  document.querySelectorAll('[data-config="agencyNameHTML"]').forEach((el) => {
    el.innerHTML = AGENCY_CONFIG.agencyNameHTML;
  });
  document.querySelectorAll('[data-config="agencyPlain"]').forEach((el) => {
    el.textContent = AGENCY_CONFIG.agencyPlain;
  });
  document.querySelectorAll('[data-config="ownerName"]').forEach((el) => {
    el.textContent = AGENCY_CONFIG.ownerName;
  });
  document.querySelectorAll('[data-config="location"]').forEach((el) => {
    el.textContent = AGENCY_CONFIG.location;
  });
  document.querySelectorAll('[data-config="portfolioDomain"]').forEach((el) => {
    el.textContent = AGENCY_CONFIG.portfolioDomain;
  });
  document.querySelectorAll('[data-config="availability"]').forEach((el) => {
    el.textContent = AGENCY_CONFIG.availability;
  });
  const emailRow = document.getElementById('emailRow');
  if (AGENCY_CONFIG.email) {
    document.querySelectorAll('[data-config="emailLink"]').forEach((el) => {
      el.textContent = AGENCY_CONFIG.email;
      el.href = `mailto:${AGENCY_CONFIG.email}`;
    });
  } else if (emailRow) {
    emailRow.style.display = 'none';
  }

  document.querySelectorAll('[data-config="githubLink"]').forEach((el) => {
    el.href = AGENCY_CONFIG.githubUrl;
    el.textContent = AGENCY_CONFIG.githubUrl.replace('https://', '');
  });

  const waRow = document.getElementById('whatsappRow');
  const waFloat = document.querySelector('.whatsapp-float');
  if (AGENCY_CONFIG.whatsappNumber) {
    document.querySelectorAll('[data-config="phoneDisplay"]').forEach((el) => {
      el.textContent = AGENCY_CONFIG.phoneDisplay || `+${AGENCY_CONFIG.whatsappNumber}`;
    });
    if (waRow) waRow.style.display = 'block';
    const waDefault = encodeURIComponent(
      `Hi ${AGENCY_CONFIG.ownerName}! I saw your portfolio and would like to discuss a project / role.`
    );
    document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
      link.href = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${waDefault}`;
    });
  } else {
    if (waRow) waRow.style.display = 'none';
    if (waFloat) waFloat.style.display = 'none';
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function renderCardHtml(proj) {
  return `
      <article class="work-card">
        <div class="work-banner" style="background: ${proj.bannerStyle}">
          <span>${proj.badge}</span>
          <span>${proj.linkLabel === 'View Code' ? 'SOURCE' : 'LIVE BUILD'}</span>
        </div>
        <div class="work-body">
          <div>
            <h3>${proj.title}</h3>
            <p>${proj.pitch}</p>
          </div>
          <div class="work-tags">
            ${proj.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="work-foot">
            <span class="work-audience">${proj.audience}</span>
            <div class="work-foot-links">
              ${
                proj.caseStudyUrl
                  ? `<a href="${proj.caseStudyUrl}" class="work-link work-link-primary">Case Study</a>`
                  : ''
              }
              <a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="work-link ${proj.caseStudyUrl ? 'work-link-alt' : ''}">
                ${proj.linkLabel || 'Open Live Demo'} ↗
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
}

function isFeaturedCoreProject(proj) {
  return (
    proj.category === 'tools' ||
    proj.title.startsWith('Fauran')
  );
}

function renderPortfolioProjects(templateFilter = 'all') {
  const featuredGrid = document.getElementById('workGrid');
  const templatesGrid = document.getElementById('templatesGrid');

  if (featuredGrid) {
    const featuredList = PORTFOLIO_PROJECTS.filter(isFeaturedCoreProject);
    featuredGrid.innerHTML = featuredList.map(renderCardHtml).join('');
  }

  if (templatesGrid) {
    const templatesAll = PORTFOLIO_PROJECTS.filter((p) => !isFeaturedCoreProject(p));
    const list =
      templateFilter === 'all'
        ? templatesAll
        : templatesAll.filter((p) => p.category === templateFilter);
    templatesGrid.innerHTML = list.map(renderCardHtml).join('');
  }
}

function initWorkFilters() {
  const tabs = document.querySelectorAll('.work-tab');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderPortfolioProjects(tab.dataset.filter);
    });
  });
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initCurrencyToggle() {
  const buttons = document.querySelectorAll('.curr-btn');
  const prices = document.querySelectorAll('.price-val');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currency = btn.dataset.currency;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      prices.forEach((priceEl) => {
        priceEl.textContent = currency === 'usd' ? priceEl.dataset.usd : priceEl.dataset.inr;
      });
    });
  });
}

function initPackagePickers() {
  const pkgSelect = document.getElementById('pkgSelect');
  const contact = document.getElementById('contact');
  const nameInput = document.getElementById('clientName');

  document.querySelectorAll('.js-pick-pkg').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (pkgSelect && btn.dataset.pkg) pkgSelect.value = btn.dataset.pkg;
      contact?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => nameInput?.focus(), 450);
    });
  });
}

function initAgencyForm() {
  const form = document.getElementById('agencyForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = document.getElementById('clientName').value.trim();
    const contact = document.getElementById('clientContact').value.trim();
    const pkg = document.getElementById('pkgSelect').value;
    const notes = document.getElementById('projectNotes').value.trim();

    if (name.length < 2 || contact.length < 5) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter your name and valid email or WhatsApp number.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const waText = encodeURIComponent(
      `Hi ${AGENCY_CONFIG.ownerName}! Inquiry from ${name} (${contact}). Topic: ${pkg}. Brief: ${notes || 'N/A'}`
    );
    const waHref = `https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${waText}`;

    try {
      if (AGENCY_CONFIG.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: AGENCY_CONFIG.web3FormsKey,
            from_name: 'Rohit Portfolio',
            subject: `New Portfolio Inquiry — ${pkg}`,
            name,
            contact,
            package: pkg,
            message: notes || `Inquiry for ${pkg} (${contact})`
          })
        });
        const result = await res.json();
        if (!res.ok || !result.success) throw new Error('Submission failed');
      }

      statusEl.classList.add('success');
      if (AGENCY_CONFIG.whatsappNumber) {
        statusEl.innerHTML = `
          <strong>Inquiry received, ${name}!</strong>
          Need a faster response?
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="color: var(--cyan); text-decoration: underline;">
            Message on WhatsApp
          </a>.
        `;
      } else {
        statusEl.innerHTML = `
          <strong>Inquiry received, ${name}!</strong>
          You can also connect directly via
          <a href="${AGENCY_CONFIG.githubUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--cyan); text-decoration: underline;">
            GitHub (${AGENCY_CONFIG.githubUrl.replace('https://', '')})
          </a>.
        `;
      }
      form.reset();
    } catch {
      statusEl.classList.add('error');
      statusEl.textContent = AGENCY_CONFIG.whatsappNumber
        ? 'Unable to send right now. Please message directly on WhatsApp.'
        : 'Unable to send right now. Please connect via GitHub instead.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Project Inquiry';
    }
  });
}

function initAnalytics() {
  const id = AGENCY_CONFIG.clarityProjectId;
  if (!id) return;
  ((c, l, a, r, i, t, y) => {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    t = l.createElement(r);
    t.async = 1;
    t.src = `https://www.clarity.ms/tag/${i}`;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', id);
}

document.addEventListener('DOMContentLoaded', () => {
  applyAgencyConfig();
  renderPortfolioProjects('all');
  initWorkFilters();
  initMobileMenu();
  initCurrencyToggle();
  initPackagePickers();
  initAgencyForm();
  initAnalytics();
});
