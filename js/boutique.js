/* =====================================================================
   THE WORLD OF NIA CLARK — FEATURE 2: INTERACTIVE BOUTIQUE
   Builds the boutique from products.js. Checkout happens on Beacons:
   this site never processes payments and has no shopping cart.
   ===================================================================== */
(function () {
  'use strict';

  var NC = window.NC;
  var $ = NC.$, $$ = NC.$$, esc = NC.esc;
  var products = window.NIA_PRODUCTS || [];
  var categories = window.NIA_CATEGORIES || [];
  var byId = {};
  products.forEach(function (p) { byId[p.id] = p; });

  var grid = $('#product-grid');
  var filtersEl = $('#boutique-filters');
  var statusEl = $('#boutique-status');
  var dialog = $('#product-dialog');
  if (!grid || !filtersEl) return;

  var current = 'all';
  var filterToken = 0;

  function catLabel(id) {
    for (var i = 0; i < categories.length; i++) if (categories[i].id === id) return categories[i].label;
    return id;
  }
  function inCategory(p, cat) { return cat === 'all' || (p.categories || []).indexOf(cat) !== -1; }
  function primaryLabel(p) {
    if (p.type === 'bundle') return 'Bundle & Collection';
    var c = (p.categories || []).filter(function (x) { return x !== 'bundles'; })[0];
    return c ? catLabel(c) : '';
  }

  /* ---------- Buy Now: only a real, individually configured Beacons URL ---------- */
  function hasCheckout(p) { return NC.isValidUrl(p.beaconsUrl); }
  function buyHint(p) {
    return !hasCheckout(p) && NC.hints() ? '<span class="hint">BEACONS_URL_REQUIRED — set in products.js</span>' : '';
  }
  function buyHTML(p, extraClass, compact) {
    var cls = 'btn btn--primary' + (extraClass ? ' ' + extraClass : '');
    if (hasCheckout(p)) {
      return '<a class="' + cls + '" href="' + esc(p.beaconsUrl.trim()) + '" target="_blank" rel="noopener" data-buy="' + esc(p.id) + '">' +
        '<span>Buy Now</span><span class="sr-only"> — ' + esc(p.name) + ' (opens Beacons checkout in a new tab)</span></a>';
    }
    return '<button class="' + cls + '" type="button" disabled aria-disabled="true">' + (compact ? 'Coming soon' : 'Checkout coming soon') +
      '<span class="sr-only"> — checkout for ' + esc(p.name) + ' is not available yet</span></button>';
  }

  /* Bundles: value of the included products bought separately (from their own prices). */
  function savingsHTML(p) {
    if (p.type !== 'bundle' || !NC.isPrice(p.price) || !p.includes) return '';
    var total = 0;
    for (var i = 0; i < p.includes.length; i++) {
      var inc = byId[p.includes[i]];
      if (!inc || !NC.isPrice(inc.price)) return '';
      total += inc.price;
    }
    if (total <= p.price) return '';
    return '<span class="savings">Worth ' + NC.money(total) + ' separately · Save ' + NC.money(total - p.price) + '</span>';
  }

  /* ---------- Product cards ---------- */
  function cardHTML(p, i) {
    var alt = (p.previews || [])[0];
    var isBundle = p.type === 'bundle';
    var count = isBundle ? (p.includes || []).length : 0;
    return '' +
      '<article class="product-card' + (isBundle ? ' product-card--bundle' : '') + '" data-id="' + esc(p.id) + '" data-reveal="fade-up" style="--i:' + (i % 3) + '" aria-labelledby="pc-' + esc(p.id) + '">' +
        '<div class="product-card__visual">' +
          '<button class="product-card__open" type="button" data-open="' + esc(p.id) + '" aria-label="Preview ' + esc(p.name) + '">' +
            '<div class="product-card__media">' +
              NC.mediaHTML(p.cover, { className: 'media--cover', label: 'Product cover', alt: '', width: 800, height: 1000 }) +
              (alt ? NC.mediaHTML(alt, { className: 'media--alt', label: 'Listing preview', alt: '', width: 800, height: 1000 }) : '') +
            '</div>' +
          '</button>' +
          (isBundle ? '<span class="product-card__badge">' + count + ' pieces</span>' : '') +
          (alt ? '<button class="product-card__flip" type="button" aria-pressed="false" data-flip>' +
                   '<svg aria-hidden="true"><use href="#i-flip"/></svg><span class="sr-only">Show preview image for ' + esc(p.name) + '</span></button>' : '') +
        '</div>' +
        '<div class="product-card__body">' +
          '<p class="product-card__cat">' + esc(primaryLabel(p)) + '</p>' +
          '<h3 class="product-card__title" id="pc-' + esc(p.id) + '"><button type="button" data-open="' + esc(p.id) + '">' + esc(p.name) + '</button></h3>' +
          (p.tagline ? '<p class="product-card__tagline">' + esc(p.tagline) + '</p>' : '') +
          (isBundle ? '<p class="product-card__includes">Includes ' + count + ' planners' + (p.pages ? ' · ' + p.pages + ' pages' : '') + '</p>' : '') +
          '<div class="product-card__foot">' +
            '<div>' + NC.priceHTML(p.price) + savingsHTML(p) + '</div>' +
            '<div class="product-card__actions">' +
              '<button class="btn btn--ghost btn--small" type="button" data-open="' + esc(p.id) + '">Preview<span class="sr-only"> ' + esc(p.name) + '</span></button>' +
              buyHTML(p, 'btn--small', true) +
            '</div>' + buyHint(p) +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderFilters() {
    filtersEl.innerHTML = categories.map(function (c) {
      var n = products.filter(function (p) { return inCategory(p, c.id); }).length;
      return '<button class="filter" type="button" data-filter="' + esc(c.id) + '" aria-pressed="' + (c.id === current) + '">' +
        esc(c.label) + ' <span class="filter__count" aria-hidden="true">' + n + '</span><span class="sr-only">(' + n + ' items)</span></button>';
    }).join('');
  }

  function renderGrid() {
    grid.innerHTML = products.map(cardHTML).join('');
    NC.checkImages(grid);
    NC.observeReveal($$('.product-card', grid));
  }

  function announce(cat, n) {
    statusEl.textContent = 'Showing ' + n + (n === 1 ? ' piece' : ' pieces') + (cat === 'all' ? '' : ' in ' + catLabel(cat)) + '.';
  }

  /* ---------- Filtering with graceful transitions ---------- */
  function setFilter(cat) {
    if (!categories.some(function (c) { return c.id === cat; })) cat = 'all';
    if (cat === current) return Promise.resolve();
    current = cat;
    var token = ++filterToken;
    $$('.filter', filtersEl).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === cat)); });

    var cards = $$('.product-card', grid);
    var shouldShow = function (c) { return inCategory(byId[c.dataset.id], cat); };
    var count = cards.filter(shouldShow).length;
    announce(cat, count);

    if (NC.reduceMotion()) {
      cards.forEach(function (c) { c.hidden = !shouldShow(c); c.classList.add('is-visible'); });
      return Promise.resolve();
    }
    cards.forEach(function (c) { if (!c.hidden) { c.classList.remove('is-entering'); c.classList.add('is-leaving'); } });
    return NC.wait(300).then(function () {
      if (token !== filterToken) return;
      var i = 0;
      cards.forEach(function (c) {
        c.classList.remove('is-leaving', 'is-entering');
        c.hidden = !shouldShow(c);
      });
      cards.forEach(function (c) {
        if (c.hidden) return;
        c.classList.add('is-visible');
        c.style.setProperty('--i', i++);
        void c.offsetWidth; /* restart animation */
        c.classList.add('is-entering');
        c.addEventListener('animationend', function done(e) {
          if (e.target !== c) return;
          c.classList.remove('is-entering');
          c.removeEventListener('animationend', done);
        });
      });
    });
  }

  filtersEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (b) setFilter(b.dataset.filter);
  });

  grid.addEventListener('click', function (e) {
    var flip = e.target.closest('[data-flip]');
    if (flip) {
      var card = flip.closest('.product-card');
      var on = !card.classList.contains('is-alt');
      card.classList.toggle('is-alt', on);
      flip.setAttribute('aria-pressed', String(on));
      flip.querySelector('.sr-only').textContent = (on ? 'Show cover for ' : 'Show preview image for ') + byId[card.dataset.id].name;
      return;
    }
    var open = e.target.closest('[data-open]');
    if (open) openProduct(open.dataset.open, open);
  });

  /* =====================================================================
     PRODUCT PREVIEW POP-UP
     ===================================================================== */
  var gallery = [], gIndex = 0, lastFocus = null, activeId = null;
  var mainFig = $('.pdialog__main', dialog), mainImg = $('#pd-main'), thumbsEl = $('#pd-thumbs'), countEl = $('#pd-count');

  function setImage(i, instant) {
    if (!gallery.length) return;
    gIndex = (i + gallery.length) % gallery.length;
    var item = gallery[gIndex];
    var apply = function () {
      mainFig.classList.remove('is-missing');
      mainFig.setAttribute('data-label', item.label);
      mainImg.alt = item.alt;
      mainImg.src = item.src;
      NC.checkImages(mainFig);
      mainFig.classList.remove('is-swapping');
    };
    if (instant || NC.reduceMotion()) apply();
    else { mainFig.classList.add('is-swapping'); setTimeout(apply, 180); }
    $$('.pdialog__thumb', thumbsEl).forEach(function (t, k) { t.setAttribute('aria-current', String(k === gIndex)); });
    countEl.textContent = gallery.length > 1 ? (gIndex + 1) + ' / ' + gallery.length : '';
  }

  function fillDialog(p) {
    activeId = p.id;
    gallery = [{ src: p.cover, label: 'Product cover', alt: p.name + ' — cover' }].concat(
      (p.previews || []).map(function (src, k) { return { src: src, label: 'Listing preview ' + (k + 1), alt: p.name + ' — preview image ' + (k + 1) }; })
    ).filter(function (g) { return !!g.src; });

    $('#pd-cats').textContent = (p.categories || []).map(catLabel).join(' · ');
    $('#pd-title').textContent = p.name;
    $('#pd-tagline').textContent = p.tagline || '';
    $('#pd-price').innerHTML = NC.priceHTML(p.price) + savingsHTML(p);
    var fmt = $('#pd-format');
    if (fmt) fmt.textContent = [p.format, p.pages ? p.pages + ' pages' : ''].filter(Boolean).join(' · ');
    $('#pd-desc').textContent = p.description || '';

    var details = '';
    if (p.type === 'bundle' && p.includes && p.includes.length) {
      details += '<p class="pdialog__subhead">What’s inside · ' + p.includes.length + ' pieces</p><ul class="pdialog__includes">' +
        p.includes.map(function (id) {
          var inc = byId[id];
          if (!inc) return '';
          return '<li><button class="pdialog__include" type="button" data-include="' + esc(id) + '">' +
            NC.mediaHTML(inc.thumbnail || inc.cover, { className: 'is-small', label: '', alt: '', width: 88, height: 88 }) +
            '<span>' + esc(inc.name) + (inc.pages ? '<small>' + inc.pages + ' pages</small>' : '') + '</span><svg aria-hidden="true"><use href="#i-chevron"/></svg><span class="sr-only">View details</span></button></li>';
        }).join('') + '</ul>';
    }
    if (p.features && p.features.length) {
      details += '<p class="pdialog__subhead">' + (p.type === 'bundle' ? 'Also included' : 'What’s included') + '</p><ul class="pdialog__features">' +
        p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>';
    }
    $('#pd-details').innerHTML = details;
    $('#pd-buy').innerHTML = buyHTML(p, 'btn--block') + buyHint(p);

    thumbsEl.innerHTML = gallery.length > 1 ? gallery.map(function (g, k) {
      return '<button class="pdialog__thumb" type="button" data-thumb="' + k + '" aria-current="false">' +
        NC.mediaHTML(g.src, { className: 'is-small', label: '', alt: '', width: 128, height: 160 }) +
        '<span class="sr-only">Show ' + esc(g.label.toLowerCase()) + '</span></button>';
    }).join('') : '';
    $$('.pdialog__nav', dialog).forEach(function (n) { n.hidden = gallery.length < 2; });
    NC.checkImages(dialog);
    setImage(0, true);
    var panel = $('.pdialog__panel', dialog);
    if (panel) panel.scrollTop = 0;
  }

  function openProduct(id, trigger) {
    var p = byId[id];
    if (!p || !dialog) return;
    fillDialog(p);
    if (!dialog.open) {
      lastFocus = trigger || document.activeElement;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      var closeBtn = $('.pdialog__close', dialog);
      if (closeBtn) closeBtn.focus();
      document.documentElement.classList.add('menu-open');
    }
    try { history.replaceState(null, '', '#product/' + id); } catch (e) {}
  }

  function closeDialog() {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    var finish = function () {
      dialog.classList.remove('is-closing');
      if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
      document.documentElement.classList.remove('menu-open');
      try { history.replaceState(null, '', '#boutique'); } catch (e) {}
      if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    };
    if (NC.reduceMotion()) finish();
    else { dialog.classList.add('is-closing'); setTimeout(finish, 280); }
  }

  if (dialog) {
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeDialog(); });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) { closeDialog(); return; }   /* backdrop */
      if (e.target.closest('[data-close]')) { closeDialog(); return; }
      var step = e.target.closest('[data-step]');
      if (step) { setImage(gIndex + Number(step.dataset.step)); return; }
      var th = e.target.closest('[data-thumb]');
      if (th) { setImage(Number(th.dataset.thumb)); return; }
      var inc = e.target.closest('[data-include]');
      if (inc) { openProduct(inc.dataset.include); var close = $('.pdialog__close', dialog); if (close) close.focus(); }
    });
    dialog.addEventListener('keydown', function (e) {
      if (gallery.length < 2) return;
      if (e.key === 'ArrowRight') setImage(gIndex + 1);
      if (e.key === 'ArrowLeft') setImage(gIndex - 1);
    });
    /* Swipe between images on touch screens */
    var stage = $('.pdialog__stage', dialog), sx = null, sy = null;
    stage.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) setImage(gIndex + (dx < 0 ? 1 : -1));
      sx = sy = null;
    }, { passive: true });
  }

  /* ---------- Public API (used by the Nia Edit and deep links) ---------- */
  NC.boutique = {
    setFilter: setFilter,
    open: openProduct,
    close: closeDialog,
    products: products
  };

  renderFilters();
  renderGrid();

  /* Deep link: index.html#product/<id> opens that product */
  var m = /^#product\/(.+)$/.exec(location.hash);
  if (m && byId[decodeURIComponent(m[1])]) {
    var target = decodeURIComponent(m[1]);
    window.addEventListener('load', function () {
      var b = $('#boutique');
      if (b) b.scrollIntoView();
      openProduct(target);
    });
  }
})();
