/* Littera in the header (loaded by header.html). The account button shows a Number badge (Figma My Account 5138:232536, 5138:233509); the littera banner lives in the account drawer. */
/* The drawer comes after the header in the page, so wait for the whole document. */
document.addEventListener('DOMContentLoaded', function () {
  var bar = document.getElementById('lit-bar'), menu = document.querySelector('.account-nav-drawer__body .account-nav-drawer__menu');
  if (bar && menu) { bar.classList.add('lit-bar--in-drawer'); menu.after(bar); } /* same element, so the Byt button and text updates keep working */
  var byt = document.getElementById('lit-bar-change');
  if (byt) { byt.className = 'action-link action-link--small action-link--bold'; byt.innerHTML = '<span class="action-link__label">Byt</span><span class="action-link__icon" aria-hidden="true">chevron_right</span>'; }
  var accBtns = [].slice.call(document.querySelectorAll('.account-info, .sh-sm__account-btn'));
  var first = true;
  /* Pop the badge: on activation, and again when another littera is chosen. */
  function pop(b, on, key) {
    if (on && b.dataset.key && b.dataset.key !== key) { b.style.transition = 'none'; b.classList.remove('is-on'); void b.offsetWidth; b.style.transition = ''; }
    b.dataset.key = on ? key : '';
    b.classList.toggle('is-on', on);
  }
  function sync() {
    var icon = document.getElementById('lit-bar-icon'), t = document.getElementById('lit-bar-text'), on = bar && !bar.hidden;
    accBtns.forEach(function (btn) {
      var b = btn.querySelector('.lit-badge'); if (!b) return;
      var key = t ? t.textContent : '';
      if (first) setTimeout(function () { pop(b, !!(bar && !bar.hidden), t ? t.textContent : ''); }, 600); /* after first paint, so the pop is seen */
      else pop(b, !!on, key);
      b.firstChild.textContent = icon ? icon.textContent : 'foundation'; b.setAttribute('aria-label', t ? t.textContent : 'Littera');
      if (btn.getAttribute('aria-label')) btn.setAttribute('aria-label', on && t ? 'Konto, ' + t.textContent : 'Konto');
    });
    first = false;
  }
  document.addEventListener('eco-littera-change', sync); sync();
  var lit = document.querySelector('.lit-drawer'), acc = document.getElementById('account-nav-drawer-panel');
  if (lit && acc) new MutationObserver(function () { acc.classList.toggle('is-pushed', lit.classList.contains('is-open')); }).observe(lit, { attributeFilter: ['class'] });
  /* X, Byt, Esc and backdrop click in the littera drawer close the whole drawer; only Avbryt goes back to the account drawer. The account panel is covered, so it leaves instantly and only the littera drawer slides out. */
  function closeAll() {
    if (!acc.classList.contains('is-open')) return;
    acc.style.transition = 'none'; closeAccountNavDrawer();
    lit.addEventListener('close', function () {
      acc.style.transition = '';
      var back = accBtns.filter(function (b) { return b.offsetParent; })[0]; if (back) back.focus({ preventScroll: true });
    }, { once: true });
  }
  if (lit && acc) {
    lit.addEventListener('click', function (e) { var b = e.target.closest('button'); if (e.target === lit || (b && (b.id === 'lit-drawer-close' || b.id === 'lit-drawer-save'))) closeAll(); });
    lit.addEventListener('cancel', closeAll);
  }
});
