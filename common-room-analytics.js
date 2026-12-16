(function () {
  if (typeof window === 'undefined') return;
  if (typeof window.signals !== 'undefined') return;
  window.signals = Object.assign(
    [],
    { _opts: { apiHost: 'https://api.cr-proxy.com' } },
    ['page', 'identify', 'form'].reduce(function (acc, method) {
      acc[method] = function () {
        signals.push([method, arguments]);
        return signals;
      };
      return acc;
    }, {})
  );

  var load = function () {
    var script = document.createElement('script');
    script.src = 'https://cdn.cr-proxy.com/v1/site/490c2ca5-fc40-4750-bfa5-6194ac5883a6/signals.js';
    script.async = true;
    document.head.appendChild(script);
  };

  var tries = 0;
  var poll = setInterval(function () {
    var store = window.c15tStore;
    if (!store) {
      if (++tries > 300) clearInterval(poll);
      return;
    }
    clearInterval(poll);
    if (store.getState().consents.marketing) return load();
    var unsubscribe = store.subscribe(function (state) {
      if (!state.consents.marketing) return;
      unsubscribe();
      load();
    });
  }, 100);
})();
