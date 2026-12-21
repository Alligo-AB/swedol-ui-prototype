/* Sticky table header for a sideways-scrolling table wrap. Usage: ECO_STICKYHEAD(wrapEl). CSS: /components/css/sticky-table-head.css
   Keeps a fixed copy of the thead (.table-sticky-head) under the site header bar (and under the main menu while it is slid in),
   in sync with the wrap's sideways scroll and its has-left/right-overflow classes. Clicks on the copy are forwarded to the real header cell. From 769px. */
(function () {
  var MIRROR = ['has-overflow', 'has-left-overflow', 'has-right-overflow'];
  window.ECO_STICKYHEAD = function (wrap) {
    var tbl = wrap.querySelector('table'), st = document.createElement('div'), settle;
    st.className = 'table-sticky-head'; st.setAttribute('aria-hidden', 'true');
    st.innerHTML = '<table class="' + tbl.className + '"><thead>' + tbl.tHead.innerHTML + '</thead></table>';
    document.body.appendChild(st);
    function update() {
      var hd = document.querySelector('.site-header__top'), nav = document.querySelector('.site-header__nav'), top = hd ? hd.offsetHeight : 0;
      if (nav) { var nb = nav.getBoundingClientRect(); if (nb.top >= 0 && nb.bottom > top) top = nb.bottom; } // main menu slides in on scroll up
      var r = wrap.getBoundingClientRect(), h = tbl.tHead.offsetHeight, on = innerWidth > 768 && r.top < top && r.bottom > top + h;
      MIRROR.forEach(function (c) { st.classList.toggle(c, wrap.classList.contains(c)); });
      st.classList.toggle('is-on', on);
      if (!on) return;
      st.style.top = top + 'px'; st.style.left = r.left + 'px'; st.style.width = wrap.clientWidth + 'px';
      st.firstChild.style.width = tbl.offsetWidth + 'px';
      [].forEach.call(tbl.tHead.rows[0].cells, function (c, i) {
        var k = st.firstChild.tHead.rows[0].cells[i];
        if (k.className !== c.className) k.className = c.className;   // hidden columns, sort state
        if (k.innerHTML !== c.innerHTML) k.innerHTML = c.innerHTML;
        k.style.width = c.offsetWidth + 'px';
      });
      st.scrollLeft = wrap.scrollLeft;
    }
    addEventListener('scroll', function () { update(); clearTimeout(settle); settle = setTimeout(update, 400); }, { passive: true }); // 2nd pass: the menu animation ends after the last scroll event
    addEventListener('resize', update);
    wrap.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(tbl);
    st.addEventListener('click', function (e) {
      var th = e.target.closest('th'); if (!th) return;
      var real = tbl.tHead.rows[0].cells[[].indexOf.call(th.parentNode.cells, th)];
      (real.querySelector('button, a, .sort-icon') || real).click();
    });
    return update;
  };
})();
