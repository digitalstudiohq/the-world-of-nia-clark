/* =====================================================================
   THE WORLD OF NIA CLARK — CONTACT FORM (Web3Forms)
   ---------------------------------------------------------------------
   • Validates every field in the browser (required fields, email format,
     message length) with clear messages beside each field.
   • Spam protection: Web3Forms' hidden "botcheck" box that only bots
     tick, plus a minimum time on the page before a message can be sent.
     Web3Forms also runs its own spam check on every submission.
   • Sends the enquiry to Web3Forms (https://api.web3forms.com/submit),
     which emails it to the inbox the access key was created for
     (niaclark.collabs@gmail.com). The access key is set in config.js →
     contactForm.accessKey.
   • Shows the thank-you message ONLY when Web3Forms answers
     {"success": true}. Any other outcome shows an error, a "Try again"
     button and a ready-made email link, and keeps what was typed.
   ===================================================================== */
(function () {
  'use strict';

  var NC = window.NC;
  var form = document.getElementById('contact-form');
  if (!NC || !form) return;

  var ENDPOINT = 'https://api.web3forms.com/submit';
  var cfg = NC.config || {};
  var fc = cfg.contactForm || {};
  var accessKey = typeof fc.accessKey === 'string' ? fc.accessKey.trim() : '';
  /* Web3Forms access keys are UUIDs, e.g. 1a2b3c4d-…; anything else is not a key. */
  var KEY_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var keyReady = KEY_RE.test(accessKey);
  var email = NC.isValidEmail(cfg.contactEmail) ? cfg.contactEmail.trim() : '';
  var MIN_SECONDS = 3;          /* time trap: bots submit instantly */
  var TIMEOUT_MS = 20000;
  var MAX_MSG = 3000;

  var $ = function (id) { return document.getElementById(id); };
  var fields = {
    name: $('cf-name'),
    email: $('cf-email'),
    type: $('cf-type'),
    message: $('cf-message')
  };
  var KEYS = ['name', 'email', 'type', 'message'];
  var botcheck = $('cf-botcheck');
  var status = $('cf-status');
  var submit = form.querySelector('.cform__submit');
  var label = form.querySelector('.cform__label');
  var done = $('cf-done');
  var count = $('cf-message-count');

  if (!keyReady && window.console) {
    console.info('[Contact form] No Web3Forms access key yet: add it in config.js → contactForm.accessKey. ' +
      'Until then the form explains that messages cannot be sent and offers the email link.');
  }

  var startedAt = Date.now();
  var attempted = false;
  var sending = false;

  /* ---------------- Validation ---------------- */
  var EMAIL_RE = /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[a-z]{2,}$/i;

  function check(key) {
    var v = (fields[key].value || '').trim();
    switch (key) {
      case 'name':
        return v.length < 2 ? 'Please enter your full name.' : '';
      case 'email':
        if (!v) return 'Please enter your email address.';
        if (!EMAIL_RE.test(v)) return 'Please enter a valid email address, e.g. name@example.com.';
        return '';
      case 'type':
        return v ? '' : 'Please choose a subject for your enquiry.';
      case 'message':
        if (!v) return 'Please write your message.';
        if (v.length < 10) return 'Please add a little more detail (at least 10 characters).';
        if (v.length > MAX_MSG) return 'Please keep your message under ' + MAX_MSG + ' characters.';
        return '';
    }
    return '';
  }

  function show(key, msg) {
    var el = fields[key];
    var err = $(el.id + '-err');
    var wrap = el.closest('.field');
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      wrap.classList.add('is-invalid');
    } else {
      el.removeAttribute('aria-invalid');
      wrap.classList.remove('is-invalid');
    }
    if (err) err.textContent = msg;
  }

  function validateAll() {
    var first = null;
    KEYS.forEach(function (k) {
      var msg = check(k);
      show(k, msg);
      if (msg && !first) first = fields[k];
    });
    return first;
  }

  KEYS.forEach(function (k) {
    var el = fields[k];
    el.addEventListener('blur', function () {
      if (attempted || el.value.trim()) show(k, check(k));
    });
    el.addEventListener(k === 'type' ? 'change' : 'input', function () {
      if (el.getAttribute('aria-invalid') === 'true') show(k, check(k));
      if (status.dataset.kind === 'error' && !sending) setStatus('', '');
    });
  });

  function updateCount() {
    var n = fields.message.value.length;
    count.textContent = n + ' / ' + MAX_MSG;
    count.classList.toggle('is-near', n > MAX_MSG * 0.9);
  }
  fields.message.addEventListener('input', updateCount);
  updateCount();

  /* ---------------- Status messages ---------------- */
  function setStatus(kind, html) {
    status.dataset.kind = kind || '';
    status.className = 'cform__status' + (kind ? ' cform__status--' + kind : '');
    status.innerHTML = html || '';
  }

  function data() {
    return {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      type: fields.type.value,
      message: fields.message.value.trim()
    };
  }

  function subjectFor(d) {
    return 'New enquiry: ' + (d.type || 'General Question') + ' — The World of Nia Clark';
  }

  /* A ready-to-send email containing what the visitor already typed. */
  function mailtoFallback(d) {
    if (!email) return '';
    var body = [
      'Name: ' + d.name,
      'Email: ' + d.email,
      'Enquiry type: ' + (d.type || '—'),
      '',
      d.message.length > 1500 ? d.message.slice(0, 1500) + '…' : d.message
    ].join('\n');
    return 'mailto:' + email + '?subject=' + encodeURIComponent(subjectFor(d)) + '&body=' + encodeURIComponent(body);
  }

  function errorHTML(text, d, canRetry) {
    var link = mailtoFallback(d);
    return '<p class="cform__status-title">Your message has not been sent.</p>' +
      '<p>' + NC.esc(text) + '</p>' +
      (canRetry ? '<p class="cform__status-actions"><button class="btn btn--ghost cform__retry" type="button">Try again</button></p>' : '') +
      (link ? '<p class="cform__status-alt"><a href="' + NC.esc(link) + '">Email your message instead</a> <span>to ' + NC.esc(email) + ', with your details filled in for you.</span></p>' : '');
  }

  function fail(text, d, canRetry) {
    setStatus('error', errorHTML(text, d, canRetry !== false));
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: 'nearest', behavior: NC.reduceMotion ? 'auto' : 'smooth' });
  }

  /* "Try again" re-sends the same, still-filled-in form. */
  status.addEventListener('click', function (e) {
    if (e.target.closest('.cform__retry') && !sending) {
      if (typeof form.requestSubmit === 'function') form.requestSubmit(submit);
      else submit.click();
    }
  });

  function busy(on) {
    sending = on;
    submit.disabled = on;
    submit.classList.toggle('is-loading', on);
    form.setAttribute('aria-busy', String(on));
    label.textContent = on ? 'Sending…' : 'Send message';
    fields.name.readOnly = fields.email.readOnly = fields.message.readOnly = on;
    fields.type.disabled = on;
  }

  /* ---------------- Submit ---------------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;          /* no duplicate submissions while one is in progress */
    attempted = true;
    setStatus('', '');

    var invalid = validateAll();
    if (invalid) {
      setStatus('error', '<p class="cform__status-title">Please check the highlighted fields.</p>');
      invalid.focus();
      return;
    }

    var d = data();

    if (!keyReady) {
      fail('The contact form is not connected yet. Please email your message instead; it only takes a moment.', d, false);
      return;
    }
    /* Spam checks: honest about what happened; nothing is sent. */
    if (botcheck && botcheck.checked) {
      fail('This message was flagged as automated, so it was not sent.', d, false);
      return;
    }
    if ((Date.now() - startedAt) / 1000 < MIN_SECONDS) {
      startedAt = Date.now() - MIN_SECONDS * 1000; /* a person only needs to press "Try again" */
      fail('That was quicker than expected, so it was paused as a spam precaution. Please press “Try again”.', d);
      return;
    }
    if (navigator.onLine === false) {
      fail('You appear to be offline. Please check your connection and try again.', d);
      return;
    }

    var payload = {
      access_key: accessKey,
      subject: subjectFor(d),
      from_name: 'The World of Nia Clark website',
      name: d.name,
      email: d.email,               /* Web3Forms uses this as the Reply-To address */
      'Enquiry type': d.type,
      message: d.message,
      botcheck: false
    };

    busy(true);
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT_MS);

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.text().then(function (txt) {
        var json = null;
        try { json = JSON.parse(txt); } catch (err) { /* not JSON */ }
        return { res: res, json: json };
      });
    }).then(function (r) {
      clearTimeout(timer);
      busy(false);
      var j = r.json || {};
      /* Web3Forms confirms with HTTP 200 and {"success": true}. Nothing else counts. */
      if (r.res.status === 200 && j.success === true) { succeed(); return; }

      var msg = String(j.message || (j.body && j.body.message) || j.error || '');
      if (window.console) console.warn('[Contact form] Web3Forms did not confirm (' + r.res.status + '): ' + msg);
      if (r.res.status === 429) {
        fail('Too many messages have been sent from this connection. Please wait a few minutes and try again, or email your message instead.', d);
        return;
      }
      fail('The message service did not confirm delivery' + (r.res.status === 200 ? '' : ' (error ' + r.res.status + ')') +
        '. Please try again in a moment, or email your message instead.', d);
    }).catch(function (err) {
      clearTimeout(timer);
      busy(false);
      if (err && err.name === 'AbortError') {
        fail('The message service took too long to respond. Please try again, or email your message instead.', d);
      } else {
        fail('We could not reach the message service. Please check your connection and try again, or email your message instead.', d);
      }
    });
  });

  function succeed() {
    form.reset();
    updateCount();
    setStatus('', '');
    KEYS.forEach(function (k) { show(k, ''); });
    attempted = false;
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: 'nearest', behavior: NC.reduceMotion ? 'auto' : 'smooth' });
  }

  $('cf-again').addEventListener('click', function () {
    done.hidden = true;
    form.hidden = false;
    startedAt = Date.now();
    fields.name.focus();
  });
})();
