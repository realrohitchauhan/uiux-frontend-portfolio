const TEMPLATES = {
  oddnine: {
    file: 'emails/odd-nine-drop.html?v=2',
    subject: 'ODD NINE // Drop 01 Is Live + Free Custom Laces',
    from: 'ODD NINE Studio <drops@oddnine.in>'
  },
  fauran: {
    file: 'emails/fauran-receipt.html?v=2',
    subject: 'Fauran — Urgent Rider Dispatched (#FRN-8492)',
    from: 'Fauran Dispatch <updates@fauran.in>'
  },
  roast: {
    file: 'emails/roast-crumb-promo.html?v=2',
    subject: 'Roast & Crumb — 20% Off Morning Oat Lattes & Bakes',
    from: 'Roast & Crumb <hello@roastandcrumb.in>'
  },
  pulseflow: {
    file: 'emails/pulseflow-welcome.html?v=2',
    subject: 'PulseFlow — Your Client Workspace Is Ready',
    from: 'PulseFlow Team <welcome@pulseflow.io>'
  }
};

let activeFile = TEMPLATES.oddnine.file;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  const frame = document.getElementById('emailFrame');
  const subjectEl = document.getElementById('metaSubject');
  const fromEl = document.getElementById('metaFrom');
  const rawLink = document.getElementById('openRawLink');
  const frameWrap = document.getElementById('frameWrap');

  document.querySelectorAll('.tpl-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = TEMPLATES[btn.dataset.id];
      if (!tpl) return;

      document.querySelectorAll('.tpl-item').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      activeFile = tpl.file;
      frame.src = tpl.file;
      subjectEl.textContent = tpl.subject;
      fromEl.textContent = tpl.from;
      rawLink.href = tpl.file;
    });
  });

  document.querySelectorAll('.vp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vp-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const mode = btn.dataset.width;
      frameWrap.classList.toggle('desktop', mode === 'desktop');
      frameWrap.classList.toggle('mobile', mode === 'mobile');
    });
  });

  document.getElementById('copyHtmlBtn')?.addEventListener('click', async () => {
    try {
      const res = await fetch(activeFile);
      const html = await res.text();
      await navigator.clipboard.writeText(html);
      showToast('Copied raw HTML email code!');
    } catch {
      showToast('Open the raw file link to view/copy HTML.');
    }
  });
});
