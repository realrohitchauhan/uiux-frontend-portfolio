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

function initWorkspacePreviewTabs() {
  const tabs = document.querySelectorAll('.side-tab');
  const views = document.querySelectorAll('.app-view');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `view-${tab.dataset.view}`;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      views.forEach((view) => {
        view.classList.toggle('active', view.id === targetId);
      });
    });
  });
}

function initBillingToggle() {
  const buttons = document.querySelectorAll('.bill-btn');
  const amounts = document.querySelectorAll('.plan-amount');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.dataset.cycle;
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      amounts.forEach((el) => {
        el.textContent = cycle === 'annual' ? el.dataset.annual : el.dataset.monthly;
      });
    });
  });
}

function initPlanLinks() {
  const planSelect = document.getElementById('planSelect');
  const emailInput = document.getElementById('workEmail');

  document.querySelectorAll('.js-select-saas').forEach((link) => {
    link.addEventListener('click', () => {
      if (planSelect && link.dataset.plan) {
        planSelect.value = link.dataset.plan;
      }
      setTimeout(() => emailInput?.focus(), 450);
    });
  });
}

function initTrialForm() {
  const form = document.getElementById('trialForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusEl.className = 'form-status';
    const email = document.getElementById('workEmail').value.trim();
    const plan = document.getElementById('planSelect').value;

    if (!email.includes('@') || !email.includes('.')) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter a valid work email address.';
      return;
    }

    statusEl.classList.add('success');
    statusEl.textContent = `Workspace invite sent to ${email} for the ${plan} plan!`;
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initWorkspacePreviewTabs();
  initBillingToggle();
  initPlanLinks();
  initTrialForm();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
