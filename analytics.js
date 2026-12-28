(function () {
  'use strict';

  var CONSENT_KEY = 'yahyaCookieConsent';
  var CONFIG = window.YAHYA_ANALYTICS_CONFIG || {};
  var counterId = String(CONFIG.yandexMetrikaId || '').trim();
  var metrikaLoaded = false;
  var banner = null;
  var stylesInjected = false;

  function readConsent() {
    try { return localStorage.getItem(CONSENT_KEY) || ''; } catch (e) { return ''; }
  }

  function saveConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  function injectStyles() {
    if (stylesInjected) return;
    stylesInjected = true;
    var style = document.createElement('style');
    style.id = 'yahya-cookie-style';
    style.textContent =
      '.yahya-cookie-banner{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));z-index:1000;width:calc(100% - 24px);max-width:520px;box-sizing:border-box;background:#0b2118;color:#f4f1ea;border:1px solid rgba(233,195,117,.38);border-radius:18px;padding:14px 16px;box-shadow:0 16px 40px rgba(0,0,0,.55);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,sans-serif;font-size:13.5px;line-height:1.5;}' +
      '.yahya-cookie-banner p{margin:0 0 10px;color:#f4f1ea;}' +
      '.yahya-cookie-banner a{color:#e9c375;text-decoration:underline;text-underline-offset:2px;}' +
      '.yahya-cookie-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;}' +
      '.yahya-cookie-banner button{border-radius:999px;font:inherit;font-size:13px;font-weight:600;padding:8px 16px;cursor:pointer;border:1px solid rgba(233,195,117,.45);background:transparent;color:#e9c375;}' +
      '.yahya-cookie-banner button.yahya-cookie-accept{background:#e9c375;border-color:#e9c375;color:#1d1608;}';
    (document.head || document.documentElement).appendChild(style);
  }

  function hasBottomBar() {
    var ids = ['tabbar', 'socialTabbar'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (!el || el.hidden) continue;
      var style = window.getComputedStyle ? window.getComputedStyle(el) : null;
      if (!style || style.display !== 'none') return true;
    }
    return false;
  }

  function positionBanner() {
    if (!banner) return;
    banner.style.bottom = hasBottomBar()
      ? 'calc(88px + env(safe-area-inset-bottom))'
      : 'calc(12px + env(safe-area-inset-bottom))';
  }

  function hideBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function loadMetrika() {
    if (metrikaLoaded || !counterId || readConsent() !== 'accepted') return;
    metrikaLoaded = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) return;
      }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    try {
      window.ym(counterId, 'init', {
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: false,
        ecommerce: false,
        trackHash: false
      });
    } catch (e) {}
  }

  function trackGoal(name, params) {
    if (readConsent() !== 'accepted' || !counterId) return;
    if (typeof window.ym !== 'function') return;
    try { window.ym(counterId, 'reachGoal', name, params || {}); } catch (e) {}
  }

  function showBanner() {
    if (banner || readConsent()) return;
    injectStyles();
    banner = document.createElement('div');
    banner.className = 'yahya-cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Уведомление об использовании cookie');
    banner.innerHTML =
      '<p>Мы используем cookie и Яндекс Метрику, чтобы понимать, как пользуются сайтом. Нажимая «Принять», вы соглашаетесь с <a href="privacy.html" target="_blank" rel="noopener">Политикой конфиденциальности</a>.</p>' +
      '<div class="yahya-cookie-actions">' +
        '<button type="button" class="yahya-cookie-accept">Принять</button>' +
        '<button type="button" class="yahya-cookie-decline">Отклонить</button>' +
      '</div>';
    document.body.appendChild(banner);
    positionBanner();
    var accept = banner.querySelector('.yahya-cookie-accept');
    if (accept) {
      accept.addEventListener('click', function () {
        saveConsent('accepted');
        hideBanner();
        loadMetrika();
      });
    }
    var decline = banner.querySelector('.yahya-cookie-decline');
    if (decline) {
      decline.addEventListener('click', function () {
        saveConsent('declined');
        hideBanner();
      });
    }
  }

  window.YahyaAnalytics = {
    goal: trackGoal,
    openCookieSettings: function () {
      try { localStorage.removeItem(CONSENT_KEY); } catch (e) {}
      if (metrikaLoaded) {
        location.reload();
        return;
      }
      hideBanner();
      showBanner();
    }
  };

  document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-cookie-settings]') : null;
    if (!t) return;
    ev.preventDefault();
    window.YahyaAnalytics.openCookieSettings();
  });

  function init() {
    var consent = readConsent();
    if (consent === 'accepted') loadMetrika();
    else if (!consent) showBanner();
    var socialTabbar = document.getElementById('socialTabbar');
    if (socialTabbar && window.MutationObserver) {
      var observer = new MutationObserver(positionBanner);
      observer.observe(socialTabbar, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    }
    window.addEventListener('resize', positionBanner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
