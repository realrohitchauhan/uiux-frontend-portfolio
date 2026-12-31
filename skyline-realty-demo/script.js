const REALTY_CONFIG = {
  projectBrandHTML: 'SKYLINE <span>RESIDENCES</span>',
  projectNamePlain: 'Skyline Residences',
  cityArea: 'Worli Sea Face, Mumbai',
  reraBadge: 'MAHARERA REG: P51900048210 • NEW TOWER LAUNCH',
  address: 'Plot 18, Worli Sea Face Road, Mumbai 400018',
  timings: 'Open All Days: 10:00 AM – 7:30 PM',
  phoneDisplay: '+91 00000 00000',
  whatsappNumber: '910000000000',
  mapLabel: '5 mins from Worli Sea Link',
  mapsUrl: 'https://maps.google.com/?q=Worli+Sea+Face+Mumbai',
  web3FormsKey: ''
};

function applyRealtyConfig() {
  const setText = (sel, val, html = false) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (html) el.innerHTML = val;
      else el.textContent = val;
    });
  };

  setText('[data-config="projectBrandHTML"]', REALTY_CONFIG.projectBrandHTML, true);
  setText('[data-config="projectNamePlain"]', REALTY_CONFIG.projectNamePlain);
  setText('[data-config="cityArea"]', REALTY_CONFIG.cityArea);
  setText('[data-config="reraBadge"]', REALTY_CONFIG.reraBadge);
  setText('[data-config="address"]', REALTY_CONFIG.address);
  setText('[data-config="timings"]', REALTY_CONFIG.timings);
  setText('[data-config="mapLabel"]', REALTY_CONFIG.mapLabel);

  document.querySelectorAll('[data-config="phoneLink"]').forEach((el) => {
    el.textContent = REALTY_CONFIG.phoneDisplay;
    el.href = `tel:+${REALTY_CONFIG.whatsappNumber}`;
  });
  document.querySelectorAll('[data-config="mapsUrl"]').forEach((el) => {
    el.href = REALTY_CONFIG.mapsUrl;
  });

  const waMsg = encodeURIComponent(
    `Hi ${REALTY_CONFIG.projectNamePlain} team! Please share the brochure and floor plans.`
  );
  document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
    link.href = `https://wa.me/${REALTY_CONFIG.whatsappNumber}?text=${waMsg}`;
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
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

function initUnitFilters() {
  const tabs = document.querySelectorAll('.unit-tab');
  const cards = document.querySelectorAll('.unit-card');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const type = tab.dataset.type;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      cards.forEach((card) => {
        const show = type === 'all' || card.dataset.type === type;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

function initUnitSelectors() {
  const unitSelect = document.getElementById('unitSelect');
  const contact = document.getElementById('contact');
  const nameInput = document.getElementById('buyerName');

  document.querySelectorAll('.js-request-unit').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (unitSelect && btn.dataset.unit) unitSelect.value = btn.dataset.unit;
      contact?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => nameInput?.focus(), 450);
    });
  });
}

function initVisitForm() {
  const form = document.getElementById('visitForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = document.getElementById('buyerName').value.trim();
    const phone = document.getElementById('buyerPhone').value.trim();
    const day = document.getElementById('visitDay').value;
    const unit = document.getElementById('unitSelect').value;

    const digits = phone.replace(/\D/g, '');
    if (name.length < 2 || digits.length < 10) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter your full name and valid 10-digit mobile number.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Request...';

    const waText = encodeURIComponent(
      `Hi ${REALTY_CONFIG.projectNamePlain}! Brochure & Visit Request:\nName: ${name}\nPhone: ${phone}\nConfiguration: ${unit}\nPreferred Visit: ${day}`
    );
    const waHref = `https://wa.me/${REALTY_CONFIG.whatsappNumber}?text=${waText}`;

    try {
      if (REALTY_CONFIG.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: REALTY_CONFIG.web3FormsKey,
            subject: `Site Visit Inquiry — ${unit}`,
            name,
            phone,
            day,
            unit
          })
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      if (!REALTY_CONFIG.web3FormsKey) {
        statusEl.classList.add('success');
        statusEl.textContent = 'Demo only: nothing was sent or booked.';
        form.reset();
        return;
      }

      statusEl.classList.add('success');
      statusEl.innerHTML = `
        <strong>Request logged for ${escapeHtml(name)}!</strong>
        Our relationship advisor will share the brochure shortly, or
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="color: #8f631e; font-weight: 700; text-decoration: underline;">
          receive it instantly on WhatsApp
        </a>.
      `;
      form.reset();
    } catch {
      statusEl.classList.add('error');
      statusEl.textContent = 'Unable to submit right now. Please tap WhatsApp below.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Request Brochure & Book Visit';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyRealtyConfig();
  initMobileMenu();
  initUnitFilters();
  initUnitSelectors();
  initVisitForm();
});

// Demo guard: sample phone and WhatsApp links never open a real number.
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href*="wa.me/"], a[href^="tel:"]');
  if (!link) return;
  e.preventDefault();
  alert('Demo only: this is a sample template. No call or WhatsApp message is made.');
}, true);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
