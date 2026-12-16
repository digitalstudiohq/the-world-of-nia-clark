/* =====================================================================
   THE WORLD OF NIA CLARK — CONTACT FORM
   ---------------------------------------------------------------------
   • Validates every field in the browser (required fields, email format,
     message length) with clear messages beside each field.
   • Spam protection: a hidden "honeypot" field that only bots fill in,
     plus a minimum time on the page before a message can be sent.
   • Sends the message to the form service set in config.js
     (contactForm.endpoint: FormSubmit by default, Formspree also works).
     No API key or secret is used or needed.
   • Shows "sent" ONLY when the service confirms delivery. Any other
     outcome shows an error with a ready-made email link instead.
   ===================================================================== */
(function () {
  'use strict';

  var NC = window.NC;
  var form = document.getElementById('contact-form');
  if (!NC || !form) return;

  var cfg = NC.config || {};
  var fc = cfg.contactForm || {};
  var endpoint = typeof fc.endpoint === 'string' ? fc.endpoint.trim() : '';
  var email = NC.isValidEmail(cfg.contactEmail) ? cfg.contactEmail.trim() : '';
  var TYPES = Array.isArray(fc.enquiryTypes) && fc.enquiryTypes.length ? fc.enquiryTypes
    : ['Brand collaboration', 'Sponsored content', 'Partnership enquiry', 'General enquiry', 'Other'];
  var MIN_SECONDS = 3;          /* time trap: bots submit instantly */
  var TIMEOUT_MS = 15000;
  var MAX_MSG = 3000;

  var $ = function (id) { return document.getElementById(id); };
  var fields = {
    name: $('cf-name'),
    email: $('cf-email'),
    company: $('cf-company'),
    type: $('cf-type'),
    message: $('cf-message')
  };
  var honey = $('cf-website');
  var status = $('cf-status');
  var submit = form.querySelector('.cform__submit');
  var label = form.querySelector('.cform__label');
  var done = $('cf-done');
  var off = $('cf-off');
  var count = $('cf-message-count');

  /* Enquiry types from config.js */
  fields.type.insertAdjacentHTML('beforeend', TYPES.map(function (t) {
    return '<option value="' + NC.esc(t) + '">' + NC.esc(t) + '</option>';
  }).join(''));

  /* No usable endpoint → hide the form, keep the email link. */
  if (!/^https:\/\/[^\s]+$/i.test(endpoint) || /_REQUIRED$/.test(endpoint)) {
    form.hidden = true;
    off.hidden = false;
    return;
  }

  var startedAt = Date.now();
  var attempted = false;
  var sending = false;

  /* ---------------- Validation ---------------- */
  var EMAIL_RE = /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[a-z]{2,}$/i;

  function check(key) {
    var el = fields[key];
    var v = (el.value || '').trim();
    switch (key) {
      case 'name':
        if (!v) return 'Please enter your full name.';
        if (v.length < 2) return 'Please enter your full name.';
        return '';
      case 'email':
        if (!v) return 'Please enter your email address.';
        if (!EMAIL_RE.test(v)) return 'Please enter a valid email address, e.g. name@example.com.';
        return '';
      case 'type':
        return v ? '' : 'Please choose the type of enquiry.';
      case 'message':
        if (!v) return 'Please write a short message.';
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
    ['name', 'email', 'type', 'message'].forEach(function (k) {
      var msg = check(k);
      show(k, msg);
      if (msg && !first) first = fields[k];
    });
    return first;
  }

  ['name', 'email', 'type', 'message'].forEach(function (k) {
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
      company: fields.company.value.trim(),
      type: fields.type.value,
      message: fields.message.value.trim()
    };
  }

  /* A ready-to-send email containing what the visitor already typed. */
  function mailtoFallback(d) {
    if (!email) return '';
    var body = [
      'Name: ' + d.name,
      'Email: ' + d.email,
      'Brand / company: ' + (d.company || '—'),
      'Enquiry type: ' + (d.type || '—'),
      '',
      d.message.length > 1500 ? d.message.slice(0, 1500) + '…' : d.message
    ].join('\n');
    var subject = (fc.subjectPrefix || 'New enquiry') + ': ' + (d.type || 'General enquiry') + ' — The World of Nia Clark';
    return 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function errorHTML(text, d) {
    var link = mailtoFallback(d);
    return '<p class="cform__status-title">Your message has not been sent.</p>' +
      '<p>' + NC.esc(text) + '</p>' +
      (link ? '<p class="cform__status-alt"><a href="' + NC.esc(link) + '">Email your message instead</a> <span>to ' + NC.esc(email) + ' — your details are filled in for you.</span></p>' : '');
  }

  function fail(text, d) {
    setStatus('error', errorHTML(text, d));
    status.focus({ preventScroll: true });
    status.scrollIntoView({ block: 'nearest', behavior: NC.reduceMotion ? 'auto' : 'smooth' });
  }

  function busy(on) {
    sending = on;
    submit.disabled = on;
    submit.classList.toggle('is-loading', on);
    form.setAttribute('aria-busy', String(on));
    label.textContent = on ? 'Sending…' : 'Send message';
  }

  /* ---------------- Submit ---------------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;
    attempted = true;
    setStatus('', '');

    var invalid = validateAll();
    if (invalid) {
      setStatus('error', '<p class="cform__status-title">Please check the highlighted fields.</p>');
      invalid.focus();
      return;
    }

    var d = data();

    /* Spam checks — honest about what happened; nothing is sent. */
    if (honey && honey.value) {
      fail('This message was flagged as automated, so it was not sent.', d);
      return;
    }
    if ((Date.now() - startedAt) / 1000 < MIN_SECONDS) {
      startedAt = Date.now() - (MIN_SECONDS - 1) * 1000; /* a human only needs to press Send again */
      fail('That was quicker than expected, so we paused it as a spam precaution. Please press “Send message” again.', d);
      return;
    }
    if (navigator.onLine === false) {
      fail('You appear to be offline. Please check your connection and try again.', d);
      return;
    }

    var subject = (fc.subjectPrefix || 'New enquiry') + ': ' + d.type + ' — The World of Nia Clark';
    var payload = {
      name: d.name,
      email: d.email,
      company: d.company || 'Not provided',
      enquiry_type: d.type,
      message: d.message,
      _subject: subject,
      _replyto: d.email,
      _template: 'table',
      _captcha: 'false',
      _honey: ''
    };

    busy(true);
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT_MS);

    fetch(endpoint, {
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
      /* FormSubmit answers {success:"true"}; Formspree answers {ok:true}. */
      var confirmed = r.res.ok && (j.success === true || j.success === 'true' || j.ok === true);
      if (confirmed) { succeed(); return; }

      var msg = String(j.message || j.error || '');
      if (/activat/i.test(msg)) {
        /* Site owner: open the "Activate Form" email sent to the contact address. */
        if (window.console) console.info('[Contact form] FormSubmit says: ' + msg);
        fail('The contact form is waiting for a one-time activation by the site owner. Please email your message instead — it only takes a moment.', d);
        return;
      }
      if (r.res.status === 429) {
        fail('Too many messages have been sent from this connection. Please wait a little and try again, or email your message instead.', d);
        return;
      }
      fail('The message service did not confirm delivery' + (r.res.ok ? '' : ' (error ' + r.res.status + ')') + '. Please try again in a moment, or email your message instead.', d);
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
    var who = fields.name.value.trim().split(/\s+/)[0];
    $('cf-done-text').textContent =
      (who ? who + ', your' : 'Your') +
      ' message has been sent to Nia Clark’s collaboration inbox. Any reply will go to ' + fields.email.value.trim() + '.';
    form.reset();
    updateCount();
    setStatus('', '');
    ['name', 'email', 'type', 'message'].forEach(function (k) { show(k, ''); });
    attempted = false;
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
  }

  $('cf-again').addEventListener('click', function () {
    done.hidden = true;
    form.hidden = false;
    startedAt = Date.now();
    fields.name.focus();
  });
})();
