(function () {
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  function effective() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function label() {
    if (!btn) return;
    var dark = effective() === 'dark';
    btn.textContent = dark ? 'Light mode' : 'Dark mode';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  if (btn) {
    btn.addEventListener('click', function () {
      var next = effective() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('cw2-theme', next); } catch (e) {}
      label();
    });
  }
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', label);
  }
  label();

  // Sources filter
  var q = document.getElementById('src-q');
  if (q) {
    var sec = document.getElementById('src-section');
    var st = document.getElementById('src-status');
    var rows = Array.prototype.slice.call(document.querySelectorAll('#sources-table tbody tr'));
    var count = document.getElementById('src-count');
    function apply() {
      var text = q.value.trim().toLowerCase();
      var s = sec.value, v = st.value, n = 0;
      rows.forEach(function (r) {
        var ok = (!text || r.textContent.toLowerCase().indexOf(text) !== -1)
          && (!s || r.getAttribute('data-section') === s)
          && (!v || r.getAttribute('data-status') === v);
        r.hidden = !ok;
        if (ok) n++;
      });
      if (count) count.textContent = n + ' of ' + rows.length + ' sources shown';
    }
    q.addEventListener('input', apply);
    sec.addEventListener('change', apply);
    st.addEventListener('change', apply);
    apply();
  }
})();
