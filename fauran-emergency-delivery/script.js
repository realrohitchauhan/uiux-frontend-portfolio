const flowState = {
  screen: 'book',
  item: 'Urgent Document',
  pickup: 'Home, 12th Main Indiranagar',
  drop: 'St. Joseph’s Exam Hall, MG Road',
  handover: 'Me',
  tier: 'Now (20–40 min)',
  basePrice: 149,
  sealedPacket: false,
  priorityBoost: 0,
  payer: 'self',
  phone: '9876543210'
};

const SCREEN_PROGRESS = {
  book: { url: 'fauran.in/book', pct: 20 },
  verify: { url: 'fauran.in/verify', pct: 40 },
  review: { url: 'fauran.in/review-pay', pct: 60 },
  track: { url: 'fauran.in/track/FRN-8492', pct: 82 },
  delivered: { url: 'fauran.in/delivered', pct: 100 }
};

function showPhoneToast(msg) {
  const toast = document.getElementById('phoneToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

function goToScreen(name) {
  flowState.screen = name;

  document.querySelectorAll('.screen').forEach((s) => {
    s.classList.toggle('active', s.id === `screen-${name}`);
  });

  document.querySelectorAll('.sim-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.screen === name);
  });

  const meta = SCREEN_PROGRESS[name] || SCREEN_PROGRESS.book;
  document.getElementById('browserUrl').textContent = meta.url;
  document.getElementById('progressFill').style.width = `${meta.pct}%`;
  document.getElementById('mobileViewport').scrollTop = 0;

  if (name === 'review') syncReviewScreen();
}

function hideAllTrackBanners() {
  ['noRiderBanner', 'wrongPinBanner', 'cancelFlowBanner'].forEach((id) => {
    document.getElementById(id)?.classList.add('hidden');
  });
}

function syncReviewScreen() {
  flowState.pickup = document.getElementById('pickupInput').value.trim() || 'Pickup point';
  flowState.drop = document.getElementById('dropInput').value.trim() || 'Drop point';

  document.getElementById('revItem').textContent = flowState.item;
  document.getElementById('revPickup').textContent = flowState.pickup;
  document.getElementById('revDrop').textContent = flowState.drop;
  document.getElementById('revHandover').textContent = flowState.handover;
  document.getElementById('revTier').textContent = flowState.tier;

  const total =
    flowState.basePrice + (flowState.sealedPacket ? 25 : 0) + flowState.priorityBoost;
  document.getElementById('totalFareDisplay').textContent = `₹${total}`;

  const payBtn = document.getElementById('payAndDispatchBtn');
  payBtn.textContent =
    flowState.payer === 'receiver'
      ? `Send ₹${total} Pay Link on WhatsApp`
      : `Pay ₹${total} via UPI & Dispatch`;
}

function initBookScreen() {
  document.querySelectorAll('.tpl-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tpl-btn').forEach((b) => b.classList.toggle('active', b === btn));
      flowState.item = btn.dataset.item;
    });
  });

  document.querySelectorAll('.seg-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-opt').forEach((b) => b.classList.toggle('active', b === btn));
      flowState.handover = btn.dataset.handover;
    });
  });

  document.querySelectorAll('.tier-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tier-opt').forEach((b) => b.classList.toggle('active', b === btn));
      flowState.tier = btn.dataset.tier;
      flowState.basePrice = Number(btn.dataset.price);
    });
  });

  document.getElementById('fillPresetBtn')?.addEventListener('click', () => {
    document.getElementById('pickupInput').value = 'Home, 12th Main Indiranagar';
    document.getElementById('dropInput').value = 'St. Joseph’s Exam Hall, MG Road';
    document.querySelector('[data-item="Urgent Document"]')?.click();
    document.querySelector('[data-handover="Parent / Family at home"]')?.click();
    showPhoneToast('Loaded exam admit card scenario');
  });

  document.getElementById('toVerifyBtn')?.addEventListener('click', () => {
    const p = document.getElementById('pickupInput').value.trim();
    const d = document.getElementById('dropInput').value.trim();
    if (!p || !d) {
      showPhoneToast('Please enter both pickup and drop locations');
      return;
    }
    goToScreen('verify');
  });

  const modal = document.getElementById('allowedModal');
  document.getElementById('openAllowedBtn')?.addEventListener('click', () => modal.classList.remove('hidden'));
  document.getElementById('closeAllowedBtn')?.addEventListener('click', () => modal.classList.add('hidden'));
}

function initVerifyScreen() {
  const waWait = document.getElementById('waWaitingState');
  const otpBox = document.getElementById('otpFallbackBox');
  const otpErr = document.getElementById('otpErrorMsg');

  const showOtpMode = (labelText) => {
    waWait.classList.add('hidden');
    otpBox.classList.remove('hidden');
    otpErr.classList.add('hidden');
    document.getElementById('otpMethodLabel').textContent = labelText;
  };

  document.getElementById('startWaVerifyBtn')?.addEventListener('click', () => {
    const digits = document.getElementById('phoneInput').value.replace(/\D/g, '');
    if (digits.length < 10) {
      showPhoneToast('Enter a valid 10-digit mobile number');
      return;
    }
    flowState.phone = digits;
    otpBox.classList.add('hidden');
    waWait.classList.remove('hidden');
    showPhoneToast('WhatsApp opened — session saved safely');
  });

  document.getElementById('confirmWaDoneBtn')?.addEventListener('click', () => {
    waWait.classList.add('hidden');
    showPhoneToast('WhatsApp verified!');
    goToScreen('review');
  });

  document.getElementById('showSmsBtn')?.addEventListener('click', () =>
    showOtpMode('ENTER 4-DIGIT SMS CODE (DEMO: 1234)')
  );
  document.getElementById('switchToSmsFromWaitBtn')?.addEventListener('click', () =>
    showOtpMode('ENTER 4-DIGIT SMS CODE (DEMO: 1234)')
  );
  document.getElementById('showCallBtn')?.addEventListener('click', () =>
    showOtpMode('ENTER 4-DIGIT VOICE CALL CODE (DEMO: 1234)')
  );
  document.getElementById('voiceFallbackBtn')?.addEventListener('click', () => {
    showOtpMode('VOICE CALL SENT • ENTER CODE (DEMO: 1234)');
    showPhoneToast('Automated call initiated to +91 ' + flowState.phone);
  });

  document.getElementById('resendOtpBtn')?.addEventListener('click', () => {
    showPhoneToast('New code sent (Demo: 1234)');
  });

  document.getElementById('verifyOtpBtn')?.addEventListener('click', () => {
    const code = document.getElementById('otpInput').value.trim();
    if (code !== '1234') {
      otpErr.classList.remove('hidden');
      return;
    }
    otpErr.classList.add('hidden');
    goToScreen('review');
  });
}

function initReviewScreen() {
  document.getElementById('sealedPacketCheck')?.addEventListener('change', (e) => {
    flowState.sealedPacket = e.target.checked;
    syncReviewScreen();
  });

  document.querySelectorAll('.payer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.payer-btn').forEach((b) => b.classList.toggle('active', b === btn));
      flowState.payer = btn.dataset.payer;
      document.getElementById('receiverPayBox').classList.toggle('hidden', flowState.payer !== 'receiver');
      syncReviewScreen();
    });
  });

  document.getElementById('payAndDispatchBtn')?.addEventListener('click', () => {
    const declared = document.getElementById('declareSafe').checked;
    const err = document.getElementById('declareError');
    if (!declared) {
      err.classList.remove('hidden');
      return;
    }
    err.classList.add('hidden');
    document.getElementById('paymentPendingBanner').classList.add('hidden');
    hideAllTrackBanners();
    goToScreen('track');
    showPhoneToast('Payment confirmed • Rider dispatched!');
  });

  document.getElementById('retryPayConfirmBtn')?.addEventListener('click', () => {
    document.getElementById('paymentPendingBanner').classList.add('hidden');
    hideAllTrackBanners();
    goToScreen('track');
    showPhoneToast('Payment verified via UPI');
  });

  document.getElementById('switchCardBtn')?.addEventListener('click', () => {
    document.getElementById('paymentPendingBanner').classList.add('hidden');
    showPhoneToast('Switched to Card fallback');
  });
}

function initTrackAndDelivered() {
  document.getElementById('widenRadiusBtn')?.addEventListener('click', () => {
    hideAllTrackBanners();
    document.getElementById('trackHeadline').textContent =
      'Search widened (3 km) • Rider Arvind assigned!';
    showPhoneToast('Arvind accepted from 2.4 km away');
  });

  document.getElementById('boostRiderBtn')?.addEventListener('click', () => {
    flowState.priorityBoost = 30;
    hideAllTrackBanners();
    document.getElementById('trackHeadline').textContent =
      'Priority Boost (+₹30) active • Rider assigned!';
    showPhoneToast('Boost applied • Rider on the way');
  });

  document.getElementById('resolvePinBtn')?.addEventListener('click', () => {
    hideAllTrackBanners();
    showPhoneToast('Receiver verified over call • Handover approved');
  });

  document.getElementById('openCancelBtn')?.addEventListener('click', () => {
    hideAllTrackBanners();
    document.getElementById('cancelFlowBanner').classList.remove('hidden');
  });

  document.getElementById('keepBookingBtn')?.addEventListener('click', () => {
    hideAllTrackBanners();
  });

  document.getElementById('confirmCancelBtn')?.addEventListener('click', () => {
    hideAllTrackBanners();
    goToScreen('book');
    showPhoneToast('Booking cancelled • Full refund initiated');
  });

  document.getElementById('shareWaTrackBtn')?.addEventListener('click', () => {
    showPhoneToast('Tracking link + PIN 4829 copied for WhatsApp');
  });

  document.getElementById('simulateDeliveredBtn')?.addEventListener('click', () => {
    goToScreen('delivered');
  });

  document.querySelectorAll('.star-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rating = Number(btn.dataset.star);
      document.querySelectorAll('.star-btn').forEach((s) => {
        s.classList.toggle('active', Number(s.dataset.star) <= rating);
      });
      showPhoneToast(`Rated rider ${rating}★`);
    });
  });

  document.getElementById('saveOptionalBtn')?.addEventListener('click', () => {
    document.getElementById('savedOptionalNote').classList.remove('hidden');
  });

  document.getElementById('bookAnotherBtn')?.addEventListener('click', resetFlow);
}

function resetFlow() {
  flowState.sealedPacket = false;
  flowState.priorityBoost = 0;
  document.getElementById('sealedPacketCheck').checked = false;
  document.getElementById('waWaitingState').classList.add('hidden');
  document.getElementById('otpFallbackBox').classList.add('hidden');
  document.getElementById('paymentPendingBanner').classList.add('hidden');
  document.getElementById('savedOptionalNote').classList.add('hidden');
  hideAllTrackBanners();
  goToScreen('book');
}

function initInspectorControls() {
  document.querySelectorAll('.sim-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      hideAllTrackBanners();
      goToScreen(btn.dataset.screen);
    });
  });

  document.querySelectorAll('.back-btn').forEach((btn) => {
    btn.addEventListener('click', () => goToScreen(btn.dataset.go));
  });

  document.getElementById('resetFlowBtn')?.addEventListener('click', resetFlow);

  document.querySelectorAll('.sim-edge').forEach((btn) => {
    btn.addEventListener('click', () => {
      const edge = btn.dataset.edge;
      if (edge === 'wa-waiting') {
        goToScreen('verify');
        document.getElementById('otpFallbackBox').classList.add('hidden');
        document.getElementById('waWaitingState').classList.remove('hidden');
      } else if (edge === 'payment-pending') {
        goToScreen('review');
        document.getElementById('paymentPendingBanner').classList.remove('hidden');
      } else if (edge === 'no-rider') {
        goToScreen('track');
        hideAllTrackBanners();
        document.getElementById('noRiderBanner').classList.remove('hidden');
        document.getElementById('trackHeadline').textContent = 'Searching nearby riders...';
      } else if (edge === 'wrong-pin') {
        goToScreen('track');
        hideAllTrackBanners();
        document.getElementById('wrongPinBanner').classList.remove('hidden');
      } else if (edge === 'cancel') {
        goToScreen('track');
        hideAllTrackBanners();
        document.getElementById('cancelFlowBanner').classList.remove('hidden');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initBookScreen();
  initVerifyScreen();
  initReviewScreen();
  initTrackAndDelivered();
  initInspectorControls();
  goToScreen('book');
});

// Demo guard: sample phone and WhatsApp links never open a real number.
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href*="wa.me/"], a[href^="tel:"]');
  if (!link) return;
  e.preventDefault();
  alert('Demo only: this is a sample template. No call or WhatsApp message is made.');
}, true);
