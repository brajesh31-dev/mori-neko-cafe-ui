(() => {
  const root = document.querySelector('#quiet'),
    q = (s) => root.querySelector(s);
  let total = 30,
    remaining = 30,
    running = false,
    end = 0,
    raf = 0,
    finished = false;
  function draw() {
    const ratio = Math.max(0, remaining / total),
      secs = Math.ceil(remaining);
    q('#clock').textContent =
      String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0');
    q('#liquid').style.height = ratio * 95 + '%';
    q('#progress').value = ratio;
    q('#state').textContent = finished
      ? 'COMPLETE'
      : running
        ? 'RUNNING'
        : remaining === total
          ? 'READY'
          : 'PAUSED';
    q('#start').textContent = running
      ? 'Pause timer'
      : finished
        ? 'Start again'
        : remaining === total
          ? 'Start timer'
          : 'Resume timer';
    q('#start').setAttribute('aria-pressed', String(running));
    q('#speech').textContent = finished
      ? '“Your little break is complete.”'
      : running
        ? '“Enjoy your quiet moment.”'
        : '“A little moment to yourself.”';
  }
  function tick(t) {
    if (!running) return;
    remaining = Math.max(0, (end - t) / 1000);
    if (remaining <= 0) {
      running = false;
      finished = true;
      q('#status').textContent = 'Quiet break complete.';
      draw();
      return;
    }
    draw();
    raf = requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(raf);
    total = Number(q('#duration').value);
    remaining = total;
    running = false;
    finished = false;
    q('#status').textContent = 'Ready. Start when you want.';
    draw();
  }
  q('#duration').addEventListener('change', reset);
  q('#reset').addEventListener('click', reset);
  q('#start').addEventListener('click', () => {
    if (running) {
      remaining = Math.max(0, (end - performance.now()) / 1000);
      running = false;
      finished = remaining <= 0;
      cancelAnimationFrame(raf);
      q('#status').textContent = finished ? 'Quiet break complete.' : 'Paused.';
      draw();
      return;
    }
    if (finished) {
      remaining = total;
      finished = false;
    }
    running = true;
    end = performance.now() + remaining * 1000;
    q('#status').textContent = 'Timer running locally.';
    draw();
    raf = requestAnimationFrame(tick);
  });
  draw();
})();
