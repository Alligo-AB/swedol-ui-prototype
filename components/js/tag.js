/* ECO tag: removal motion for a Remove tag (skill eco-tag).
   ECO_TAG.remove(tagButton, done): the tag fades and shrinks, done() takes it out of the DOM (remove or re-render),
   then the tags that are left glide into the gap. Under prefers-reduced-motion done() runs at once. */
(function () {
  function ms(el, name, fallback) {
    var v = getComputedStyle(el).getPropertyValue(name).trim();
    return v ? parseFloat(v) * (v.slice(-2) === 'ms' ? 1 : 1000) : fallback;
  }
  function ease(el, name, fallback) { return getComputedStyle(el).getPropertyValue(name).trim() || fallback; }
  function key(el) { return el.getAttribute('aria-label') || el.textContent; }

  window.ECO_TAG = {
    remove: function (tag, done) {
      if (tag.dataset.leaving) return;
      if (!tag.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
      tag.dataset.leaving = '1';
      var row = tag.parentNode;
      var out = ms(tag, '--duration-fast-3', 150), glide = ms(tag, '--duration-fast-4', 200);
      var standard = ease(tag, '--ease-standard', 'cubic-bezier(.35, 0, .35, 1)');
      tag.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.8)' }],
        { duration: out, easing: ease(tag, '--ease-accelerate-generic', 'cubic-bezier(.36, .09, 1, .58)'), fill: 'forwards' });
      /* a timer, not onfinish: animation events do not fire in a background tab */
      setTimeout(function () {
        var from = {};
        [].forEach.call(row.children, function (c) { if (c !== tag) from[key(c)] = c.getBoundingClientRect(); });
        done();
        [].forEach.call(row.children, function (c) {
          var a = from[key(c)]; if (!a) return;
          var b = c.getBoundingClientRect(), x = a.left - b.left, y = a.top - b.top;
          if (x || y) c.animate([{ transform: 'translate(' + x + 'px,' + y + 'px)' }, { transform: 'none' }], { duration: glide, easing: standard });
        });
      }, out);
    }
  };
})();
