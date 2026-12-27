(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add('show'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
      setTimeout(function () { toastEl.hidden = true; }, 220);
    }, 2600);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyLink(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  var shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      var title = 'Яхья — скоро в App Store и Google Play';
      var text = 'Яхья — мусульманский помощник. Скоро в App Store и Google Play, Ин Ша Аллах.';

      function copyFallback() {
        copyLink(url).then(function (ok) {
          showToast(ok ? 'Ссылка скопирована' : 'Скопируйте ссылку из адресной строки');
        });
      }

      if (navigator.share) {
        navigator.share({ title: title, text: text, url: url }).catch(function (error) {
          if (error && error.name === 'AbortError') return;
          copyFallback();
        });
      } else {
        copyFallback();
      }
    });
  }
})();
