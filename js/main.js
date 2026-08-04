/* ═══ Boqaee Marble — UI ═══ */
(function () {
  'use strict';

  /* ── Año del footer (independiente de data.js) ── */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Menú móvil (independiente de data.js) ── */
  var burger = document.querySelector('.nav-burger');
  var mobileNav = document.querySelector('.nav-mobile');
  if (burger && mobileNav) {
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
      mobileNav.hidden = !open;
      mobileNav.classList.toggle('open', open);
    };
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  /* ── Lightbox (independiente de data.js) ── */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-caption');
  var lightboxOk = lb && lbImg && typeof lb.showModal === 'function';

  function openLightbox(src, caption) {
    if (!lightboxOk) { window.open(src, '_blank', 'noopener'); return; }
    lbImg.src = src;
    lbImg.alt = caption || '';
    lbCap.textContent = caption || '';
    document.body.classList.add('lb-open');
    lb.showModal();
  }

  if (lightboxOk) {
    var unlockScroll = function () { document.body.classList.remove('lb-open'); };
    lb.addEventListener('close', unlockScroll);
    /* algunos motores no disparan 'close' — vigilamos el atributo open */
    new MutationObserver(function () { if (!lb.open) unlockScroll(); })
      .observe(lb, { attributes: true, attributeFilter: ['open'] });
    lb.querySelector('.lb-close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }

  /* Hace una imagen ampliable con ratón Y teclado (WCAG 2.1.1) */
  function makeZoomable(img, getSrc, getCaption) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'הגדלת תמונה: ' + getCaption());
    var activate = function () { openLightbox(getSrc(), getCaption()); };
    img.addEventListener('click', activate);
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
    });
  }

  document.querySelectorAll('.g-item img').forEach(function (img) {
    makeZoomable(img, function () { return img.src; }, function () { return img.alt; });
  });

  /* ── Catálogo + WhatsApp (requieren data.js) ── */
  if (typeof PHONE === 'undefined' || typeof CATALOG === 'undefined' || typeof WA_DEFAULT_MSG === 'undefined') {
    return; // data.js ausente o roto: el resto de la página sigue funcionando
  }

  var waBase = 'https://wa.me/' + PHONE + '?text=';

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waBase + encodeURIComponent(WA_DEFAULT_MSG);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  var grid = document.getElementById('catalog-grid');
  var emptyEl = document.getElementById('catalog-empty');
  var countEl = document.getElementById('f-count');
  var clearBtn = document.getElementById('f-clear');
  var selects = {
    type: document.getElementById('f-type'),
    color: document.getElementById('f-color'),
    brand: document.getElementById('f-brand'),
    thickness: document.getElementById('f-thick')
  };
  if (!grid || !emptyEl || !countEl || !clearBtn) return;

  function thicknessList(s) { return Array.isArray(s.thickness) ? s.thickness : []; }

  function uniques(key) {
    var set = [];
    CATALOG.forEach(function (s) {
      var vals = key === 'thickness' ? thicknessList(s) : [s[key]];
      vals.forEach(function (v) { if (v && set.indexOf(v) === -1) set.push(v); });
    });
    if (key === 'thickness') {
      set.sort(function (a, b) { return parseFloat(a) - parseFloat(b); });
    }
    return set;
  }

  Object.keys(selects).forEach(function (key) {
    var sel = selects[key];
    if (!sel) return;
    uniques(key).forEach(function (v) {
      var opt = document.createElement('option');
      opt.value = v;
      opt.textContent = v;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', render);
  });

  function clearFilters() {
    Object.keys(selects).forEach(function (k) { if (selects[k]) selects[k].value = ''; });
    render();
  }
  clearBtn.addEventListener('click', clearFilters);
  var emptyReset = document.getElementById('empty-reset');
  if (emptyReset) emptyReset.addEventListener('click', clearFilters);

  function stoneCard(s) {
    var th = thicknessList(s);
    var card = document.createElement('article');
    card.className = 'stone-card';

    var media = document.createElement('div');
    media.className = 'stone-media';
    var img = document.createElement('img');
    img.src = s.img;
    img.alt = s.name + ' — ' + s.type + ' בצבע ' + s.color;
    img.loading = 'lazy';
    makeZoomable(img, function () { return s.img; }, function () { return s.name; });
    var badge = document.createElement('span');
    badge.className = 'stone-badge';
    badge.textContent = s.type;
    media.appendChild(img);
    media.appendChild(badge);

    var body = document.createElement('div');
    body.className = 'stone-body';
    var h = document.createElement('h3');
    h.textContent = s.name;

    var attrs = document.createElement('div');
    attrs.className = 'stone-attrs';
    [['צבע', s.color], ['מותג', s.brand], ['עובי', th.join(' / ')]].forEach(function (pair) {
      if (!pair[1]) return;
      var a = document.createElement('span');
      a.className = 'attr';
      a.textContent = pair[0] + ': ' + pair[1];
      attrs.appendChild(a);
    });

    var cta = document.createElement('a');
    cta.className = 'stone-cta';
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.href = waBase + encodeURIComponent(
      'היי, אשמח לקבל הצעת מחיר עבור "' + s.name + '" (' + s.type + ', ' + s.color + ') מהאתר שלכם.'
    );
    cta.textContent = 'בקשת הצעת מחיר';

    body.appendChild(h);
    body.appendChild(attrs);
    body.appendChild(cta);
    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  function render() {
    var f = {
      type: selects.type ? selects.type.value : '',
      color: selects.color ? selects.color.value : '',
      brand: selects.brand ? selects.brand.value : '',
      thickness: selects.thickness ? selects.thickness.value : ''
    };
    var list = CATALOG.filter(function (s) {
      if (f.type && s.type !== f.type) return false;
      if (f.color && s.color !== f.color) return false;
      if (f.brand && s.brand !== f.brand) return false;
      if (f.thickness && thicknessList(s).indexOf(f.thickness) === -1) return false;
      return true;
    });

    grid.innerHTML = '';
    list.forEach(function (s) { grid.appendChild(stoneCard(s)); });
    emptyEl.hidden = list.length > 0;
    countEl.textContent = list.length === CATALOG.length
      ? list.length + ' אבנים בקטלוג'
      : 'מציג ' + list.length + ' מתוך ' + CATALOG.length;
  }

  render();
})();
