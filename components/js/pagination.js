/* ECO pagination behavior. Skill: eco-pagination. Link it, do not copy it: <script src="/components/js/pagination.js"></script> */
function updatePagination(key, visible, total) {
  document.getElementById(key + '-pagination-count').textContent = visible;
  document.getElementById(key + '-pagination-bar').style.width = (total ? (visible / total) * 100 : 0) + '%';
  var btn = document.querySelector('#pagination-' + key + ' button');
  if (btn) btn.disabled = visible >= total; // nothing more to load: the button stays, disabled
}

/* Stagger the items a "show more" click just added (rows, cards, list items). cols = items per row in a grid (default 1 = one after another);
   the delay then runs per column, then per row. Call it right after the items are visible. CSS: .pagination-new in pagination.css. */
function revealPaginated(items, cols) {
  cols = cols || 1;
  Array.prototype.forEach.call(items, function (el, i) {
    el.style.setProperty('--i', (i % cols) + Math.floor(i / cols));
    el.classList.add('pagination-new');
    el.addEventListener('animationend', function done() { el.classList.remove('pagination-new'); el.removeEventListener('animationend', done); });
  });
}
