const TIMEFRAME_DATA = {
  '7d': {
    mrr: '$142,800',
    delta: '+3.1% vs last week',
    nrr: '126.2%',
    churn: '1.8%',
    risk: '3',
    subtitle: 'Showing last 7 days of cohort telemetry',
    bars: [
      { label: 'Mon', base: 52, saved: 12 },
      { label: 'Tue', base: 58, saved: 15 },
      { label: 'Wed', base: 64, saved: 14 },
      { label: 'Thu', base: 60, saved: 18 },
      { label: 'Fri', base: 70, saved: 20 },
      { label: 'Sat', base: 73, saved: 16 },
      { label: 'Sun', base: 78, saved: 19 }
    ]
  },
  '30d': {
    mrr: '$142,800',
    delta: '+11.4% vs prior 30d',
    nrr: '124.8%',
    churn: '2.1%',
    risk: '3',
    subtitle: 'Showing 30-day rolling cohort velocity',
    bars: [
      { label: 'W1', base: 48, saved: 10 },
      { label: 'W2', base: 55, saved: 14 },
      { label: 'W3', base: 61, saved: 16 },
      { label: 'W4', base: 68, saved: 19 },
      { label: 'W5', base: 72, saved: 21 },
      { label: 'W6', base: 76, saved: 22 },
      { label: 'Now', base: 80, saved: 20 }
    ]
  },
  '90d': {
    mrr: '$142,800',
    delta: '+29.7% vs prior quarter',
    nrr: '128.4%',
    churn: '1.9%',
    risk: '3',
    subtitle: 'Showing quarterly net retention trajectory',
    bars: [
      { label: 'Oct 1', base: 40, saved: 8 },
      { label: 'Oct 15', base: 46, saved: 11 },
      { label: 'Nov 1', base: 54, saved: 13 },
      { label: 'Nov 15', base: 60, saved: 16 },
      { label: 'Dec 1', base: 69, saved: 19 },
      { label: 'Dec 15', base: 75, saved: 22 },
      { label: 'Today', base: 82, saved: 24 }
    ]
  }
};

const ACCOUNTS = [
  { name: 'Acme Cloud Inc.', plan: 'Enterprise', mrr: 12400, score: 32, signal: 'Seat usage -42% in 7d' },
  { name: 'FinPulse Labs', plan: 'Scale', mrr: 4900, score: 94, signal: 'API quota at 96%' },
  { name: 'Verge Logistics', plan: 'Scale', mrr: 6200, score: 61, signal: 'Ticket backlog open' },
  { name: 'Northstar AI', plan: 'Enterprise', mrr: 18500, score: 89, signal: 'Added 12 new seats' },
  { name: 'Kinetix Health', plan: 'Growth', mrr: 2100, score: 38, signal: 'Billing card expiring' },
  { name: 'MintStack Dev', plan: 'Scale', mrr: 5400, score: 84, signal: 'Daily active teams +18%' },
  { name: 'Orbit Commerce', plan: 'Growth', mrr: 1900, score: 41, signal: 'Admin inactive 14d' },
  { name: 'VeloxPay Global', plan: 'Enterprise', mrr: 21000, score: 97, signal: 'Executive sponsor active' }
];

const PLAYBOOKS = [
  {
    id: 'pb-1',
    title: 'Seat Drop Alert → CSM Slack Ping',
    desc: 'Notify account owner when weekly active seats fall by 25% or more.',
    impact: 'Saved $18,400 ARR this quarter',
    enabled: true
  },
  {
    id: 'pb-2',
    title: 'Failed Card → Automated WhatsApp Recovery',
    desc: 'Send instant UPI / card update magic link 2 hours after dunning failure.',
    impact: '91% recovery rate',
    enabled: true
  },
  {
    id: 'pb-3',
    title: '90% Quota → Founder Upsell Offer',
    desc: 'Trigger expansion proposal automatically when accounts near plan cap.',
    impact: '+$9,200 expansion MRR',
    enabled: true
  },
  {
    id: 'pb-4',
    title: 'NPS Detractor → Executive Escalation',
    desc: 'Create priority Linear issue when any admin submits score <= 6.',
    impact: 'Avg. 4h response SLA',
    enabled: false
  }
];

const VIEW_TITLES = {
  overview: 'Revenue Overview',
  accounts: 'Customer Accounts',
  automations: 'Retention Playbooks',
  apikeys: 'API & Webhooks'
};

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

function switchView(viewName) {
  document.querySelectorAll('.dash-link').forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.dash-view').forEach((section) => {
    section.classList.toggle('active', section.id === `view-${viewName}`);
  });

  const titleEl = document.getElementById('viewTitle');
  if (titleEl) titleEl.textContent = VIEW_TITLES[viewName] || 'Workspace';

  document.getElementById('dashSidebar')?.classList.remove('open');
}

function renderTimeframe(tf) {
  const data = TIMEFRAME_DATA[tf] || TIMEFRAME_DATA['30d'];
  document.getElementById('kpiMrr').textContent = data.mrr;
  document.getElementById('kpiMrrDelta').textContent = data.delta;
  document.getElementById('kpiNrr').textContent = data.nrr;
  document.getElementById('kpiChurn').textContent = data.churn;
  document.getElementById('kpiRisk').textContent = data.risk;
  document.getElementById('chartSubtitle').textContent = data.subtitle;

  const chart = document.getElementById('barChart');
  chart.innerHTML = data.bars
    .map(
      (b) => `
      <div class="bar-col">
        <div class="bar-stack" style="height: ${b.base + b.saved}%">
          <div class="seg-base" style="height: ${Math.round((b.base / (b.base + b.saved)) * 100)}%"></div>
          <div class="seg-saved" style="height: ${Math.round((b.saved / (b.base + b.saved)) * 100)}%"></div>
        </div>
        <span>${b.label}</span>
      </div>
    `
    )
    .join('');
}

function getTier(score) {
  if (score >= 75) return 'healthy';
  if (score >= 45) return 'watch';
  return 'risk';
}

function renderAccounts() {
  const query = (document.getElementById('accountSearch')?.value || '').toLowerCase();
  const filter = document.getElementById('riskFilter')?.value || 'all';
  const tbody = document.getElementById('accountsTbody');
  if (!tbody) return;

  const filtered = ACCOUNTS.filter((acc) => {
    const matchesText =
      acc.name.toLowerCase().includes(query) || acc.plan.toLowerCase().includes(query);
    const tier = getTier(acc.score);
    const matchesTier = filter === 'all' || filter === tier;
    return matchesText && matchesTier;
  });

  document.getElementById('accountCountBadge').textContent = String(filtered.length);

  tbody.innerHTML = filtered
    .map((acc) => {
      const tier = getTier(acc.score);
      const pillClass =
        tier === 'healthy' ? 'risk-good' : tier === 'watch' ? 'risk-mid' : 'risk-high';
      return `
        <tr>
          <td><strong>${acc.name}</strong></td>
          <td>${acc.plan}</td>
          <td>$${acc.mrr.toLocaleString()}</td>
          <td><span class="risk-pill ${pillClass}">${acc.score}/100</span></td>
          <td>${acc.signal}</td>
          <td>
            <button type="button" class="btn btn-secondary btn-sm js-trigger-save" data-account="${acc.name}">
              Run Playbook
            </button>
          </td>
        </tr>
      `;
    })
    .join('');

  tbody.querySelectorAll('.js-trigger-save').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(`Save playbook triggered for ${btn.dataset.account}`);
    });
  });
}

function renderPlaybooks() {
  const grid = document.getElementById('playbooksGrid');
  if (!grid) return;

  grid.innerHTML = PLAYBOOKS.map(
    (pb) => `
      <article class="playbook-card">
        <div>
          <h3>${pb.title}</h3>
          <p>${pb.desc}</p>
          <span>${pb.impact}</span>
        </div>
        <button
          type="button"
          class="switch-btn ${pb.enabled ? 'on' : ''}"
          data-id="${pb.id}"
          aria-pressed="${pb.enabled}"
          aria-label="Toggle ${pb.title}"
        ></button>
      </article>
    `
  ).join('');

  grid.querySelectorAll('.switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = PLAYBOOKS.find((p) => p.id === btn.dataset.id);
      if (!item) return;
      item.enabled = !item.enabled;
      btn.classList.toggle('on', item.enabled);
      btn.setAttribute('aria-pressed', String(item.enabled));
      showToast(`${item.title}: ${item.enabled ? 'Enabled' : 'Paused'}`);
    });
  });
}

function initCsvExport() {
  document.getElementById('exportCsvBtn')?.addEventListener('click', () => {
    const header = 'Account,Plan,MRR,HealthScore,Signal\n';
    const rows = ACCOUNTS.map(
      (a) => `"${a.name}","${a.plan}",${a.mrr},${a.score},"${a.signal}"`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'strataiq-accounts-export.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported strataiq-accounts-export.csv');
  });
}

function initCommandPalette() {
  const modal = document.getElementById('cmdModal');
  const openBtn = document.getElementById('openCmdBtn');
  const closeBtn = document.getElementById('closeCmdBtn');
  if (!modal) return;

  const open = () => modal.classList.remove('hidden');
  const close = () => modal.classList.add('hidden');

  openBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      modal.classList.toggle('hidden');
    } else if (e.key === 'Escape') {
      close();
    }
  });

  modal.querySelectorAll('.cmd-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchView(btn.dataset.jump);
      close();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.dash-link').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('mobileDashBtn')?.addEventListener('click', () => {
    document.getElementById('dashSidebar')?.classList.toggle('open');
  });

  document.querySelectorAll('.tf-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tf-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderTimeframe(btn.dataset.tf);
    });
  });

  document.getElementById('accountSearch')?.addEventListener('input', renderAccounts);
  document.getElementById('riskFilter')?.addEventListener('change', renderAccounts);

  document.getElementById('copyKeyBtn')?.addEventListener('click', async () => {
    const key = document.getElementById('secretKeyText')?.textContent || '';
    try {
      await navigator.clipboard.writeText(key);
      showToast('Secret key copied to clipboard');
    } catch {
      showToast('Key selected: ' + key);
    }
  });

  renderTimeframe('30d');
  renderAccounts();
  renderPlaybooks();
  initCsvExport();
  initCommandPalette();
});
