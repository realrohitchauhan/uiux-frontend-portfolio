const CODE_SNIPPETS = {
  node: `import { StrataIQ } from '@strataiq/sdk';

const strata = new StrataIQ(process.env.STRATAIQ_KEY);

await strata.track({
  accountId: 'acct_acme_92',
  event: 'seat_utilization_drop',
  properties: { activeSeats: 4, totalSeats: 18 }
});`,
  python: `from strataiq import Client

strata = Client(api_key="sk_live_strata_...")

strata.track(
    account_id="acct_acme_92",
    event="seat_utilization_drop",
    properties={"active_seats": 4, "total_seats": 18},
)`,
  curl: `curl -X POST https://ingest.strataiq.io/v4/events \\
  -H "Authorization: Bearer sk_live_strata_..." \\
  -H "Content-Type: application/json" \\
  -d '{"accountId":"acct_acme_92","event":"seat_utilization_drop"}'`
};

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

function initRoiCalculator() {
  const mrrInput = document.getElementById('mrrInput');
  const churnInput = document.getElementById('churnInput');
  const saveInput = document.getElementById('saveInput');
  if (!mrrInput || !churnInput || !saveInput) return;

  const fmtUSD = (val) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);

  const updateRoi = () => {
    const mrr = Number(mrrInput.value);
    const churnPct = Number(churnInput.value);
    const savePct = Number(saveInput.value);

    const monthlyLoss = mrr * (churnPct / 100);
    const monthlyProtected = monthlyLoss * (savePct / 100);
    const annualProtected = monthlyProtected * 12;

    document.getElementById('mrrValue').textContent = fmtUSD(mrr);
    document.getElementById('churnValue').textContent = `${churnPct.toFixed(1)}%`;
    document.getElementById('saveValue').textContent = `${savePct}%`;

    document.getElementById('annualSaved').textContent = fmtUSD(annualProtected);
    document.getElementById('monthlySaved').textContent = `${fmtUSD(monthlyProtected)}/mo`;
    document.getElementById('annualBase').textContent = fmtUSD(mrr * 12);
  };

  [mrrInput, churnInput, saveInput].forEach((input) => {
    input.addEventListener('input', updateRoi);
  });
  updateRoi();
}

function initCodeSwitcher() {
  const tabs = document.querySelectorAll('.code-tab');
  const display = document.getElementById('codeDisplay');
  if (!tabs.length || !display) return;

  const render = (lang) => {
    display.textContent = CODE_SNIPPETS[lang] || CODE_SNIPPETS.node;
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      render(tab.dataset.lang);
    });
  });

  render('node');
}

function initPricingControls() {
  const cycleBtns = document.querySelectorAll('.seg-btn');
  const currBtns = document.querySelectorAll('.curr-btn');
  const priceEls = document.querySelectorAll('.price-num');
  if (!priceEls.length) return;

  let cycle = 'monthly';
  let curr = 'usd';

  const refreshPrices = () => {
    const key = `${curr}${cycle === 'annual' ? 'A' : 'M'}`;
    priceEls.forEach((el) => {
      el.textContent = el.dataset[key] || el.textContent;
    });
  };

  cycleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      cycle = btn.dataset.cycle;
      cycleBtns.forEach((b) => b.classList.toggle('active', b === btn));
      refreshPrices();
    });
  });

  currBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      curr = btn.dataset.curr;
      currBtns.forEach((b) => b.classList.toggle('active', b === btn));
      refreshPrices();
    });
  });

  const tierSelect = document.getElementById('tierSelect');
  document.querySelectorAll('.js-pick-tier').forEach((link) => {
    link.addEventListener('click', () => {
      if (tierSelect && link.dataset.tier) tierSelect.value = link.dataset.tier;
    });
  });
}

function initDemoForm() {
  const form = document.getElementById('demoForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    const name = document.getElementById('leadName').value.trim();
    const email = document.getElementById('leadEmail').value.trim();
    const tier = document.getElementById('tierSelect').value;

    if (name.length < 2 || !email.includes('@')) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter your name and valid work email.';
      return;
    }

    statusEl.classList.add('success');
    statusEl.textContent = `Demo request confirmed for ${name} (${tier}) — calendar invite sent to ${email}.`;
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRoiCalculator();
  initCodeSwitcher();
  initPricingControls();
  initDemoForm();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
