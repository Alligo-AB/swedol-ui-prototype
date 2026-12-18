/* Load after header.html and account-nav-drawer.html. See littera-header.css. */
(function () {
  /* data-mode="badge": no littera icon button; a Number badge sits on the account-info avatar instead (Figma 5136:180104). */
  var mode = (document.currentScript && document.currentScript.dataset.mode) || '', badgeMode = mode.indexOf('badge') === 0, avaRight = mode === 'badge-right', badges = [], accBtns = [];
  var bar = document.getElementById('lit-bar'), drawer = document.querySelector('.account-nav-drawer__body'), menu = drawer && drawer.querySelector('.account-nav-drawer__menu');
  if (bar && menu) { bar.classList.add('lit-bar--in-drawer'); menu.after(bar); } /* same element, so the Byt button and text updates keep working */
  var byt = document.getElementById('lit-bar-change');
  if (byt) { byt.className = 'action-link action-link--small action-link--bold'; byt.innerHTML = '<span class="action-link__label">Byt</span><span class="action-link__icon" aria-hidden="true">chevron_right</span>'; }
  var btns = [];
  function mk(cls, before) {
    if (!before) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = cls + ' lit-hdr-btn'; b.hidden = true;
    b.setAttribute('aria-label', 'Littera'); b.innerHTML = '<span class="ms">foundation</span>';
    b.addEventListener('click', function () { openAccountNavDrawer(); });
    before.before(b); btns.push(b);
  }
  /* data-mode="badge-right" (Figma 5138:232536 / 5138:233509): avatar after the name, badge in the button's own badge corner. */
  if (badgeMode) {
    document.querySelectorAll('.account-info, .sh-sm__account-btn').forEach(function (btn) {
      var ava = btn.querySelector('.avatar'); if (!ava) return;
      var w = document.createElement('span'); w.className = 'lit-ava'; ava.before(w); w.appendChild(ava);
      var b = document.createElement('span'); b.className = 'badge-number badge-number--md lit-badge'; b.hidden = true; b.setAttribute('role', 'img');
      b.innerHTML = '<span class="badge-number__icon" aria-hidden="true">foundation</span>'; w.appendChild(b); badges.push(b); accBtns.push(btn);
      if (avaRight) { btn.classList.add('lit-btn-r'); btn.append(w, b); }
      if (!btn.getAttribute('onclick')) btn.addEventListener('click', function () { openAccountNavDrawer(); }); /* the mobile account button opens nothing in the shared header */
    });
  } else {
    mk('icon-btn', document.querySelector('.site-header__right .account-info'));
    mk('sh-sm__icon-btn', document.querySelector('.sh-sm__icon-btn[aria-label="Jämför"]')); /* xs/sm: left group, in place of compare */
  }
  var cmp = badgeMode ? null : document.querySelector('.sh-sm__icon-btn[aria-label="Jämför"]');
  function sync() {
    var icon = document.getElementById('lit-bar-icon'), on = bar && !bar.hidden;
    if (cmp) cmp.style.display = on ? 'none' : '';
    badges.forEach(function (b) {
      var glyph = icon ? icon.textContent : 'foundation', t = document.getElementById('lit-bar-text');
      b.hidden = !on; b.firstChild.textContent = glyph; b.setAttribute('aria-label', t ? t.textContent : 'Littera');
      var btn = b.closest('button'); if (btn.getAttribute('aria-label')) btn.setAttribute('aria-label', on && t ? 'Konto, ' + t.textContent : 'Konto');
    });
    btns.forEach(function (b) { b.hidden = !on; b.firstChild.textContent = icon ? icon.textContent : 'foundation'; });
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
      var back = btns.concat(accBtns).filter(function (b) { return b.offsetParent; })[0]; if (back) back.focus({ preventScroll: true });
    }, { once: true });
  }
  if (lit && acc) {
    lit.addEventListener('click', function (e) { var b = e.target.closest('button'); if (e.target === lit || (b && (b.id === 'lit-drawer-close' || b.id === 'lit-drawer-save'))) closeAll(); });
    lit.addEventListener('cancel', closeAll);
  }
})();
