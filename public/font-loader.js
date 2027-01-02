/*
 * CSP-safe async stylesheet activation. Prevents render-blocking fonts.
 * Google Analytics is loaded by src/utils/analytics.ts, only after consent.
 */
(function () {
  function activateAsyncStyles() {
    var links = document.querySelectorAll('link[data-async-css]');
    for (var i = 0; i < links.length; i += 1) {
      links[i].media = 'all';
    }
  }

  if (document.readyState === 'complete') {
    setTimeout(activateAsyncStyles, 120);
  } else {
    window.addEventListener(
      'load',
      function () {
        setTimeout(activateAsyncStyles, 120);
      },
      { once: true }
    );
  }
})();
