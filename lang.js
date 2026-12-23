(function () {
  var saved = null;
  try { saved = localStorage.getItem('bfg_lang'); } catch (e) { }
  var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  var l = saved || (nav === 'pl' ? 'pl' : 'en');
  document.documentElement.setAttribute('data-l', l);
  document.documentElement.lang = l;
  window.setLang = function (x) {
    document.documentElement.setAttribute('data-l', x);
    document.documentElement.lang = x;
    try { localStorage.setItem('bfg_lang', x); } catch (e) { }
  };
})();
