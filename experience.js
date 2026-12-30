(function () {
  const row = document.getElementById('certs');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move = function (d) {
    const x = row.scrollLeft, w = row.clientWidth * 0.8, c = Array.from(row.children);
    const at = c.map(function (e) { return e.offsetLeft - c[0].offsetLeft; });
    const ahead = d > 0 ? at.filter(function (p) { return p > x + 8; }) : at.filter(function (p) { return p < x - 8; }).reverse();
    const near = ahead.filter(function (p) { return Math.abs(p - x) <= w; });
    const to = near.length ? near[near.length - 1] : ahead[0];
    if (to !== undefined) row.scrollTo({ left: to, behavior: calm ? 'auto' : 'smooth' });
  };
  document.getElementById('back').addEventListener('click', function () { move(-1); });
  document.getElementById('next').addEventListener('click', function () { move(1); });
})();
