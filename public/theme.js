// Runs before the first paint, so a saved choice never flashes the other background.
try { var t = localStorage.getItem('xemboi.theme'); if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; } catch (e) { /* private mode */ }

// While a new version is going out, an old page can ask for a script or stylesheet that is already gone, which
// leaves a blank page. Fetch the page again after a moment, at most four times in two minutes.
addEventListener('error', function (e) {
  var el = e.target;
  if (!el || (el.tagName !== 'SCRIPT' && el.tagName !== 'LINK') || !/\/assets\//.test(el.src || el.href || '') || !navigator.onLine) return;
  try {
    var now = Date.now(), seen = JSON.parse(sessionStorage.getItem('xemboi.again') || '[]').filter(function (t) { return now - t < 120000; });
    if (seen.length >= 4) return;
    sessionStorage.setItem('xemboi.again', JSON.stringify(seen.concat(now)));
    setTimeout(function () { location.reload(); }, 2500 * (seen.length + 1));
  } catch (x) { /* no storage: leave the page as it is rather than reload for ever */ }
}, true);
