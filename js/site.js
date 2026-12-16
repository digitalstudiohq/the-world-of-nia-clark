/* =====================================================================
   THE WORLD OF NIA CLARK — SITE BEHAVIOUR
   Opening sequence · navigation · scroll effects · Nia Edit ·
   social / contact links · setup checklist
   ===================================================================== */
(function () {
  'use strict';

  var NC = window.NC;
  var $ = NC.$, $$ = NC.$$, esc = NC.esc, cfg = NC.config;
  var root = document.documentElement;
  var reduce = NC.reduceMotion();

  /* =====================================================================
     FEATURE 1 — ANIMATED OPENING (once per browser session)
     ===================================================================== */
  var intro = $('#intro');
  var pageParts = [$('#site-header'), $('#main'), $('.footer')];
  function setInert(on) {
    pageParts.forEach(function (el) {
      if (!el) return;
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
  }
  function introFinished() {
    root.classList.add('intro-done');
    root.classList.remove('intro-active', 'intro-leaving');
    setInert(false);
    if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
  }
  function leaveIntro() {
    if (root.classList.contains('intro-leaving') || root.classList.contains('intro-done')) return;
    clearTimeout(introTimer);
    root.classList.add('intro-leaving', 'is-ready');
    try { sessionStorage.setItem('nia-intro-seen', '1'); } catch (e) {}
    setTimeout(introFinished, 1000);
  }
  var introTimer;
  if (!intro || root.classList.contains('intro-skip') || root.classList.contains('intro-done')) {
    root.classList.add('is-ready');
    if (intro && root.classList.contains('intro-skip')) introFinished();
  } else {
    root.classList.add('intro-active');
    setInert(true);
    NC.checkImages(intro);
    introTimer = setTimeout(leaveIntro, 3000);
    intro.addEventListener('click', leaveIntro);
    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        if (!root.classList.contains('intro-done')) { e.preventDefault(); leaveIntro(); }
        document.removeEventListener('keydown', onKey);
      }
    });
  }

  /* =====================================================================
     NAVIGATION
     ===================================================================== */
  var header = $('#site-header');
  var toggle = $('.nav__toggle');
  var menu = $('#mobile-menu');

  function onScrollHeader() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  function openMenu() {
    menu.hidden = false;
    menu.classList.remove('is-closing');
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.querySelector('.sr-only').textContent = 'Close menu';
    root.classList.add('menu-open');
    [$('#main'), $('.footer')].forEach(function (el) { el.setAttribute('inert', ''); });
    var first = $('a', menu);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    if (menu.hidden) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.sr-only').textContent = 'Open menu';
    root.classList.remove('menu-open');
    [$('#main'), $('.footer')].forEach(function (el) { el.removeAttribute('inert'); });
    var done = function () { menu.hidden = true; menu.classList.remove('is-open', 'is-closing'); };
    if (reduce) done(); else { menu.classList.add('is-closing'); setTimeout(done, 320); }
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', function () {
    if (toggle.getAttribute('aria-expanded') === 'true') closeMenu(true); else openMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) closeMenu(true);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1100 && !menu.hidden) closeMenu(false);
  });

  /* Smooth in-page navigation (also closes the mobile menu). */
  function goTo(hash, push) {
    var target = hash === '#home' || hash === '#' ? $('#home') : $(hash);
    if (!target) return false;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (push) { try { history.pushState(null, '', hash); } catch (e) {} }
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    return true;
  }
  document.addEventListener('click', function (e) {
    var shop = e.target.closest('[data-shop]');
    if (shop) {
      e.preventDefault();
      closeMenu(false);
      goTo('#boutique', true);
      if (NC.boutique) NC.boutique.setFilter(shop.dataset.shop);
      return;
    }
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var hash = a.getAttribute('href');
    if (hash.length < 2) return;
    var wasMenu = !menu.hidden;
    if (wasMenu) closeMenu(false);
    if (goTo(hash, true)) e.preventDefault();
  });

  /* Active section indicator */
  var navLinks = $$('[data-nav]');
  var sections = ['home', 'about', 'boutique', 'edit', 'work', 'contact', 'connect'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function setActive(id) {
    navLinks.forEach(function (l) {
      var on = l.getAttribute('href') === '#' + id;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navIO.observe(s); });
  }

  /* =====================================================================
     FEATURE 3 — SCROLL EFFECTS
     ===================================================================== */
  NC.observeReveal($$('[data-reveal]'));

  /* Gentle parallax: transform-only, measured from the (unmoved) parent. */
  var parallaxEls = $$('[data-parallax]');
  if (parallaxEls.length && !reduce) {
    var ticking = false;
    var update = function () {
      var vh = window.innerHeight;
      var factor = window.innerWidth < 640 ? 0.5 : 1;
      parallaxEls.forEach(function (el) {
        var ref = (el.parentElement || el).getBoundingClientRect();
        if (ref.bottom < -200 || ref.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        var offset = (ref.top + ref.height / 2 - vh / 2) * -speed * factor;
        el.style.translate = '0 ' + offset.toFixed(1) + 'px';
      });
      ticking = false;
    };
    var request = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  }

  /* =====================================================================
     THE NIA EDIT
     ===================================================================== */
  (function renderEdit() {
    var data = window.NIA_EDIT || { categories: [], entries: [] };
    var tabs = $('#edit-tabs'), gridEl = $('#edit-grid'), status = $('#edit-status');
    if (!tabs || !gridEl) return;
    var labels = {};
    data.categories.forEach(function (c) { labels[c.id] = c.label; });
    var current = 'all', token = 0;

    tabs.innerHTML = data.categories.map(function (c) {
      return '<button class="edit-tab" type="button" data-edit-cat="' + esc(c.id) + '" aria-pressed="' + (c.id === 'all') + '">' + esc(c.label) + '</button>';
    }).join('');

    gridEl.innerHTML = data.entries.map(function (en, i) {
      var layout = en.layout === 'tall' || en.layout === 'wide' ? ' edit-card--' + en.layout : '';
      var links = '';
      if (NC.isValidUrl(en.link)) {
        links += '<a class="text-link" href="' + esc(en.link.trim()) + '" target="_blank" rel="noopener">' + esc(en.linkLabel || 'Discover more') +
          '<span class="sr-only"> (opens in a new tab)</span><svg aria-hidden="true"><use href="#i-arrow"/></svg></a>';
      }
      if (en.shop) {
        links += '<a class="text-link" href="#boutique" data-shop="' + esc(en.shop) + '">Shop related planners<svg aria-hidden="true"><use href="#i-arrow"/></svg></a>';
      }
      return '<article class="edit-card' + layout + '" data-cat="' + esc(en.category) + '" data-reveal="fade-up" style="--i:' + (i % 3) + '">' +
        NC.mediaHTML(en.image, { className: 'edit-card__media', label: (labels[en.category] || '') + ' image', alt: en.alt || en.title, width: 900, height: 1125 }) +
        '<span class="edit-card__label">' + esc(labels[en.category] || en.category) + '</span>' +
        '<div class="edit-card__body"><h3 class="edit-card__title">' + esc(en.title) + '</h3>' +
        (en.text ? '<p class="edit-card__text">' + esc(en.text) + '</p>' : '') +
        (links ? '<div class="edit-card__links">' + links + '</div>' : '') + '</div></article>';
    }).join('');
    NC.checkImages(gridEl);
    NC.observeReveal($$('.edit-card', gridEl));

    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('[data-edit-cat]');
      if (!b || b.dataset.editCat === current) return;
      current = b.dataset.editCat;
      var my = ++token;
      $$('.edit-tab', tabs).forEach(function (t) { t.setAttribute('aria-pressed', String(t === b)); });
      var cards = $$('.edit-card', gridEl);
      var show = function (c) { return current === 'all' || c.dataset.cat === current; };
      var n = cards.filter(show).length;
      status.textContent = 'Showing ' + n + (n === 1 ? ' story' : ' stories') + (current === 'all' ? '' : ' in ' + labels[current]) + '.';
      if (reduce) { cards.forEach(function (c) { c.hidden = !show(c); c.classList.add('is-visible'); }); return; }
      cards.forEach(function (c) { if (!c.hidden) c.classList.add('is-leaving'); });
      setTimeout(function () {
        if (my !== token) return;
        var i = 0;
        cards.forEach(function (c) { c.classList.remove('is-leaving', 'is-entering'); c.hidden = !show(c); });
        cards.forEach(function (c) {
          if (c.hidden) return;
          c.classList.add('is-visible');
          c.style.setProperty('--i', i++);
          void c.offsetWidth;
          c.classList.add('is-entering');
          c.addEventListener('animationend', function done(e) {
            if (e.target !== c) return;
            c.classList.remove('is-entering');
            c.removeEventListener('animationend', done);
          });
        });
      }, 280);
    });
  })();

  /* =====================================================================
     SOCIAL, BEACONS & CONTACT LINKS (from config.js)
     ===================================================================== */
  var order = ['instagram', 'tiktok', 'pinterest', 'x', 'snapchat'];
  var social = cfg.social || {};
  var hint = function (text) { return NC.hints() ? '<span class="hint">' + esc(text) + '</span>' : ''; };

  var socialGrid = $('#social-grid');
  if (socialGrid) {
    socialGrid.innerHTML = order.map(function (key) {
      var s = social[key] || { label: key };
      var icon = '<span class="social-tile__icon"><svg aria-hidden="true"><use href="#i-' + key + '"/></svg></span>';
      var name = '<span class="social-tile__name">' + esc(s.label) + '</span>';
      if (NC.isValidUrl(s.url)) {
        return '<li><a class="social-tile" href="' + esc(s.url.trim()) + '" target="_blank" rel="noopener me">' + icon + name +
          '<span class="social-tile__handle">' + esc(s.handle || 'Follow Nia') + '</span><span class="sr-only"> (opens in a new tab)</span></a></li>';
      }
      return '<li><div class="social-tile is-inactive" aria-label="' + esc(s.label) + ' — link coming soon">' + icon + name +
        '<span class="social-tile__handle">Coming soon</span>' + hint('SOCIAL_URL_REQUIRED — config.js') + '</div></li>';
    }).join('');
  }

  var footerSocial = $('#footer-social');
  if (footerSocial) {
    footerSocial.innerHTML = order.map(function (key) {
      var s = social[key] || { label: key };
      var svg = '<svg aria-hidden="true"><use href="#i-' + key + '"/></svg>';
      if (NC.isValidUrl(s.url)) {
        return '<li><a href="' + esc(s.url.trim()) + '" target="_blank" rel="noopener me" aria-label="Nia Clark on ' + esc(s.label) + ' (opens in a new tab)">' + svg + '</a></li>';
      }
      return '<li><span title="' + esc(s.label) + ' — coming soon" aria-label="' + esc(s.label) + ' — coming soon" role="img">' + svg + '</span></li>';
    }).join('');
  }

  var mailHref = NC.emailHref();
  var beaconsOk = NC.isValidUrl(cfg.beaconsStoreUrl);

  function emailButton(cls, text) {
    if (mailHref) {
      return '<a class="btn ' + cls + '" href="' + esc(mailHref) + '"><svg aria-hidden="true"><use href="#i-mail"/></svg><span>' + esc(text) + '</span></a>';
    }
    return '<button class="btn ' + cls + '" type="button" disabled aria-disabled="true"><svg aria-hidden="true"><use href="#i-mail"/></svg><span>Contact email coming soon</span></button>' +
      hint('EMAIL_REQUIRED — set contactEmail in config.js');
  }
  function beaconsButton(cls) {
    if (beaconsOk) {
      return '<a class="btn ' + cls + '" href="' + esc(cfg.beaconsStoreUrl.trim()) + '" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-beacons"/></svg><span>Shop on Beacons</span><span class="sr-only"> (opens in a new tab)</span></a>';
    }
    return '<button class="btn ' + cls + '" type="button" disabled aria-disabled="true"><svg aria-hidden="true"><use href="#i-beacons"/></svg><span>Beacons link coming soon</span></button>' +
      hint('BEACONS_URL_REQUIRED — set beaconsStoreUrl in config.js');
  }

  var emailCta = $('[data-email-cta]');
  if (emailCta) emailCta.outerHTML = '<div>' + emailButton('btn--ghost btn--on-dark', 'Email Nia') + '</div>';

  /* Plain-text email address links (Contact section, Connect, footer) */
  var emailAddr = NC.isValidEmail(cfg.contactEmail) ? cfg.contactEmail.trim() : '';
  $$('[data-email-link]').forEach(function (el) {
    el.outerHTML = emailAddr
      ? '<a class="email-link" href="' + esc(mailHref) + '"><svg aria-hidden="true"><use href="#i-mail"/></svg><span>' + esc(emailAddr) + '</span></a>'
      : '<span class="email-link email-link--off">Email address coming soon</span>' + hint('EMAIL_REQUIRED — set contactEmail in config.js');
  });

  var more = $('#connect-more');
  if (more) {
    more.innerHTML = '<span>' + beaconsButton('btn--primary') + '</span><span>' + emailButton('btn--ghost', 'Email Nia') + '</span>' +
      (emailAddr ? '<p class="connect__email">Collaborations &amp; business: <a href="' + esc(mailHref) + '">' + esc(emailAddr) + '</a> · <a href="#contact">Contact form</a></p>' : '');
  }

  var footLinks = $('#footer-links');
  if (footLinks) {
    footLinks.innerHTML =
      '<li>' + (beaconsOk ? '<a href="' + esc(cfg.beaconsStoreUrl.trim()) + '" target="_blank" rel="noopener">Beacons storefront<span class="sr-only"> (opens in a new tab)</span></a>' : '<span>Beacons storefront — coming soon</span>') + '</li>' +
      '<li><a href="#contact">Contact form</a></li>' +
      (mailHref ? '<li><a href="' + esc(mailHref) + '">' + esc(emailAddr) + '</a></li>' : '');
  }

  /* Footer year */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Images that were written directly in index.html */
  NC.checkImages(document);

  /* =====================================================================
     SETUP CHECKLIST (only when showSetupHints: true in config.js)
     ===================================================================== */
  (function setupChecklist() {
    var box = $('#setup');
    if (!box || !NC.hints()) return;
    var products = window.NIA_PRODUCTS || [];
    var items = [];
    if (!NC.isValidEmail(cfg.contactEmail)) items.push(['Contact email', 'config.js → contactEmail']);
    if (!beaconsOk) items.push(['Main Beacons storefront link', 'config.js → beaconsStoreUrl']);
    order.forEach(function (k) {
      var s = social[k] || { label: k };
      if (!NC.isValidUrl(s.url)) items.push([s.label + ' profile link', 'config.js → social.' + k + '.url']);
    });
    var noUrl = products.filter(function (p) { return !NC.isValidUrl(p.beaconsUrl); });
    var noPrice = products.filter(function (p) { return !NC.isPrice(p.price); });
    if (noUrl.length) items.push(['Individual Beacons product links: ' + noUrl.length + ' of ' + products.length + ' missing', 'products.js → beaconsUrl']);
    if (noPrice.length) items.push(['USD prices: ' + noPrice.length + ' of ' + products.length + ' missing', 'products.js → price']);

    var imgItem = ['Checking image files…', ''];
    items.push(imgItem);

    function render() {
      var open = box.querySelector('.setup__panel') && !box.querySelector('.setup__panel').hidden;
      box.innerHTML =
        '<div class="setup__panel" id="setup-panel"' + (open ? '' : ' hidden') + '>' +
          '<h2>Setup checklist</h2>' +
          '<p>Visible only while <strong>showSetupHints</strong> is true in config.js. Visitors never see placeholder file names once it is false.</p>' +
          '<ul>' + items.map(function (it) { return '<li>' + esc(it[0]) + (it[1] ? '<span>' + esc(it[1]) + '</span>' : '') + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<button class="setup__toggle" type="button" aria-expanded="' + !!open + '" aria-controls="setup-panel">Setup checklist <b>' + items.length + '</b></button>';
    }
    render();
    box.hidden = false;
    box.addEventListener('click', function (e) {
      if (!e.target.closest('.setup__toggle')) return;
      var panel = $('#setup-panel');
      panel.hidden = !panel.hidden;
      e.target.closest('.setup__toggle').setAttribute('aria-expanded', String(!panel.hidden));
    });

    /* Probe every expected image once, after the page has settled. */
    var paths = {};
    $$('img[src]').forEach(function (i) { paths[i.getAttribute('src')] = 1; });
    products.forEach(function (p) {
      [p.cover, p.thumbnail].concat(p.previews || []).forEach(function (s) { if (s) paths[s] = 1; });
    });
    ((window.NIA_EDIT || {}).entries || []).forEach(function (en) { if (en.image) paths[en.image] = 1; });
    var list = Object.keys(paths).filter(function (p) { return p && p.indexOf('data:') !== 0; });
    var missing = [], pending = list.length;
    var start = function () {
      list.forEach(function (src) {
        var im = new Image();
        im.onload = function () { if (--pending === 0) done(); };
        im.onerror = function () { missing.push(src); if (--pending === 0) done(); };
        im.src = src;
      });
      if (!list.length) done();
    };
    function done() {
      var idx = items.indexOf(imgItem);
      if (!missing.length) items.splice(idx, 1);
      else {
        imgItem[0] = 'Image files: ' + missing.length + ' of ' + list.length + ' not found';
        imgItem[1] = missing.sort().join('\n');
      }
      render();
    }
    window.addEventListener('load', function () { setTimeout(start, 1500); });
  })();
})();
