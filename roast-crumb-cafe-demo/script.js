/**
 * ============================================================
 * QUICK CAFE CLIENT CUSTOMIZATION CONFIG
 * Edit these values in 60 seconds before pitching any cafe!
 * ============================================================
 */
const CAFE_CONFIG = {
  cafeBrandHTML: 'Roast <span>&amp;</span> Crumb',
  cafeNamePlain: 'Roast & Crumb Cafe',
  cafeShortName: 'Roast & Crumb',
  cityArea: 'Koregaon Park, Pune',
  hoursBadge: 'OPEN DAILY • 8:00 AM – 11:00 PM',
  address: 'Lane 7, Koregaon Park, Pune 411001',
  timings: 'Open Daily: 8:00 AM – 11:00 PM',
  phoneDisplay: '+91 00000 00000',
  whatsappNumber: '910000000000', // Country code + 10-digit number (no + or spaces)
  mapLabel: 'Opposite Oakwood Park, Lane 7',
  mapsUrl: 'https://maps.google.com/?q=Koregaon+Park+Pune',

  // Optional: Paste a free Web3Forms key (https://web3forms.com/)
  // Leave blank to run in interactive demo mode.
  web3FormsKey: ''
};

/**
 * Populate cafe info and WhatsApp links from CAFE_CONFIG.
 */
function applyCafeConfig() {
  const setText = (selector, value, isHTML = false) => {
    document.querySelectorAll(selector).forEach((el) => {
      if (isHTML) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });
  };

  setText('[data-config="cafeBrandHTML"]', CAFE_CONFIG.cafeBrandHTML, true);
  setText('[data-config="cafeNamePlain"]', CAFE_CONFIG.cafeNamePlain);
  setText('[data-config="cafeShortName"]', CAFE_CONFIG.cafeShortName);
  setText('[data-config="cityArea"]', CAFE_CONFIG.cityArea);
  setText('[data-config="hoursBadge"]', CAFE_CONFIG.hoursBadge);
  setText('[data-config="address"]', CAFE_CONFIG.address);
  setText('[data-config="timings"]', CAFE_CONFIG.timings);
  setText('[data-config="mapLabel"]', CAFE_CONFIG.mapLabel);

  document.querySelectorAll('[data-config="phoneLink"]').forEach((el) => {
    el.textContent = CAFE_CONFIG.phoneDisplay;
    el.href = `tel:+${CAFE_CONFIG.whatsappNumber}`;
  });

  document.querySelectorAll('[data-config="mapsUrl"]').forEach((el) => {
    el.href = CAFE_CONFIG.mapsUrl;
  });

  const defaultWaText = encodeURIComponent(
    `Hi ${CAFE_CONFIG.cafeShortName}! I'd like to reserve a table / place a pastry box inquiry.`
  );
  document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
    link.href = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${defaultWaText}`;
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Mobile navigation drawer toggle.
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
 * Interactive category filtering for the cafe menu.
 */
function initMenuFilters() {
  const tabs = document.querySelectorAll('.tab-btn');
  const items = document.querySelectorAll('.menu-item');
  if (!tabs.length || !items.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      tabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      items.forEach((item) => {
        const matches = category === 'all' || item.dataset.category === category;
        item.classList.toggle('hidden', !matches);
      });
    });
  });
}

/**
 * Validate and submit table reservation form.
 */
function initReserveForm() {
  const form = document.getElementById('reserveForm');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = document.getElementById('guestName').value.trim();
    const phone = document.getElementById('guestPhone').value.trim();
    const guests = document.getElementById('partySize').value;
    const time = document.getElementById('visitTime').value;
    const seating = document.getElementById('seatingPref').value;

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
    submitBtn.textContent = 'Holding Table...';

    const waText = encodeURIComponent(
      `Hi ${CAFE_CONFIG.cafeShortName}! Table reservation request:\nName: ${name}\nPhone: ${phone}\nGuests: ${guests}\nTime: ${time}\nSeating: ${seating}`
    );
    const waHref = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${waText}`;

    try {
      if (CAFE_CONFIG.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: CAFE_CONFIG.web3FormsKey,
            subject: `New Table Reservation — ${CAFE_CONFIG.cafeShortName}`,
            name,
            phone,
            guests,
            time,
            seating
          })
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      if (!CAFE_CONFIG.web3FormsKey) {
        statusEl.classList.add('success');
        statusEl.textContent = 'Demo only: nothing was sent or booked.';
        form.reset();
        return;
      }

      statusEl.classList.add('success');
      statusEl.innerHTML = `
        <strong>Table request noted for ${escapeHtml(name)} (${escapeHtml(guests)})!</strong>
        We’ll confirm shortly, or you can
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" style="color: #1f5c3a; font-weight: 700; text-decoration: underline;">
          confirm instantly on WhatsApp
        </a>.
      `;
      form.reset();
    } catch {
      statusEl.classList.add('error');
      statusEl.textContent = 'Could not submit right now. Please tap "WhatsApp Order" below.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Hold My Table';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyCafeConfig();
  initMobileMenu();
  initMenuFilters();
  initReserveForm();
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
