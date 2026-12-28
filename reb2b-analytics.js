(function (key) {
  if (typeof window === 'undefined' || window.reb2b) return;
  window.reb2b = { loaded: true };

  var load = function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://ddwl4m2hdecbv.cloudfront.net/b/' + key + '/' + key + '.js.gz';
    document.head.appendChild(s);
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
})('0OV0VHYEM96Z');
