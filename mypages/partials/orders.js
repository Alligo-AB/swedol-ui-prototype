/* Mock orders + order drawer, one source for startsida-koncept.html and orders.html. Styles: order-drawer.css + the page's .drawer-* rules. */
(function () {
  var ORDERS = {
    '': [
      { no: '100489', date: '2026-12-10', ref: 'Ref: Verkstad', st: ['Mottagen', 'neutral-grey'], sum: '2 150 kr', who: 'Alhan Selufi', ch: 'Webb' },
      { no: '100487', date: '2026-12-09', ref: 'Ref: Lager Huddinge', st: ['Behandlas', 'warning'], sum: '7 890 kr', who: 'Stina Carlström', ch: 'Webb' },
      { no: '100485', date: '2026-12-05', ref: 'Ref: Serviceteam', st: ['Plockad', 'info'], sum: '4 370 kr', who: 'Alexander Alpec', ch: 'Webb' },
      { no: '100482', date: '2026-12-03', ref: 'Ref: Lager Huddinge', st: ['Skickad', 'info'], sum: '12 480 kr', who: 'Stina Carlström', ch: 'Webb' },
      { no: '100471', date: '2026-11-28', ref: 'Ref: Verkstad', st: ['Levererad', 'success'], sum: '3 905 kr', who: 'Alhan Selufi', ch: 'Butik' },
      { no: '100455', date: '2026-11-19', ref: 'Ref: Lager Huddinge', st: ['Levererad', 'success'], sum: '21 340 kr', who: 'Stina Carlström', ch: 'Webb' },
      { no: '100448', date: '2026-11-14', ref: 'Ref: Serviceteam', st: ['Levererad', 'success'], sum: '5 620 kr', who: 'Alexander Alpec', ch: 'Webb' },
      { no: '100441', date: '2026-11-10', ref: 'Ref: Verkstad', st: ['Levererad', 'success'], sum: '1 480 kr', who: 'Alhan Selufi', ch: 'Butik' },
      { no: '100433', date: '2026-11-04', ref: 'Ref: Lager Huddinge', st: ['Levererad', 'success'], sum: '9 760 kr', who: 'Stina Carlström', ch: 'Webb' },
      { no: '100427', date: '2026-10-29', ref: 'Ref: Serviceteam', st: ['Levererad', 'success'], sum: '3 310 kr', who: 'Anders Dahl', ch: 'Butik' },
      { no: '100419', date: '2026-10-22', ref: 'Ref: Lager Huddinge', st: ['Levererad', 'success'], sum: '14 950 kr', who: 'Stina Carlström', ch: 'Webb' },
      { no: '100412', date: '2026-10-15', ref: 'Ref: Verkstad', st: ['Levererad', 'success'], sum: '2 690 kr', who: 'Alhan Selufi', ch: 'Webb' },
      { no: '100406', date: '2026-10-08', ref: 'Ref: Serviceteam', st: ['Levererad', 'success'], sum: '6 140 kr', who: 'Alexander Alpec', ch: 'Webb' },
      { no: '100398', date: '2026-10-01', ref: 'Ref: Lager Huddinge', st: ['Levererad', 'success'], sum: '8 225 kr', who: 'Anders Dahl', ch: 'Butik' }
    ],
    'Brofäste A': [
      { no: '100492', date: '2026-12-10', ref: 'Plats: Brofäste A', st: ['Mottagen', 'neutral-grey'], sum: '3 240 kr', who: 'Stina Carlström', ch: 'Webb' },
      { no: '100490', date: '2026-12-08', ref: 'Plats: Brofäste A', st: ['Behandlas', 'warning'], sum: '8 760 kr', who: 'Anders Dahl', ch: 'Webb' },
      { no: '100476', date: '2026-12-01', ref: 'Plats: Brofäste A', st: ['Levererad', 'success'], sum: '5 215 kr', who: 'Stina Carlström', ch: 'Butik' }
    ],
    'Brofäste D': [
      { no: '100488', date: '2026-12-09', ref: 'Plats: Brofäste D', st: ['Plockad', 'info'], sum: '6 980 kr', who: 'Alexander Alpec', ch: 'Webb' },
      { no: '100481', date: '2026-12-02', ref: 'Plats: Brofäste D', st: ['Skickad', 'info'], sum: '14 090 kr', who: 'Stina Carlström', ch: 'Webb' }
    ],
    'Schakt 2': [
      { no: '100484', date: '2026-12-04', ref: 'Plats: Schakt 2', st: ['Skickad', 'info'], sum: '6 430 kr', who: 'Alhan Selufi', ch: 'Webb' }
    ]
  };
  var MAIL = { 'Stina Carlström': 'stina.carlstrom@bolagsnamn.se', 'Alhan Selufi': 'alhan.selufi@firmane.bolags.se', 'Alexander Alpec': 'alex.alpec@bolagsnamn.se', 'Anders Dahl': 'anders.dahl@bolagsnamn.se' }; /* same people and addresses as users.html */
  var STEPS = ['Mottagen', 'Behandlas', 'Plockad', 'Skickad', 'Levererad'];
  var calm = matchMedia('(prefers-reduced-motion: reduce)'), from = null, mark = null;
  function $(id) { return document.getElementById(id); }
  function kr(n) { return n.toLocaleString('sv-SE') + ' kr'; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sumOf(o) { return +o.sum.replace(/\D/g, ''); }
  function dayAdd(d, n) { var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }
  function find(no) { for (var k in ORDERS) for (var i = 0; i < ORDERS[k].length; i++) if (ORDERS[k][i].no === no) return ORDERS[k][i]; }
  /* Article lines add up to the order sum excl. VAT */
  function lines(o) {
    var sum = sumOf(o), left = sum;
    var out = [['Arbetsbyxa Flexwork', 'Art.nr 4512-50 · Svart, stl 50', 799, .4, 'product-hantverksbyxa.jpg'],
      ['Skyddssko S3', 'Art.nr 7781-43 · Stl 43', 1295, .3, 'product-skyddssko.jpg'],
      ['Vinterhandske Pro', 'Art.nr 2290-09 · Stl 9', 89, .1, 'product-vinterhandske.jpg']].map(function (l) {
        var q = Math.max(1, Math.floor(sum * l[3] / l[2])); if (q * l[2] > left) return null;
        left -= q * l[2];
        return { name: l[0], meta: l[1], qty: q, price: l[2], total: q * l[2], img: l[4] };
      }).filter(Boolean);
    if (left > 0) out.push({ name: 'Förbrukningsmaterial', meta: 'Art.nr 9001', qty: 1, total: left });
    return out;
  }
  function count(o) { return lines(o).reduce(function (n, l) { return n + l.qty; }, 0); }
  function html(o) {
    var sum = sumOf(o), at = STEPS.indexOf(o.st[0]), lit = o.ref.indexOf('Plats: ') === 0, place = o.ref.replace(/^(Ref|Plats): /, ''), shop = o.ch === 'Butik';
    var rows = lines(o).map(function (l) {
      return '<li class="od-item">' + (l.img ? '<img src="/images/' + l.img + '" alt="">' : '<span class="ms" aria-hidden="true">inventory_2</span>') +
        '<span><strong>' + l.name + '</strong><small>' + l.meta + '</small><small>' + l.qty + ' st' + (l.price ? ' × ' + kr(l.price) : '') + '</small></span><b>' + kr(l.total) + '</b></li>';
    }).join('');
    var steps = STEPS.map(function (n, i) { return '<li style="--i:' + i + '" class="' + (i <= at ? 'is-done' : '') + '"' + (i === at ? ' aria-current="step"' : '') + '><span class="ms" aria-hidden="true">' + (i <= at ? 'check' : '') + '</span>' + n + '</li>'; }).join('');
    var who = [['Mottagen', o.who + (shop ? ' · butik Borås' : ' · webbshop'), 0], ['Behandlas', 'Swedol kundservice', 0], ['Plockad', shop ? 'Butik Borås' : 'Centrallager Örebro', 1], ['Skickad', shop ? 'Klar för upphämtning' : 'Kolli 1 av 1 · spårningsnr 00573' + o.no, 1], ['Levererad', shop ? 'Hämtad i butik' : 'Kvitterad av mottagaren', 3]];
    var log = who.slice(0, at + 1).reverse().map(function (w) { return '<li>' + w[0] + '<small>' + dayAdd(o.date, w[2]) + ' · ' + w[1] + '</small></li>'; }).join('');
    function box(t, d) { return '<div><dt>' + t + '</dt><dd>' + d.join('<br>') + '</dd></div>'; }
    return '<p class="od-meta"><span class="badge-basic badge-basic--small badge-basic--weak badge-basic--' + o.st[1] + '">' + o.st[0] + '</span><span>Lagd ' + o.date + '</span><span class="od-ch"><span class="ms" aria-hidden="true">' + (shop ? 'store' : 'package_2') + '</span>' + (shop ? 'Butiksköp' : 'Webborder') + '</span></p>' +
      '<ol class="od-steps">' + steps + '</ol>' +
      '<section><h3 class="od-h">Artiklar</h3><ul class="od-list">' + rows + '</ul>' +
      '<dl class="od-sum"><div><dt>Summa exkl. moms</dt><dd>' + kr(sum) + '</dd></div><div><dt>Frakt</dt><dd>0 kr</dd></div><div><dt>Moms 25 %</dt><dd>' + kr(Math.round(sum * .25)) + '</dd></div><div><dt>Totalt inkl. moms</dt><dd>' + kr(sum + Math.round(sum * .25)) + '</dd></div></dl></section>' +
      '<dl class="od-boxes">' +
        box('Leverans', [shop ? 'Hämtas i butik Borås' : 'Företagsleverans', esc(place), (at === 4 ? 'Levererad ' : 'Beräknad ') + dayAdd(o.date, 3)]) +
        box('Betalning', ['Faktura 30 dagar', at > 2 ? 'Fakturanr 50' + o.no.slice(2) : 'Faktureras vid leverans']) +
        box('Beställare', [o.who, MAIL[o.who]]) +
        box('Märkning', [(lit ? 'Littera: ' : 'Referens: ') + esc(place), 'Inköpsordernr IO-' + o.no.slice(2)]) +
      '</dl>' +
      '<section class="od-log"><h3 class="od-h">Händelser</h3><ul class="od-list">' + log + '</ul></section>';
  }
  function open(no, opener, row) {
    var o = find(no); if (!o) return;
    if (row && row === mark && $('od-panel').classList.contains('is-open')) return; /* same row again */
    if (mark) mark.classList.remove('is-open', 'is-closing'); if (from) from.removeAttribute('aria-current'); /* switching order while the drawer is open */
    from = opener; mark = row;
    if (row) { row.classList.remove('is-closing'); row.classList.add('is-open'); }
    opener.setAttribute('aria-current', 'true');
    $('od-title').textContent = 'Order ' + o.no;
    var body = $('od-body'); body.innerHTML = html(o); body.scrollTop = 0;
    [].forEach.call(body.querySelectorAll('.od-item, .od-sum, .od-boxes > div, .od-log'), function (el, i) { el.style.setProperty('--i', Math.min(i, 8)); el.classList.add('od-in'); });
    $('od-copy').classList.remove('is-done');
    var p = $('od-panel'); p.inert = false; $('od-overlay').classList.add('is-open'); p.classList.add('is-open');
    $('od-close').focus({ preventScroll: true });
  }
  function close() {
    var p = $('od-panel'); if (!p.classList.contains('is-open')) return;
    $('od-overlay').classList.remove('is-open'); p.classList.remove('is-open'); p.inert = true;
    if (mark) { var m = mark; m.classList.remove('is-open'); m.classList.add('is-closing'); setTimeout(function () { m.classList.remove('is-closing'); }, 1900); } /* mark fades out, see order-drawer.css */
    if (from) { from.removeAttribute('aria-current'); from.focus({ preventScroll: true }); }
  }
  function toCart() {
    window.ECO_MINICART.add({ id: 'demo-1', name: 'Arbetsbyxa Flexwork', desc: 'Svart, storlek 50', img: '/images/product-hantverksbyxa.jpg', price: 799, qty: 2, max: 99 });
    window.ECO_MINICART.add({ id: 'demo-2', name: 'Skyddshandske Pro', desc: 'Storlek 9', img: '/images/product-vinterhandske.jpg', price: 89, qty: 5, max: 99 });
    window.ECO_MINICART.open();
  }
  /* Copy button in a row: the drawer covers it, so keep the check until focus returns, then 1.6 s more */
  function copy(btn) {
    if (!window.ECO_MINICART) return;
    btn.focus(); /* the mini cart returns focus here when it closes (Safari does not focus on click) */
    toCart();
    btn.classList.add('is-done');
    btn.addEventListener('focus', function () { setTimeout(function () { btn.classList.remove('is-done'); }, 1600); }, { once: true });
    flash(btn, btn.closest('tr'));
  }
  /* The mini cart covers the row: flash it when the cart hands focus back to the opener */
  function flash(el, row) {
    if (!row) return;
    el.addEventListener('focus', function () { row.classList.remove('is-copied'); void row.offsetWidth; row.classList.add('is-copied'); }, { once: true });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', '<div id="od-overlay" class="drawer-overlay"></div>' +
      '<aside id="od-panel" class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="od-title" inert>' +
      '<div class="drawer-header"><div class="drawer-header__content"><h2 class="drawer-title" id="od-title">Order</h2></div>' +
      '<button type="button" class="drawer-close-btn" id="od-close" aria-label="Stäng"><span class="ms">close</span></button></div>' +
      '<div class="drawer-content" id="od-body"></div>' +
      '<div class="drawer-footer"><button type="button" class="drawer-save-btn" id="od-copy"><span class="dash-copy__ic" aria-hidden="true"><span class="ms">content_copy</span><span class="ms">check</span></span><span>Kopiera till varukorgen</span></button></div></aside>');
    $('od-close').addEventListener('click', close);
    /* No scrim: rows stay hoverable and clickable while the drawer is open. A click anywhere else outside the panel closes it. */
    document.addEventListener('click', function (e) {
      if ($('od-panel').classList.contains('is-open') && !e.target.closest('#od-panel, #ord-rows tr, a.dash-order')) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    $('od-copy').addEventListener('click', function () {
      var b = $('od-copy');
      if (!window.ECO_MINICART || b.classList.contains('is-done')) return;
      b.classList.add('is-done'); /* check shows, then the drawer hands over to the mini cart */
      setTimeout(function () { if (!$('od-panel').classList.contains('is-open')) return; close(); toCart(); flash(from, mark); }, calm.matches ? 0 : 700);
    });
  });
  window.ECO_ORDERS = { list: function (k) { return ORDERS[k] || []; }, open: open, copy: copy, count: count, sum: sumOf, kr: kr, esc: esc };
})();
