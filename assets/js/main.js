(function () {
  'use strict';
  var root = document.documentElement;

  /* ----- Mode terang/gelap ----- */
  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('kb-theme', next); } catch (e) {}
    });
  }

  /* ----- Menu mobile ----- */
  var menuBtn = document.getElementById('menu-btn');
  var overlay = document.getElementById('overlay');
  function closeMenu() {
    document.body.classList.remove('nav-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }
  if (overlay) overlay.addEventListener('click', closeMenu);

  /* ----- Daftar isi + tautan jangkar ----- */
  var prose = document.querySelector('.doc-main .prose');
  var tocBox = document.getElementById('toc');
  var tocList = document.getElementById('toc-list');
  if (prose) {
    var heads = [].slice.call(prose.querySelectorAll('h2[id], h3[id]'));
    var links = {};

    if (tocBox && tocList && heads.length > 1) {
      heads.forEach(function (h) {
        var li = document.createElement('li');
        if (h.tagName === 'H3') li.className = 'lvl3';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
        links[h.id] = a;
      });
      tocBox.hidden = false;

      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
              if (links[e.target.id]) links[e.target.id].classList.add('active');
            }
          });
        }, { rootMargin: '-80px 0px -70% 0px' });
        heads.forEach(function (h) { io.observe(h); });
      }
    }

    heads.forEach(function (h) {
      var a = document.createElement('a');
      a.className = 'anchor';
      a.href = '#' + h.id;
      a.setAttribute('aria-label', 'Tautan ke bagian ini');
      a.textContent = '#';
      h.appendChild(a);
    });
  }

  /* ----- Tombol salin kode ----- */
  [].forEach.call(document.querySelectorAll('.highlighter-rouge'), function (box) {
    var pre = box.querySelector('pre');
    if (!pre || !navigator.clipboard) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Salin';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.innerText).then(function () {
        btn.textContent = 'Tersalin!';
        setTimeout(function () { btn.textContent = 'Salin'; }, 1500);
      });
    });
    box.appendChild(btn);
  });

  /* ----- Pencarian ----- */
  var input = document.getElementById('search-input');
  var panel = document.getElementById('search-results');
  if (!input || !panel) return;

  var data = null, loading = null, active = -1;

  function load() {
    if (data) return Promise.resolve(data);
    if (!loading) {
      loading = fetch(input.getAttribute('data-index'))
        .then(function (r) { return r.json(); })
        .then(function (d) { data = d; return d; })
        .catch(function () { loading = null; return []; });
    }
    return loading;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  function mark(raw, terms) {
    if (!terms.length) return esc(raw);
    var re = new RegExp('(' + terms.map(escRe).join('|') + ')', 'gi');
    return raw.split(re).map(function (part, i) {
      return i % 2 === 1 ? '<mark>' + esc(part) + '</mark>' : esc(part);
    }).join('');
  }

  function score(doc, terms) {
    var t = doc.title.toLowerCase(), x = doc.text.toLowerCase(), s = 0;
    for (var i = 0; i < terms.length; i++) {
      var inT = t.indexOf(terms[i]) > -1, inX = x.indexOf(terms[i]) > -1;
      if (!inT && !inX) return 0;
      s += (inT ? 10 : 0) + (inX ? 2 : 0);
    }
    return s;
  }

  function snippet(doc, terms) {
    var x = doc.text, lower = x.toLowerCase(), idx = -1;
    for (var i = 0; i < terms.length && idx < 0; i++) idx = lower.indexOf(terms[i]);
    if (idx < 0) return x.substr(0, 140) + (x.length > 140 ? '…' : '');
    var start = Math.max(0, idx - 60);
    return (start > 0 ? '…' : '') + x.substr(start, 160) + (start + 160 < x.length ? '…' : '');
  }

  function render(list, terms) {
    if (!list.length) {
      panel.innerHTML = '<div class="no-result">Tidak ada hasil.</div>';
    } else {
      panel.innerHTML = list.map(function (r) {
        return '<a class="result" role="option" href="' + esc(r.url) + '">' +
          '<span class="r-title">' + mark(r.title, terms) + '</span>' +
          '<span class="r-sec">' + esc(r.section) + '</span>' +
          '<span class="r-snip">' + mark(r.snip, terms) + '</span></a>';
      }).join('');
    }
    panel.classList.add('open');
    active = -1;
  }

  function run() {
    var q = input.value.trim().toLowerCase();
    if (!q) { panel.classList.remove('open'); return; }
    var terms = q.split(/\s+/).filter(Boolean);
    load().then(function (docs) {
      var list = docs
        .map(function (d) { return { d: d, s: score(d, terms) }; })
        .filter(function (r) { return r.s > 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .slice(0, 8)
        .map(function (r) { return { title: r.d.title, section: r.d.section, url: r.d.url, snip: snippet(r.d, terms) }; });
      render(list, terms);
    });
  }

  function setActive(n) {
    var items = panel.querySelectorAll('a.result');
    if (!items.length) return;
    active = (n + items.length) % items.length;
    [].forEach.call(items, function (el, i) { el.classList.toggle('active', i === active); });
    items[active].scrollIntoView({ block: 'nearest' });
  }

  input.addEventListener('focus', function () { load(); if (input.value.trim()) run(); });
  input.addEventListener('input', run);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') {
      var items = panel.querySelectorAll('a.result');
      var target = items[active >= 0 ? active : 0];
      if (target) { e.preventDefault(); window.location.href = target.href; }
    } else if (e.key === 'Escape') { closeSearch(); input.blur(); }
  });

  /* Pencarian versi mobile: tombol ikon membuka kolom pencarian selebar header */
  var searchBtn = document.getElementById('search-btn');
  var searchClose = document.getElementById('search-close');
  function openSearch() { document.body.classList.add('search-open'); input.focus(); }
  function closeSearch() {
    document.body.classList.remove('search-open');
    panel.classList.remove('open');
  }
  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', function () { input.value = ''; closeSearch(); });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#search-btn')) return;
    if (!e.target.closest('.search')) closeSearch();
  });

  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      input.focus();
    }
  });
})();
