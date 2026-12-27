(function () {
  const STORAGE_KEY = 'e1loy_lang';
  const SUPPORTED = ['ru', 'uk', 'en'];

  const CURRENCIES = {
    ru: {
      code: 'RUB',
      symbol: '₽',
      locale: 'ru-RU',
      rate: 2.2,
      label: 'RU · ₽',
      format(uah) {
        const raw = Number(uah) * this.rate;
        let val;
        if (raw >= 2000) val = Math.round(raw / 100) * 100;
        else if (raw >= 500) val = Math.round(raw / 50) * 50;
        else val = Math.round(raw / 10) * 10;
        return val.toLocaleString('ru-RU') + '\u00a0₽';
      }
    },
    uk: {
      code: 'UAH',
      symbol: 'грн',
      locale: 'uk-UA',
      rate: 1,
      label: 'UA · ₴',
      format(uah) {
        return Math.round(Number(uah)).toLocaleString('uk-UA') + '\u00a0грн';
      }
    },
    en: {
      code: 'USD',
      symbol: '$',
      locale: 'en-US',
      rate: 0.024,
      label: 'EN · $',
      format(uah) {
        const raw = Number(uah) * this.rate;
        let val;
        if (raw >= 50) val = Math.round(raw / 5) * 5;
        else if (raw >= 10) val = Math.round(raw);
        else val = Math.max(0.5, Math.round(raw * 2) / 2);
        const formatted = Number.isInteger(val)
          ? val.toLocaleString('en-US')
          : val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return '$' + formatted;
      }
    }
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return 'ru';
  }

  let currentLang = getSavedLang();
  let pageDict = null;

  function t(key, fallback) {
    if (!pageDict) return fallback !== undefined ? fallback : key;
    const dict = pageDict[currentLang] || pageDict.ru || {};
    if (key in dict) return dict[key];
    return fallback !== undefined ? fallback : key;
  }

  function formatPrice(uah, prefixKey) {
    const num = (CURRENCIES[currentLang] || CURRENCIES.ru).format(uah);
    if (prefixKey === 'from') {
      return (currentLang === 'ru' ? 'от ' : currentLang === 'uk' ? 'від ' : 'from ') + num;
    }
    return num;
  }

  function updateDomPrices() {
    document.querySelectorAll('[data-uah]').forEach((el) => {
      const uah = el.getAttribute('data-uah');
      const prefix = el.getAttribute('data-price-prefix');
      el.textContent = formatPrice(uah, prefix);
    });
  }

  function updateDomTranslations() {
    document.documentElement.lang = currentLang;
    if (pageDict) {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        const val = t(key);
        if (val !== key) el.textContent = val;
      });
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        const val = t(key);
        if (val !== key) el.innerHTML = val;
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        const val = t(key);
        if (val !== key) el.setAttribute('placeholder', val);
      });
      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria');
        const val = t(key);
        if (val !== key) el.setAttribute('aria-label', val);
      });
      document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.getAttribute('data-i18n-alt');
        const val = t(key);
        if (val !== key) el.setAttribute('alt', val);
      });
      document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        const val = t(key);
        if (val !== key) el.setAttribute('title', val);
      });
      const titleVal = t('__title');
      if (titleVal !== '__title') document.title = titleVal;
      const descEl = document.querySelector('meta[name="description"]');
      const descVal = t('__desc');
      if (descEl && descVal !== '__desc') descEl.setAttribute('content', descVal);
    }
    updateDomPrices();
    syncSwitchers();
  }

  function syncSwitchers() {
    document.querySelectorAll('.lang-switch').forEach((wrap) => {
      wrap.querySelectorAll('button[data-lang]').forEach((btn) => {
        const active = btn.getAttribute('data-lang') === currentLang;
        btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('active', active);
      });
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    updateDomTranslations();
    window.dispatchEvent(new CustomEvent('e1loy:langchange', { detail: { lang, currency: CURRENCIES[lang] } }));
  }

  function createSwitcher(extraClass) {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switch' + (extraClass ? ' ' + extraClass : '');
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', currentLang === 'en' ? 'Language and currency' : currentLang === 'uk' ? 'Мова та валюта' : 'Язык и валюта');
    const labels = { ru: 'RU', uk: 'UA', en: 'EN' };
    const hints = { ru: 'Русский · ₽ (RUB)', uk: 'Українська · ₴ (UAH)', en: 'English · $ (USD)' };
    SUPPORTED.forEach((code) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-lang', code);
      btn.setAttribute('title', hints[code]);
      btn.textContent = labels[code];
      btn.setAttribute('aria-pressed', String(code === currentLang));
      if (code === currentLang) btn.classList.add('active');
      btn.addEventListener('click', () => setLang(code));
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function mountSwitcher(selector, options) {
    const host = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!host) return null;
    if (host.querySelector('.lang-switch')) return host.querySelector('.lang-switch');
    const el = createSwitcher(options?.className || '');
    if (options?.before) {
      const ref = host.querySelector(options.before);
      if (ref) host.insertBefore(el, ref);
      else host.appendChild(el);
    } else if (options?.prepend) {
      host.prepend(el);
    } else {
      host.appendChild(el);
    }
    return el;
  }

  function init(dict, options) {
    pageDict = dict || null;
    if (options && options.mount) {
      mountSwitcher(options.mount, options);
    }
    updateDomTranslations();
    window.dispatchEvent(new CustomEvent('e1loy:langchange', { detail: { lang: currentLang, currency: CURRENCIES[currentLang] } }));
  }

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue && SUPPORTED.includes(e.newValue) && e.newValue !== currentLang) {
      currentLang = e.newValue;
      updateDomTranslations();
      window.dispatchEvent(new CustomEvent('e1loy:langchange', { detail: { lang: currentLang, currency: CURRENCIES[currentLang] } }));
    }
  });

  window.E1loyI18n = {
    get lang() { return currentLang; },
    get currency() { return CURRENCIES[currentLang]; },
    CURRENCIES,
    t,
    formatPrice,
    setLang,
    init,
    mountSwitcher,
    updateDomPrices,
    updateDomTranslations
  };

  // Set html lang immediately to avoid flash
  document.documentElement.lang = currentLang;
})();
