(function () {
  const LOW = 10, HIGH = 25, TICK = 170, REST = 10000;
  const KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'];
  const slider = document.getElementById('angle'), label = document.getElementById('deg');
  const frames = Array.from(document.querySelectorAll('img[data-deg]'));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = LOW, auto = false, dir = 1, pause = 0, held = false, tick, wait;
  function show() {
    frames.forEach(function (f) {
      f.style.transition = auto ? 'opacity ' + TICK + 'ms linear' : 'none';
      f.style.opacity = Number(f.dataset.deg) <= angle ? 1 : 0;
    });
    slider.step = auto ? 0.5 : 5;
    slider.value = angle;
    label.textContent = Math.round(angle) + '\u00b0';
  }
  function step() {
    if (pause > 0) { pause -= 1; return; }
    if (angle > HIGH) { angle = Math.max(HIGH, angle - 5); dir = -1; }
    else if (angle < LOW) { angle = Math.min(LOW, angle + 5); dir = 1; }
    else {
      angle = Math.min(HIGH, Math.max(LOW, angle + dir * 0.5));
      if (angle === HIGH || angle === LOW) { dir = angle === HIGH ? -1 : 1; pause = 3; }
    }
    show();
  }
  function play() { clearInterval(tick); auto = true; pause = 0; tick = setInterval(step, TICK); }
  function stop() {
    clearInterval(tick); clearTimeout(wait);
    if (auto) { auto = false; angle = Math.round(angle / 5) * 5; show(); }
    if (!held && !calm) wait = setTimeout(play, REST);
  }
  function release() { if (held) { held = false; stop(); } }
  slider.addEventListener('pointerdown', function () { held = true; stop(); });
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  slider.addEventListener('keydown', function (e) { if (KEYS.includes(e.key)) stop(); });
  slider.addEventListener('input', function () {
    const v = Math.round(Number(slider.value) / 5) * 5;
    stop(); angle = v; show();
  });
  document.getElementById('learn').addEventListener('click', function () {
    const next = document.getElementById('station-numbers').closest('section');
    next.style.scrollMarginTop = 16 - parseFloat(getComputedStyle(next).paddingTop) + 'px';
    next.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  });
  show();
  if (!calm) play();
})();
