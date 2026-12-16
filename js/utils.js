/* =====================================================================
   THE WORLD OF NIA CLARK — SHARED HELPERS
   (No content lives here. Edit config.js, products.js, edit-content.js.)
   ===================================================================== */
(function () {
  'use strict';

  var NC = window.NC = window.NC || {};
  var root = document.documentElement;

  NC.$ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  NC.$$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  NC.config = window.NIA_CONFIG || {};
  NC.reduceMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  NC.canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (NC.canHover) root.classList.add('can-hover');

  NC.hints = function () { return !!NC.config.showSetupHints; };
  if (NC.hints()) root.classList.add('show-hints');

  NC.wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  /* A value counts as configured unless it is empty or a *_REQUIRED marker. */
  NC.isConfigured = function (v) {
    return typeof v === 'string' && v.trim() !== '' && !/_REQUIRED\s*$/i.test(v.trim());
  };
  NC.isValidUrl = function (v) {
    if (!NC.isConfigured(v)) return false;
    try {
      var u = new URL(v.trim());
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch (e) { return false; }
  };
  NC.isValidEmail = function (v) {
    return NC.isConfigured(v) && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v.trim());
  };
  NC.isPrice = function (v) { return typeof v === 'number' && isFinite(v) && v >= 0; };

  NC.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* Prices: always US dollars, always "$" + two decimals (e.g. $9.99, $12.99).
     USD is the site's only currency: no conversion happens anywhere. */
  NC.CURRENCY = 'USD';
  NC.money = function (n) {
    var cents = Math.round(n * 100);  /* whole cents: avoids sums like 46.959999 */
    var str = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return '$' + str + '.' + ('0' + (cents % 100)).slice(-2);
  };
  NC.priceHTML = function (price) {
    if (NC.isPrice(price)) {
      return '<span class="price">' + NC.esc(NC.money(price)) + ' <small>USD</small></span>';
    }
    return '<span class="price price--pending">Price coming soon</span>' +
      (NC.hints() ? ' <span class="hint">PRICE_REQUIRED — set in products.js</span>' : '');
  };

  NC.emailHref = function () {
    var c = NC.config;
    if (!NC.isValidEmail(c.contactEmail)) return '';
    return 'mailto:' + c.contactEmail.trim() + (c.contactEmailSubject ? '?subject=' + encodeURIComponent(c.contactEmailSubject) : '');
  };

  /* Image with an automatic elegant placeholder if the file is missing. */
  NC.mediaHTML = function (src, opts) {
    opts = opts || {};
    var cls = 'media' + (opts.className ? ' ' + opts.className : '');
    var label = opts.label || 'Image';
    var attrs = ' width="' + (opts.width || 800) + '" height="' + (opts.height || 1000) + '"' +
      (opts.eager ? '' : ' loading="lazy"') + ' decoding="async"';
    var inner = src
      ? '<img src="' + NC.esc(src) + '" alt="' + NC.esc(opts.alt || '') + '"' + attrs + '>'
      : '';
    return '<figure class="' + cls + (src ? '' : ' is-missing') + '" data-label="' + NC.esc(label) + '"' +
      (src ? '' : ' data-file="(no file set)"') + '>' + inner + '</figure>';
  };

  function markMissing(img) {
    var holder = img.closest('.media, .intro__portrait');
    if (!holder) return;
    holder.classList.add('is-missing');
    holder.setAttribute('data-file', img.getAttribute('src') || '(no file set)');
  }
  function markLoaded(img) {
    var holder = img.closest('.media, .intro__portrait');
    if (holder) holder.classList.remove('is-missing');
  }
  NC.checkImages = function (ctx) {
    NC.$$('img', ctx).forEach(function (img) {
      if (!img.getAttribute('src')) { markMissing(img); return; }
      if (img.complete && img.naturalWidth === 0) markMissing(img);
    });
  };
  /* Capture image load/error events anywhere on the page. */
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') markMissing(e.target);
  }, true);
  document.addEventListener('load', function (e) {
    if (e.target && e.target.tagName === 'IMG' && e.target.naturalWidth > 0) markLoaded(e.target);
  }, true);

  /* Scroll-reveal observer (shared so dynamic content can register). */
  var io = null;
  NC.observeReveal = function (els) {
    els = els.length === undefined ? [els] : els;
    if (!io) {
      if (!('IntersectionObserver' in window) || NC.reduceMotion()) {
        Array.prototype.forEach.call(els, function (el) { el.classList.add('is-visible'); });
        return;
      }
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var list = proxies.get(entry.target) || [entry.target];
            list.forEach(function (el) {
              el.classList.add('is-visible');
              /* Once the reveal has played, hand the element back to its own
                 styles (so hover effects etc. are not overridden). */
              setTimeout(function () { el.removeAttribute('data-reveal'); }, 3000);
            });
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    }
    Array.prototype.forEach.call(els, function (el) {
      /* A fully clip-path-masked element counts as invisible to the
         observer, so masked reveals are triggered by their parent. */
      var watch = el.getAttribute('data-reveal') === 'mask' && el.parentElement ? el.parentElement : el;
      if (watch !== el) {
        var list = proxies.get(watch);
        if (!list) { list = []; proxies.set(watch, list); }
        list.push(el);
      }
      io.observe(watch);
    });
  };
  var proxies = new Map();
})();
