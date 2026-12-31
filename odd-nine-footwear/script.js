const PRODUCTS = [
  {
    id: 'aero-01',
    name: 'ODD NINE Aero-01',
    category: 'running',
    tag: 'BEST SELLER',
    subtitle: 'Featherweight Road Runner',
    price: 4299,
    upperColor: '#ECEAE4',
    accentColor: '#FF4D00'
  },
  {
    id: 'street-low',
    name: 'ODD NINE Gully Low',
    category: 'casual',
    tag: 'STREET DROP',
    subtitle: 'Wide-Forefoot Court Sneaker',
    price: 3699,
    upperColor: '#2A2B30',
    accentColor: '#C8F135'
  },
  {
    id: 'lace-02',
    name: 'ODD NINE Lace-02',
    category: 'custom',
    tag: '2X LACES INCLUDED',
    subtitle: 'Dual-Lace Modular Trainer',
    price: 4799,
    upperColor: '#E4E0D5',
    accentColor: '#2563EB'
  },
  {
    id: 'monsoon-trail',
    name: 'ODD NINE Grip X',
    category: 'running',
    tag: 'ALL-WEATHER',
    subtitle: 'Water-Repellent Trail Knit',
    price: 5199,
    upperColor: '#1E293B',
    accentColor: '#FF4D00'
  },
  {
    id: 'chalk-retro',
    name: 'ODD NINE Chalk 88',
    category: 'casual',
    tag: 'EVERYDAY',
    subtitle: 'Suede + Breathable Mesh',
    price: 3499,
    upperColor: '#F3EFE6',
    accentColor: '#141416'
  },
  {
    id: 'neon-lab',
    name: 'ODD NINE Volt Lab',
    category: 'custom',
    tag: 'LIMITED 200 PAIRS',
    subtitle: '3M Reflective Street Runner',
    price: 5499,
    upperColor: '#18181B',
    accentColor: '#C8F135'
  }
];

const state = {
  activeProduct: PRODUCTS[0],
  laceColor: '#FF4D00',
  laceName: 'Volt Orange',
  lacePattern: 'Solid Flat',
  selectedSize: 'UK 8',
  footWidth: 'regular',
  measuredSize: 'UK 8',
  cart: []
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderCatalog(filter = 'all') {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const list =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="shoe-card">
        <div class="shoe-thumb">
          <span class="shoe-cat-tag">${p.tag}</span>
          <svg viewBox="0 0 280 150" aria-hidden="true">
            <ellipse cx="140" cy="132" rx="95" ry="9" fill="rgba(20,20,22,0.08)" />
            <path d="M40 108 Q85 116 155 115 L240 110 L242 102 L46 100 Z" fill="#FFFFFF" stroke="#141416" stroke-width="2" />
            <path d="M46 100 Q44 76 64 62 L92 42 Q105 56 124 55 L170 72 Q212 78 238 92 L242 102 Z" fill="${p.upperColor}" stroke="#141416" stroke-width="2" />
            <line x1="128" y1="60" x2="146" y2="70" stroke="${p.accentColor}" stroke-width="4" stroke-linecap="round" />
            <line x1="146" y1="67" x2="165" y2="77" stroke="${p.accentColor}" stroke-width="4" stroke-linecap="round" />
            <line x1="165" y1="74" x2="184" y2="83" stroke="${p.accentColor}" stroke-width="4" stroke-linecap="round" />
          </svg>
        </div>

        <div class="shoe-meta">
          <div>
            <h3>${p.name}</h3>
            <span>${p.subtitle}</span>
          </div>
          <div class="shoe-price">₹${p.price.toLocaleString('en-IN')}</div>
        </div>

        <div class="shoe-actions">
          <button type="button" class="btn-card js-customize" data-id="${p.id}">
            Customize Laces
          </button>
          <button type="button" class="btn-card btn-card-dark js-quick-add" data-id="${p.id}">
            Add (${state.selectedSize})
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.js-customize').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
      if (!product) return;
      state.activeProduct = product;
      updateLabUI();
      document.getElementById('lacelab')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  grid.querySelectorAll('.js-quick-add').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
      if (!product) return;
      addToCart(product, state.selectedSize, `${state.laceName} (${state.lacePattern})`);
    });
  });
}

function updateLabUI() {
  const p = state.activeProduct;
  document.getElementById('labModelTag').textContent = p.name.toUpperCase();
  document.getElementById('labTitle').textContent = p.name;
  document.getElementById('labPrice').textContent = `₹${p.price.toLocaleString('en-IN')}`;
  document.getElementById('labDesc').textContent =
    `${p.subtitle} — wider toe splay, breathable knit, and swappable statement laces.`;
  document.getElementById('addCustomToBagBtn').textContent =
    `Add Custom Pair to Bag — ₹${p.price.toLocaleString('en-IN')}`;

  const sideLaces = document.getElementById('sideLaces');
  const topLaces = document.getElementById('topLaces');
  const heelTab = document.getElementById('heelPullTab');
  if (sideLaces) sideLaces.setAttribute('stroke', state.laceColor);
  if (topLaces) topLaces.setAttribute('stroke', state.laceColor);
  if (heelTab) heelTab.setAttribute('fill', state.laceColor);

  const dash =
    state.lacePattern === 'Speckled Trail'
      ? '8 5'
      : state.lacePattern === '3M Reflective'
        ? '14 3'
        : 'none';
  [sideLaces, topLaces].forEach((group) => {
    if (!group) return;
    group.setAttribute('stroke-dasharray', dash === 'none' ? '' : dash);
  });
}

function initLaceLab() {
  document.querySelectorAll('.angle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.angle-btn').forEach((b) => b.classList.toggle('active', b === btn));
      const angle = btn.dataset.angle;
      document.getElementById('viewSide').style.display = angle === 'side' ? 'block' : 'none';
      document.getElementById('viewTop').style.display = angle === 'top' ? 'block' : 'none';
      document.getElementById('viewHeel').style.display = angle === 'heel' ? 'block' : 'none';

      const captions = {
        side: 'Side Profile • 3D Knit Upper & Dual-Density Cushioning',
        top: 'Top Lace View • Asymmetric Eyelets & Custom Lace Pattern',
        heel: 'Heel Fit • Locked Achilles Collar & Pull-Tab Accent'
      };
      document.getElementById('angleCaption').textContent = captions[angle];
    });
  });

  document.querySelectorAll('.swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s === btn));
      state.laceColor = btn.dataset.color;
      state.laceName = btn.dataset.name;
      document.getElementById('laceColorName').textContent = state.laceName;
      updateLabUI();
    });
  });

  document.querySelectorAll('.pat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pat-btn').forEach((p) => p.classList.toggle('active', p === btn));
      state.lacePattern = btn.dataset.pattern;
      updateLabUI();
    });
  });

  document.querySelectorAll('.size-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      selectSizeAcrossApp(pill.dataset.size);
    });
  });

  document.getElementById('addCustomToBagBtn')?.addEventListener('click', () => {
    addToCart(
      state.activeProduct,
      state.selectedSize,
      `${state.laceName} • ${state.lacePattern}`
    );
  });
}

function selectSizeAcrossApp(sizeStr) {
  state.selectedSize = sizeStr;
  document.getElementById('selectedSizeText').textContent = sizeStr;
  document.querySelectorAll('.size-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.size === sizeStr);
  });
  const activeCat = document.querySelector('.cat-tab.active')?.dataset.cat || 'all';
  renderCatalog(activeCat);
}

function initSizeFinder() {
  const cmInput = document.getElementById('footCmInput');
  const cmVal = document.getElementById('footCmVal');
  const recBig = document.getElementById('recSizeBig');
  const adviceEl = document.getElementById('fitAdviceText');
  if (!cmInput) return;

  const calculate = () => {
    const cm = Number(cmInput.value);
    cmVal.textContent = `${cm.toFixed(1)} cm`;

    // Convert cm + width adjustment to UK size
    let baseUk = Math.round((cm - 20.5) * 1.35 * 2) / 2;
    baseUk = Math.max(6, Math.min(11, Math.round(baseUk)));
    const sizedUp = state.footWidth === 'wide' && baseUk < 11 && cm >= 25.5;
    if (sizedUp) {
      baseUk += 1;
    }

    const eu = 34 + baseUk;
    const us = baseUk + 1;
    state.measuredSize = `UK ${baseUk}`;
    recBig.textContent = `UK ${baseUk} • EU ${eu} • US ${us}`;
    adviceEl.textContent =
      state.footWidth === 'wide'
        ? sizedUp
          ? 'Sized up +1 UK for comfortable wide-forefoot toe splay.'
          : 'Wide fit: no size change for this length.'
        : state.footWidth === 'narrow'
          ? 'Snug midfoot lock recommended—cinch laces at top eyelet.'
          : 'True to size fit with 6mm natural front allowance.';
  };

  cmInput.addEventListener('input', calculate);

  document.querySelectorAll('.width-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.width-btn').forEach((b) => b.classList.toggle('active', b === btn));
      state.footWidth = btn.dataset.width;
      calculate();
    });
  });

  document.getElementById('simulateScanBtn')?.addEventListener('click', () => {
    const laser = document.getElementById('scanLaser');
    laser.classList.remove('scanning');
    void laser.offsetWidth;
    laser.classList.add('scanning');
    setTimeout(() => {
      cmInput.value = '26.8';
      calculate();
      showToast('A4 Scan complete: 26.8 cm detected!');
    }, 900);
  });

  document.getElementById('applySizeBtn')?.addEventListener('click', () => {
    selectSizeAcrossApp(state.measuredSize);
    showToast(`Applied ${state.measuredSize} to Lace Lab & Catalog`);
    document.getElementById('lacelab')?.scrollIntoView({ behavior: 'smooth' });
  });

  calculate();
}

function addToCart(product, size, laceDesc) {
  const existing = state.cart.find(
    (item) => item.id === product.id && item.size === size && item.lace === laceDesc
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      size,
      lace: laceDesc,
      qty: 1
    });
  }
  renderCart();
  openCart();
  showToast(`Added ${product.name} (${size}) to bag`);
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const countEl = document.getElementById('cartCount');
  const subtotalEl = document.getElementById('cartSubtotal');
  const shipEl = document.getElementById('shippingBar');

  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const totalAmount = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = String(totalQty);
  subtotalEl.textContent = `₹${totalAmount.toLocaleString('en-IN')}`;
  shipEl.textContent =
    totalAmount >= 2999
      ? '✓ Unlocked Free Express Delivery + Free Extra Laces!'
      : `Add ₹${(2999 - totalAmount).toLocaleString('en-IN')} more for Free Express Delivery`;

  if (!state.cart.length) {
    itemsEl.innerHTML =
      '<p class="empty-bag">Your bag is empty. Customize a pair in Lace Lab or pick from Drop 01!</p>';
    return;
  }

  itemsEl.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-row">
        <div class="cart-row-top">
          <div>
            <strong>${item.name}</strong>
            <span>${item.size} • Laces: ${item.lace}</span>
          </div>
          <strong>₹${(item.price * item.qty).toLocaleString('en-IN')}</strong>
        </div>
        <div class="cart-row-bottom">
          <div class="qty-box">
            <button type="button" class="js-dec" data-idx="${idx}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="js-inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="remove-btn js-rem" data-idx="${idx}">Remove</button>
        </div>
      </div>
    `
    )
    .join('');

  itemsEl.querySelectorAll('.js-dec').forEach((b) =>
    b.addEventListener('click', () => {
      const idx = Number(b.dataset.idx);
      if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
      else state.cart.splice(idx, 1);
      renderCart();
    })
  );

  itemsEl.querySelectorAll('.js-inc').forEach((b) =>
    b.addEventListener('click', () => {
      state.cart[Number(b.dataset.idx)].qty += 1;
      renderCart();
    })
  );

  itemsEl.querySelectorAll('.js-rem').forEach((b) =>
    b.addEventListener('click', () => {
      state.cart.splice(Number(b.dataset.idx), 1);
      renderCart();
    })
  );
}

function openCart() {
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('cartDrawer')?.setAttribute('aria-hidden', 'false');
  document.getElementById('cartBackdrop')?.classList.remove('hidden');
}

function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('cartDrawer')?.setAttribute('aria-hidden', 'true');
  document.getElementById('cartBackdrop')?.classList.add('hidden');
}

function initCartDrawer() {
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  document.getElementById('cartBackdrop')?.addEventListener('click', closeCart);

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    const msg = document.getElementById('checkoutMsg');
    if (!state.cart.length) {
      msg.textContent = 'Add a pair of ODD NINE sneakers first!';
      return;
    }
    msg.textContent = 'Order preview ready! Connect Razorpay / Shopify checkout here.';
    state.cart = [];
    renderCart();
  });
}

function initMobileNav() {
  const toggleBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    })
  );
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  renderCatalog('all');

  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderCatalog(tab.dataset.cat);
    });
  });

  initLaceLab();
  updateLabUI();
  initSizeFinder();
  initCartDrawer();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
