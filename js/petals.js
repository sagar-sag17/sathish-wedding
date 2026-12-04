/* Falling rose petals on a full-screen canvas. Petals.shower() starts a burst. */
window.Petals = (() => {
  const canvas = document.getElementById("petals");
  const ctx = canvas.getContext("2d");
  const colors = [["#f6c1cb", "#d9647c"], ["#e8788d", "#a82a48"], ["#c8324f", "#7d0f2a"], ["#fde0e3", "#e99aa8"]];
  let petals = [], frame = 0, last = 0, W = 0, H = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makePetal(delay) {
    const size = 9 + Math.random() * 13;
    return {
      x: Math.random() * W,
      y: -30 - Math.random() * H * 0.35,
      size,
      delay,
      speed: 70 + Math.random() * 90 + size * 2,
      sway: 20 + Math.random() * 45,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2.4,
      flip: 1.2 + Math.random() * 2.6,
      color: colors[(Math.random() * colors.length) | 0]
    };
  }

  function draw(p, t) {
    const x = p.x + Math.sin(t * 1.4 + p.phase) * p.sway;
    ctx.save();
    ctx.translate(x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, 0.35 + Math.abs(Math.cos(t * p.flip + p.phase)) * 0.65); // tumbling
    const s = p.size;
    const g = ctx.createLinearGradient(0, -s, 0, s);
    g.addColorStop(0, p.color[0]);
    g.addColorStop(1, p.color[1]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.25, s * 0.25, -s * 0.85, -s, -s * 0.18, -s * 0.78);
    ctx.quadraticCurveTo(0, -s * 0.62, s * 0.18, -s * 0.78);
    ctx.bezierCurveTo(s * 0.85, -s, s * 1.25, s * 0.25, 0, s);
    ctx.fill();
    ctx.restore();
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    petals = petals.filter(p => {
      if (p.delay > 0) { p.delay -= dt; return true; }
      p.y += p.speed * dt;
      p.rot += p.spin * dt;
      draw(p, t);
      return p.y < H + 40;
    });
    frame = petals.length ? requestAnimationFrame(tick) : 0;
    if (!frame) ctx.clearRect(0, 0, W, H);
  }

  function shower() {
    resize();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = calm ? 35 : Math.min(260, Math.max(130, Math.round(W / 5)));
    for (let i = 0; i < count && petals.length < 450; i++) {
      // First third falls immediately, the rest keeps raining for a few seconds.
      petals.push(makePetal(i < count / 3 ? Math.random() * 0.4 : Math.random() * 5));
    }
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  window.addEventListener("resize", resize);
  resize();
  return { shower };
})();
