(function () {
  const row = document.getElementById('certs');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const move = function (d) { row.scrollBy({ left: d * 648, behavior: calm ? 'auto' : 'smooth' }); };
  document.getElementById('back').addEventListener('click', function () { move(-1); });
  document.getElementById('next').addEventListener('click', function () { move(1); });
})();
