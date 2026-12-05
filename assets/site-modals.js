(function () {
  'use strict';
  var ids = { support: 'modal-support', privacy: 'modal-privacy', terms: 'modal-terms', disclaimers: 'modal-disclaimers' };
  var active = null;
  var returnFocus = null;
  var focusable = 'a[href], button:not([disabled]), summary, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function keyFromHash() {
    var key = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
    return Object.prototype.hasOwnProperty.call(ids, key) ? key : null;
  }
  function openModal(key, updateHash) {
    var modal = document.getElementById(ids[key]);
    if (!modal) return;
    if (active && active !== modal) active.hidden = true;
    if (!active) returnFocus = document.activeElement;
    active = modal;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var body = modal.querySelector('.modal-body');
    if (body) body.scrollTop = 0;
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.focus();
    if (updateHash && window.location.hash !== '#' + key) history.replaceState(null, '', window.location.pathname + window.location.search + '#' + key);
  }
  function closeModal(updateHash) {
    if (!active) return;
    active.hidden = true;
    active = null;
    document.body.classList.remove('modal-open');
    if (updateHash && keyFromHash()) history.replaceState(null, '', window.location.pathname + window.location.search);
    if (returnFocus && typeof returnFocus.focus === 'function') returnFocus.focus();
    returnFocus = null;
  }
  function syncHash() {
    var key = keyFromHash();
    if (key) openModal(key, false);
    else if (active) closeModal(false);
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('a[href^="#"]');
    if (trigger) {
      var key = trigger.getAttribute('href').slice(1).toLowerCase();
      if (Object.prototype.hasOwnProperty.call(ids, key)) {
        event.preventDefault();
        openModal(key, true);
        return;
      }
    }
    if (active && event.target.closest('[data-modal-close]')) {
      event.preventDefault();
      closeModal(true);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (!active) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal(true);
      return;
    }
    if (event.key === 'Tab') {
      var items = Array.prototype.slice.call(active.querySelectorAll(focusable)).filter(function (el) { return el.offsetParent !== null; });
      if (!items.length) { event.preventDefault(); return; }
      var first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  document.querySelectorAll('.faq details').forEach(function (details) {
    details.addEventListener('toggle', function () { details.classList.toggle('is-expanded', details.open); });
    details.classList.toggle('is-expanded', details.open);
  });
  window.addEventListener('hashchange', syncHash);
  syncHash();
})();
