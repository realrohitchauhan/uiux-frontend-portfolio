/**
 * ============================================================
 * QUICK CLIENT CUSTOMIZATION CONFIG
 * Change these values in 60 seconds before pitching any gym!
 * ============================================================
 */
const GYM_CONFIG = {
  gymNameHTML: 'IRONPULSE <span>FITNESS</span>',
  gymNamePlain: 'IronPulse Fitness Studio',
  gymShortName: 'IronPulse',
  cityArea: 'Indiranagar, Bengaluru',
  openHoursBadge: 'OPEN DAILY • 5:00 AM – 11:00 PM',
  address: '2nd Floor, 100 Feet Road, Indiranagar, Bengaluru 560038',
  timings: 'Mon–Sat: 5:00 AM – 11:00 PM | Sun: 7:00 AM – 2:00 PM',
  phoneDisplay: '+91 00000 00000',
  whatsappNumber: '910000000000', // Country code + 10-digit number (no + or spaces)
  mapLabel: '100 Feet Road, Near Metro Station',
  mapsUrl: 'https://maps.google.com/?q=Indiranagar+100+Feet+Road+Bengaluru',

  // Optional: Paste a free Web3Forms access key (https://web3forms.com/)
  // Leave empty to run in instant interactive demo mode.
  web3FormsKey: ''
};

/**
 * Populate page text and WhatsApp links from GYM_CONFIG.
 */
function applyGymConfig() {
  const mapText = (selector, value, isHTML = false) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (isHTML) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });
  };

  mapText('[data-config="gymName"]', GYM_CONFIG.gymNameHTML, true);
  mapText('[data-config="gymNamePlain"]', GYM_CONFIG.gymNamePlain);
  mapText('[data-config="gymShortName"]', GYM_CONFIG.gymShortName);
  mapText('[data-config="cityArea"]', GYM_CONFIG.cityArea);
  mapText('[data-config="openHoursBadge"]', GYM_CONFIG.openHoursBadge);
  mapText('[data-config="address"]', GYM_CONFIG.address);
  mapText('[data-config="timings"]', GYM_CONFIG.timings);
  mapText('[data-config="mapLabel"]', GYM_CONFIG.mapLabel);

  document.querySelectorAll('[data-config="phoneLink"]').forEach((el) => {
    el.textContent = GYM_CONFIG.phoneDisplay;
    el.href = `tel:+${GYM_CONFIG.whatsappNumber}`;
  });

  document.querySelectorAll('[data-config="mapsUrl"]').forEach((el) => {
    el.href = GYM_CONFIG.mapsUrl;
  });

  const defaultWaMessage = encodeURIComponent(
    `Hi ${GYM_CONFIG.gymShortName} team! I'd like to claim a 3-day free trial pass.`
  );
  document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
    link.href = `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${defaultWaMessage}`;
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Mobile menu toggle with automatic close on link click.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/**
 * Pre-select membership plan when clicking pricing card buttons.
 */
function initPlanSelectors() {
  const planSelect = document.getElementById('planSelect');
  const contactSection = document.getElementById('contact');
  const nameInput = document.getElementById('fullName');

  document.querySelectorAll('.js-select-plan').forEach((button) => {
    button.addEventListener('click', () => {
      const selectedPlan = button.dataset.plan;
      if (planSelect && selectedPlan) {
        planSelect.value = selectedPlan;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => nameInput?.focus(), 450);
    });
  });
}

/**
 * Handle 3-day free trial form submission (Web3Forms + WhatsApp fallback).
 */
function initTrialForm() {
  const form = document.getElementById('trialForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const goal = document.getElementById('goal').value;
    const plan = document.getElementById('planSelect').value;

    const digitsOnly = phone.replace(/\D/g, '');
    if (name.length < 2) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter your full name.';
      return;
    }
    if (digitsOnly.length < 10) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter a valid 10-digit WhatsApp or phone number.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Reserving Pass...';

    const waText = encodeURIComponent(
      `Hi ${GYM_CONFIG.gymShortName}! My name is ${name} (${phone}). Goal: ${goal}. Interested in: ${plan}.`
    );
    const waHref = `https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${waText}`;

    try {
      if (GYM_CONFIG.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: GYM_CONFIG.web3FormsKey,
            subject: `New Free Trial Lead — ${GYM_CONFIG.gymShortName}`,
            name,
            phone,
            goal,
            plan
          })
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      if (!GYM_CONFIG.web3FormsKey) {
        statusEl.classList.add('success');
        statusEl.textContent = 'Demo only: nothing was sent or booked.';
        form.reset();
        return;
      }

      statusEl.classList.add('success');
      statusEl.innerHTML = `
        <strong>Trial pass reserved for ${escapeHtml(name)}!</strong>
        Our team will reach out shortly, or you can
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline;">
          confirm instantly on WhatsApp
        </a>.
      `;
      form.reset();
    } catch {
      statusEl.classList.add('error');
      statusEl.textContent = 'Could not submit right now. Please tap "WhatsApp Us" to book immediately.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Reserve My Free Pass';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyGymConfig();
  initMobileMenu();
  initPlanSelectors();
  initTrialForm();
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
