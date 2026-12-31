/**
 * ============================================================
 * QUICK DENTAL CLIENT CUSTOMIZATION CONFIG
 * Edit these values in 60 seconds before pitching any clinic!
 * ============================================================
 */
const CLINIC_CONFIG = {
  clinicBrandHTML: 'AuraSmile <span>Studio</span>',
  clinicNamePlain: 'AuraSmile Dental Studio',
  clinicShortName: 'AuraSmile',
  cityArea: 'Bandra West, Mumbai',
  ratingBadge: '4.9★ on Google • 1,400+ Happy Smiles',
  nextSlot: 'Today • 5:30 PM & 7:00 PM',
  doctorName: 'Dr. Meera Nair (MDS)',
  doctorBio: 'Lead Aesthetic Dentist • 10+ Yrs Exp',
  address: 'Suite 204, Pali Hill Road, Bandra West, Mumbai 400050',
  timings: 'Mon–Sat: 10:00 AM – 8:30 PM | Sun: 10:30 AM – 3:00 PM',
  phoneDisplay: '+91 00000 00000',
  whatsappNumber: '910000000000', // Country code + 10-digit number (no + or spaces)
  mapLabel: "Opposite Gold's Gym, Pali Hill",
  mapsUrl: 'https://maps.google.com/?q=Bandra+West+Mumbai',

  // Optional: Paste your free Web3Forms key (https://web3forms.com/)
  // Leave blank to run in instant interactive demo mode.
  web3FormsKey: ''
};

/**
 * Populate clinic details and WhatsApp links from CLINIC_CONFIG.
 */
function applyClinicConfig() {
  const setText = (selector, value, isHTML = false) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (isHTML) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });
  };

  setText('[data-config="clinicBrandHTML"]', CLINIC_CONFIG.clinicBrandHTML, true);
  setText('[data-config="clinicNamePlain"]', CLINIC_CONFIG.clinicNamePlain);
  setText('[data-config="clinicShortName"]', CLINIC_CONFIG.clinicShortName);
  setText('[data-config="cityArea"]', CLINIC_CONFIG.cityArea);
  setText('[data-config="ratingBadge"]', CLINIC_CONFIG.ratingBadge);
  setText('[data-config="nextSlot"]', CLINIC_CONFIG.nextSlot);
  setText('[data-config="doctorName"]', CLINIC_CONFIG.doctorName);
  setText('[data-config="doctorBio"]', CLINIC_CONFIG.doctorBio);
  setText('[data-config="address"]', CLINIC_CONFIG.address);
  setText('[data-config="timings"]', CLINIC_CONFIG.timings);
  setText('[data-config="mapLabel"]', CLINIC_CONFIG.mapLabel);

  document.querySelectorAll('[data-config="phoneLink"]').forEach((el) => {
    el.textContent = CLINIC_CONFIG.phoneDisplay;
    el.href = `tel:+${CLINIC_CONFIG.whatsappNumber}`;
  });

  document.querySelectorAll('[data-config="mapsUrl"]').forEach((el) => {
    el.href = CLINIC_CONFIG.mapsUrl;
  });

  const defaultWaText = encodeURIComponent(
    `Hi ${CLINIC_CONFIG.clinicShortName} team! I'd like to book a dental consultation.`
  );
  document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
    link.href = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${defaultWaText}`;
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Mobile hamburger menu toggle.
 */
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

/**
 * Scroll to booking form and pre-select clicked treatment/package.
 */
function initTreatmentSelectors() {
  const treatmentSelect = document.getElementById('treatmentSelect');
  const contactSection = document.getElementById('contact');
  const nameInput = document.getElementById('patientName');

  document.querySelectorAll('.js-select-treatment').forEach((btn) => {
    btn.addEventListener('click', () => {
      const treatment = btn.dataset.treatment;
      if (treatmentSelect && treatment) {
        treatmentSelect.value = treatment;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => nameInput?.focus(), 450);
    });
  });
}

/**
 * Validate and submit appointment booking form.
 */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const slot = document.getElementById('preferredSlot').value;
    const treatment = document.getElementById('treatmentSelect').value;

    const digits = phone.replace(/\D/g, '');
    if (name.length < 2) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter your name.';
      return;
    }
    if (digits.length < 10) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter a valid 10-digit WhatsApp number.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Booking Slot...';

    const waText = encodeURIComponent(
      `Hi ${CLINIC_CONFIG.clinicShortName}! I'd like to confirm my visit.\nName: ${name}\nPhone: ${phone}\nTreatment: ${treatment}\nPreferred Time: ${slot}`
    );
    const waHref = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${waText}`;

    try {
      if (CLINIC_CONFIG.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: CLINIC_CONFIG.web3FormsKey,
            subject: `New Clinic Appointment — ${CLINIC_CONFIG.clinicShortName}`,
            name,
            phone,
            slot,
            treatment
          })
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      if (!CLINIC_CONFIG.web3FormsKey) {
        statusEl.classList.add('success');
        statusEl.textContent = 'Demo only: nothing was sent or booked.';
        form.reset();
        return;
      }

      statusEl.classList.add('success');
      statusEl.innerHTML = `
        <strong>Slot request received for ${escapeHtml(name)}!</strong>
        Our front desk will text shortly, or you can
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="color: #0e7c55; font-weight: 700; text-decoration: underline;">
          confirm instantly on WhatsApp
        </a>.
      `;
      form.reset();
    } catch {
      statusEl.classList.add('error');
      statusEl.textContent = 'Could not submit right now. Please tap "Book on WhatsApp" below.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirm Appointment Slot';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyClinicConfig();
  initMobileMenu();
  initTreatmentSelectors();
  initBookingForm();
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
