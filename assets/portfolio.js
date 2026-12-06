const { animate, inView, stagger } = PortfolioMotion;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mockup templates for previews (both floating & inline)
const PREVIEWS = {
  aura: `
    <div class="mockup mockup--space" style="background: radial-gradient(circle at 75% 25%, rgba(232,210,166,0.22) 0%, #0b0b0d 65%);">
      <div class="mk-top">
        <span class="mk-pill" style="border-color: rgba(232,210,166,0.5); color:#e8d2a6;">AURA ESTHETICS</span>
        <span>GLASS · 3D</span>
      </div>
      <div>
        <div class="mk-title">Естетична косметологія</div>
        <div class="mk-sub">3D-кристал, фільтр процедур та запис до лікаря</div>
      </div>
      <div class="mk-cube-gold" style="border-radius: 999px; color:#e8d2a6;">AURA</div>
    </div>
  `,
  craft: `
    <div class="mockup mockup--barber">
      <div class="mk-top">
        <span class="mk-badge">BLADE &amp; CRAFT</span>
        <span>BRONZE · 3D</span>
      </div>
      <div>
        <div class="mk-title">Чоловічі стрижки та характер</div>
        <div class="mk-sub">3D-емблема, 5 послуг із прайсом та бронювання крісла</div>
      </div>
      <div class="mk-emblem">B&amp;C</div>
    </div>
  `,
  roast: `
    <div class="mockup mockup--space" style="background: radial-gradient(circle at 25% 25%, rgba(111,78,55,0.38) 0%, #0b0b0d 68%);">
      <div class="mk-top">
        <span class="mk-pill" style="border-color: rgba(212,163,115,0.5); color:#d4a373;">ROAST &amp; SOUL</span>
        <span>SPECIALTY COFFEE</span>
      </div>
      <div>
        <div class="mk-title">Спешелті-кава без черг</div>
        <div class="mk-sub">3D-картка бариста, вкладки меню та кошик передзамовлення</div>
      </div>
      <div class="mk-cube-gold" style="color:#d4a373; border-color: rgba(212,163,115,0.6);">R&amp;S</div>
    </div>
  `,
  noir: `
    <div class="mockup mockup--space mockup--noir">
      <div class="mk-top">
        <span class="mk-pill">NOIR &amp; CREMA</span>
        <span>BEAUTY · BARBER · COFFEE</span>
      </div>
      <div>
        <div class="mk-title">Догляд, стиль і кава</div>
        <div class="mk-sub">Три напрямки в одному просторі</div>
      </div>
      <div class="mk-cube-gold">N&amp;C</div>
    </div>
  `
};

document.querySelectorAll('[data-inline]').forEach((el) => {
  const key = el.getAttribute('data-inline');
  if (PREVIEWS[key]) el.innerHTML = PREVIEWS[key];
});


// ===== Animated scenes (inspired by the UMIsushi hero) =====
const rnd = (a, b) => a + Math.random() * (b - a);
const dots = (n, bub) => Array.from({ length: n }, () =>
  `<i class="sc-dot" style="--x:${rnd(4, 94).toFixed(0)}%;--s:${rnd(5, 15).toFixed(0)}px;--t:${rnd(7, 13).toFixed(1)}s;--d:${(-rnd(0, 12)).toFixed(1)}s;--sw:${rnd(-30, 40).toFixed(0)}px;--bub:${bub}"></i>`).join('');
const sparks = (n, c) => Array.from({ length: n }, () =>
  `<i class="sc-spark" style="--x:${rnd(3, 96).toFixed(0)}%;--y:${rnd(5, 85).toFixed(0)}%;--t:${rnd(2, 5).toFixed(1)}s;--d:${(-rnd(0, 4)).toFixed(1)}s;--spark:${c}"></i>`).join('');
const wave = (c1, c2) => {
  const p = 'M0 40 Q 150 0 300 40 T 600 40 T 900 40 T 1200 40 V 100 H 0 Z';
  return `<div class="sc-waves">
    <div class="sc-wave" style="--t:14s;opacity:.55"><svg viewBox="0 0 1200 100" preserveAspectRatio="none"><path d="${p}" fill="${c1}"/></svg></div>
    <div class="sc-wave" style="--t:9s;bottom:-10%"><svg viewBox="0 0 1200 100" preserveAspectRatio="none"><path d="${p}" fill="${c2}"/></svg></div>
  </div>`;
};
const SCENES = {
  aura: () => `<div class="scene">
      <div class="scene-px" data-depth="14"><div class="sc-sun" style="--c1:#fff3d6;--c2:#c9a45e;--glow:rgba(232,210,166,.35)"></div></div>
      <div class="scene-px" data-depth="30"><div class="sc-gem sc-float" style="left:52%;top:46%;--t:6s;--dx:8px"></div>
      <div class="sc-gem sc-float" style="left:70%;top:62%;width:24px;height:24px;--t:5s;--d:-2s;--dx:-6px"></div>
      <div class="sc-gem sc-float" style="left:38%;top:16%;width:18px;height:18px;--t:7s;--d:-1s"></div></div>
      ${sparks(14, '#f3e2bb')}${dots(6, 'rgba(232,210,166,.5)')}${wave('rgba(232,210,166,.14)', 'rgba(232,210,166,.22)')}
    </div>`,
  craft: () => `<div class="scene">
      <div class="scene-px" data-depth="12"><div class="sc-ring" style="right:14%;top:12%"></div>
      <div class="sc-ring" style="right:24%;top:30%;width:34px;height:34px;animation-duration:4s;animation-direction:reverse"></div></div>
      <div class="scene-px" data-depth="26"><div class="sc-pole sc-float" style="right:7%;top:36%;--t:7s;--r0:12deg;--r1:16deg;--dx:0px"></div></div>
      ${sparks(16, '#e0a35a')}${dots(7, 'rgba(197,139,76,.55)')}${wave('rgba(197,139,76,.12)', 'rgba(197,139,76,.2)')}
    </div>`,
  roast: () => `<div class="scene">
      <div class="scene-px" data-depth="12"><div class="sc-sun" style="left:6%;right:auto;--c1:#f0c9a0;--c2:#8a5a3a;--glow:rgba(212,163,115,.3)"></div></div>
      <div class="scene-px" data-depth="30"><div class="sc-bean sc-float" style="left:56%;top:34%;--t:6s;--r0:-20deg;--r1:20deg"></div>
      <div class="sc-bean sc-float" style="left:74%;top:58%;transform-origin:center;width:24px;height:32px;--t:5s;--d:-2s;--r0:30deg;--r1:-10deg"></div>
      <div class="sc-bean sc-float" style="left:44%;top:60%;width:18px;height:24px;--t:7s;--d:-3s;--r0:0deg;--r1:40deg"></div></div>
      <i class="sc-steam" style="--x:62%"></i><i class="sc-steam" style="--x:68%;--d:-1.5s;--t:5s"></i><i class="sc-steam" style="--x:74%;--d:-3s"></i>
      ${sparks(8, '#d4a373')}${dots(6, 'rgba(212,163,115,.5)')}${wave('rgba(111,78,55,.35)', 'rgba(74,44,26,.6)')}
    </div>`,
  noir: () => `<div class="scene">
      <div class="scene-px" data-depth="16"><div class="sc-sun" style="--c1:#ecd5ad;--c2:#8c5a32;--glow:rgba(212,180,131,.34)"></div></div>
      <div class="scene-px" data-depth="28"><div class="sc-gem sc-float" style="left:68%;top:38%;--t:7s;--dx:10px"></div></div>
      ${sparks(10, '#d4b483')}${wave('rgba(212,180,131,.13)', 'rgba(140,90,50,.32)')}
    </div>`
};

// Inject scenes into every preview + mouse parallax
function mountScenes(root) {
  root.querySelectorAll('.mockup').forEach((mk) => {
    if (mk.querySelector('.scene')) return;
    const key = mk.closest('[data-inline]')?.getAttribute('data-inline') || mk.dataset.scene;
    if (SCENES[key]) mk.insertAdjacentHTML('afterbegin', SCENES[key]());
  });
}
function bindParallax(host) {
  const layers = () => host.querySelectorAll('.scene-px');
  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    layers().forEach((l) => {
      const d = +l.dataset.depth || 10;
      l.style.transform = `translate3d(${(-x * d).toFixed(1)}px, ${(-y * d).toFixed(1)}px, 0)`;
    });
  });
  host.addEventListener('pointerleave', () => layers().forEach((l) => (l.style.transform = '')));
}
document.querySelectorAll('[data-inline]').forEach((el) => { mountScenes(el); bindParallax(el.closest('.work-card') || el); });
window.mountScenes = mountScenes;

// Split headings into word masks (.w > span)
if (!reducedMotion) document.querySelectorAll('[data-words]').forEach((el) => {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words
    .map((w) => `<span class="w"><span>${w}</span></span>`)
    .join(' ');
});

function revealViewWords(viewEl) {
  const spans = viewEl.querySelectorAll('[data-words] .w > span');
  if (!spans.length) return;
  animate(
    spans,
    { transform: ['translateY(115%)', 'translateY(0%)'] },
    { duration: 0.72, delay: stagger(0.055), ease: [0.22, 1, 0.36, 1] }
  );
}

if (!reducedMotion) inView('[data-r]', ({ target }) => {
  animate(target, { opacity: [0.65, 1], transform: ['translateY(12px)', 'translateY(0)'] }, { duration: 0.55 });
}, { amount: 0.1 });

const boot = document.getElementById('boot');
if (!reducedMotion) {
  boot.hidden = false;
  const finishBoot = () => {
    if (boot.classList.contains('done')) return;
    const focusWasInBoot = boot.contains(document.activeElement);
    boot.classList.add('done');
    boot.inert = true;
    if (focusWasInBoot) document.querySelector('.tab-btn.active').focus();
    setTimeout(() => { boot.hidden = true; }, 850);
  };
  document.getElementById('boot-skip').addEventListener('click', finishBoot);
  setTimeout(finishBoot, 1850);
}

// Header Pill Positioning
const pill = document.getElementById('pill');
const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));

function movePill(btn) {
  if (!btn || !pill) return;
  pill.style.width = `${btn.offsetWidth}px`;
  pill.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
}

window.addEventListener('resize', () => {
  const activeBtn = document.querySelector('.tab-btn.active');
  movePill(activeBtn);
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    movePill(document.querySelector('.tab-btn.active'));
  });
}

// Read the URL on load and when navigating browser history.
let currentTab;
function applyRoute() {
  const hash = location.hash.slice(1);
  const button = tabBtns.find((tab) => tab.dataset.tab === hash) || tabBtns[0];
  const nextTab = button.dataset.tab;
  if (nextTab === currentTab) return;

  currentTab = nextTab;
  const view = document.getElementById(`v-${currentTab}`);
  document.querySelectorAll('.view').forEach((section) => section.classList.toggle('active', section === view));
  tabBtns.forEach((tab) => {
    tab.classList.toggle('active', tab === button);
    if (tab === button) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });
  movePill(button);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (!reducedMotion) revealViewWords(view);
}

function navigate(tab) {
  const id = `#${tab}`;
  if (location.hash !== id) history.pushState(null, '', id);
  const changed = currentTab !== tab;
  applyRoute();
  if (!changed) window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
}

tabBtns.forEach((button) => button.addEventListener('click', () => navigate(button.dataset.tab)));
document.querySelectorAll('[data-nav]').forEach((control) => {
  control.addEventListener('click', () => navigate(control.dataset.nav));
});
window.addEventListener('popstate', applyRoute);
window.addEventListener('hashchange', applyRoute);
applyRoute();

// Custom Cursor & Floating Preview (Desktop)
const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const cur = document.querySelector('.cur');
const floatBox = document.getElementById('float-preview');
const floatInner = document.getElementById('float-inner');

if (isDesktop && cur) {
  let mx = -100, my = -100;
  let fx = -999, fy = -999;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cur.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    cur.classList.remove('hide');
  });

  document.addEventListener('mouseleave', () => cur.classList.add('hide'));

  const interactiveSelector = 'a, button, summary, .work-card, .prod, .idx-row';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) cur.classList.add('big');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) cur.classList.remove('big');
  });

  // Smooth floating preview follow
  let previewVisible = false;
  function tickPreview() {
    if (previewVisible && floatBox) {
      fx += (mx + 28 - fx) * 0.14;
      fy += (my - 120 - fy) * 0.14;
      floatBox.style.transform = `translate3d(${fx}px, ${fy}px, 0) scale(1)`;
    }
    requestAnimationFrame(tickPreview);
  }
  tickPreview();

  document.querySelectorAll('.idx-row[data-preview]').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      const key = row.dataset.preview;
      if (!PREVIEWS[key]) return;
      floatInner.innerHTML = PREVIEWS[key];
      floatInner.querySelectorAll('.mockup').forEach((m) => (m.dataset.scene = key)); mountScenes(floatInner);
      fx = mx + 28;
      fy = my - 120;
      previewVisible = true;
      floatBox.classList.add('show');
      animate(floatBox, { opacity: [0, 1] }, { duration: 0.22 });
    });

    row.addEventListener('mouseleave', () => {
      previewVisible = false;
      floatBox.classList.remove('show');
      floatBox.style.opacity = '0';
    });
  });
}

// 3D Coin Tilt on mousemove
const coinbox = document.getElementById('coinbox');
const coinTilt = document.getElementById('coin-tilt');
if (isDesktop && !reducedMotion && coinbox && coinTilt) {
  coinbox.addEventListener('mousemove', (e) => {
    const rect = coinbox.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    coinTilt.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 24}deg)`;
  });
  coinbox.addEventListener('mouseleave', () => {
    coinTilt.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// Copy @E1loy button
const copyBtn = document.getElementById('copy-tg');
const copyVal = document.getElementById('copy-tg-val');
if (copyBtn && copyVal) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('@E1loy');
      copyVal.textContent = 'Скопійовано ✓';
      setTimeout(() => {
        copyVal.textContent = '@E1loy';
      }, 2200);
    } catch {
      copyVal.textContent = '@E1loy';
    }
  });
}

// Back to top
document.getElementById('to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
