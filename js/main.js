/* ═══ Boqaee Marble — UI (bilingüe HE/EN) ═══ */
(function () {
  'use strict';

  /* ── Idioma de la página + textos de UI ── */
  var isEN = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var lang = isEN ? 'en' : 'he';
  var IMG_BASE = window.IMG_BASE || ''; // la página /en/ define '../'
  var TXT = isEN ? {
    menuOpen: 'Open menu', menuClose: 'Close menu',
    zoom: 'Enlarge image: ',
    attrColor: 'Color', attrThick: 'Thickness',
    cta: 'Request a quote',
    exclusiveRibbon: 'Exclusive of the Month',
    countAll: function (n) { return n + ' products in the catalog'; },
    countPart: function (s, t) { return 'Showing ' + s + ' of ' + t; },
    waStone: function (s) { return 'Hi! I’d love to get a quote for "' + s.name + '" (' + label('type', s.type) + ', ' + label('style', s.style) + ', ' + label('color', s.color) + ') from your website.'; },
    mm: 'mm', cm: 'cm'
  } : {
    menuOpen: 'פתיחת תפריט', menuClose: 'סגירת תפריט',
    zoom: 'הגדלת תמונה: ',
    attrColor: 'צבע', attrThick: 'עובי',
    cta: 'בקשת הצעת מחיר',
    exclusiveRibbon: 'בלעדי החודש',
    countAll: function (n) { return n + ' מוצרים בקטלוג'; },
    countPart: function (s, t) { return 'מציג ' + s + ' מתוך ' + t; },
    waStone: function (s) { return 'היי, אשמח לקבל הצעת מחיר עבור "' + s.name + '" (' + label('type', s.type) + ', ' + label('style', s.style) + ', ' + label('color', s.color) + ') מהאתר שלכם.'; },
    mm: 'מ״מ', cm: 'ס״מ'
  };

  /* ── Año del footer (independiente de data.js) ── */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Menú móvil (independiente de data.js) ── */
  var burger = document.querySelector('.nav-burger');
  var mobileNav = document.querySelector('.nav-mobile');
  if (burger && mobileNav) {
    var setMenu = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? TXT.menuClose : TXT.menuOpen);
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

  /* ── Lightbox (galería de proyectos — fotos reales) ── */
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
    img.setAttribute('aria-label', TXT.zoom + getCaption());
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
  if (typeof PHONE === 'undefined' || typeof WA_DEFAULT_MSG === 'undefined') {
    return; // data.js ausente o roto: el resto de la página sigue funcionando
  }

  var waBase = 'https://wa.me/' + PHONE + '?text=';
  var waDefault = (isEN && typeof WA_DEFAULT_MSG_EN !== 'undefined') ? WA_DEFAULT_MSG_EN : WA_DEFAULT_MSG;

  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = waBase + encodeURIComponent(waDefault);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  function label(dict, code) {
    if (typeof LABELS === 'undefined' || !LABELS[dict] || !LABELS[dict][code]) return code;
    return LABELS[dict][code][lang] || code;
  }

  function formatThickness(n, unit) {
    return n + ' ' + (unit === 'cm' ? TXT.cm : TXT.mm);
  }

  /* ── Catálogo filtrable ── */
  if (typeof CATALOG === 'undefined') return;

  var grid = document.getElementById('catalog-grid');
  var emptyEl = document.getElementById('catalog-empty');
  var countEl = document.getElementById('f-count');
  var clearBtn = document.getElementById('f-clear');
  var loadMoreWrap = document.getElementById('load-more-wrap');
  var loadMoreBtn = document.getElementById('load-more');
  var selects = {
    type: document.getElementById('f-type'),
    style: document.getElementById('f-style'),
    color: document.getElementById('f-color'),
    thickness: document.getElementById('f-thick')
  };
  if (!grid || !emptyEl || !countEl || !clearBtn) return;

  var PAGE_SIZE = 24;
  var visibleCount = PAGE_SIZE;

  var STYLE_ORDER = ['marble', 'stone', 'concrete', 'onyx', 'wood', 'solid'];

  function thicknessKeys(s) {
    return (s.thickness || []).map(function (n) { return n + s.unit; });
  }

  function uniques(key) {
    if (key === 'thickness') {
      var seen = {}; var list = [];
      CATALOG.forEach(function (s) {
        (s.thickness || []).forEach(function (n) {
          var k = n + s.unit;
          if (!seen[k]) { seen[k] = true; list.push({ value: k, n: n, unit: s.unit }); }
        });
      });
      list.sort(function (a, b) { return a.unit === b.unit ? a.n - b.n : a.unit.localeCompare(b.unit); });
      return list.map(function (t) { return { value: t.value, text: formatThickness(t.n, t.unit) }; });
    }
    if (key === 'style') {
      var present = [];
      CATALOG.forEach(function (s) { if (s.style && present.indexOf(s.style) === -1) present.push(s.style); });
      return STYLE_ORDER.filter(function (v) { return present.indexOf(v) !== -1; })
        .map(function (v) { return { value: v, text: label('style', v) }; });
    }
    var set = [];
    CATALOG.forEach(function (s) { if (s[key] && set.indexOf(s[key]) === -1) set.push(s[key]); });
    return set.map(function (v) {
      return { value: v, text: label(key, v) };
    });
  }

  Object.keys(selects).forEach(function (key) {
    var sel = selects[key];
    if (!sel) return;
    uniques(key).forEach(function (item) {
      var opt = document.createElement('option');
      opt.value = item.value;
      opt.textContent = item.text;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', renderReset);
  });

  function clearFilters() {
    Object.keys(selects).forEach(function (k) { if (selects[k]) selects[k].value = ''; });
    renderReset();
  }
  clearBtn.addEventListener('click', clearFilters);
  var emptyReset = document.getElementById('empty-reset');
  if (emptyReset) emptyReset.addEventListener('click', clearFilters);

  function stoneCard(s) {
    var card = document.createElement('article');
    card.className = 'stone-card';

    var media = document.createElement('div');
    media.className = 'stone-media swatch-' + s.color; // swatch = color de respaldo mientras carga / si falla la foto
    if (s.img) {
      var img = document.createElement('img');
      img.src = IMG_BASE + s.img;
      img.loading = 'lazy';
      img.alt = s.name + ', ' + label('color', s.color);
      makeZoomable(img, function () { return IMG_BASE + s.img; }, function () { return s.name; });
      media.appendChild(img);
    }
    var badge = document.createElement('span');
    badge.className = 'stone-badge';
    badge.textContent = label('type', s.type);
    var styleBadge = document.createElement('span');
    styleBadge.className = 'stone-badge stone-badge-style';
    styleBadge.textContent = label('style', s.style);
    media.appendChild(badge);
    media.appendChild(styleBadge);

    var body = document.createElement('div');
    body.className = 'stone-body';
    var h = document.createElement('h3');
    h.textContent = s.name;

    var attrs = document.createElement('div');
    attrs.className = 'stone-attrs';
    var thickTxt = thicknessKeys(s).length ? s.thickness.map(function (n) { return formatThickness(n, s.unit); }).join(' / ') : '';
    [[TXT.attrColor, label('color', s.color)], [TXT.attrThick, thickTxt]].forEach(function (pair) {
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
    cta.href = waBase + encodeURIComponent(TXT.waStone(s));
    cta.textContent = TXT.cta;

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
      style: selects.style ? selects.style.value : '',
      color: selects.color ? selects.color.value : '',
      thickness: selects.thickness ? selects.thickness.value : ''
    };
    var list = CATALOG.filter(function (s) {
      if (f.type && s.type !== f.type) return false;
      if (f.style && s.style !== f.style) return false;
      if (f.color && s.color !== f.color) return false;
      if (f.thickness && thicknessKeys(s).indexOf(f.thickness) === -1) return false;
      return true;
    });

    var shown = list.slice(0, visibleCount);

    grid.innerHTML = '';
    shown.forEach(function (s) { grid.appendChild(stoneCard(s)); });
    emptyEl.hidden = list.length > 0;
    countEl.textContent = shown.length === CATALOG.length
      ? TXT.countAll(shown.length)
      : TXT.countPart(shown.length, list.length);
    if (loadMoreWrap) loadMoreWrap.hidden = shown.length >= list.length;
  }

  function renderReset() { visibleCount = PAGE_SIZE; render(); }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      visibleCount += PAGE_SIZE;
      render();
    });
  }

  renderReset();

  /* ── Sección "Destacados" + "Exclusivo del mes" ── */
  var featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    CATALOG.filter(function (s) { return s.featured; })
      .forEach(function (s) { featuredGrid.appendChild(stoneCard(s)); });
  }

  var exclusiveBanner = document.getElementById('exclusive-banner');
  var exclusiveStone = CATALOG.filter(function (s) { return s.exclusive; })[0];
  if (exclusiveBanner && exclusiveStone) {
    var s = exclusiveStone;
    var img = document.createElement('img');
    img.className = 'exclusive-bg';
    img.src = IMG_BASE + s.img;
    img.loading = 'lazy';
    img.alt = s.name + ', ' + label('color', s.color);
    makeZoomable(img, function () { return IMG_BASE + s.img; }, function () { return s.name; });

    var veil = document.createElement('div');
    veil.className = 'exclusive-veil';

    var content = document.createElement('div');
    content.className = 'exclusive-content';

    var ribbon = document.createElement('span');
    ribbon.className = 'exclusive-ribbon';
    ribbon.textContent = TXT.exclusiveRibbon;

    var h = document.createElement('h3');
    h.textContent = s.name;

    var meta = document.createElement('p');
    meta.className = 'exclusive-meta';
    meta.textContent = label('type', s.type) + ' · ' + label('style', s.style) + ' · ' + label('color', s.color);

    var cta = document.createElement('a');
    cta.className = 'btn btn-gold';
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.href = waBase + encodeURIComponent(TXT.waStone(s));
    cta.textContent = TXT.cta;

    content.appendChild(ribbon);
    content.appendChild(h);
    content.appendChild(meta);
    content.appendChild(cta);
    exclusiveBanner.appendChild(img);
    exclusiveBanner.appendChild(veil);
    exclusiveBanner.appendChild(content);
  }
})();
