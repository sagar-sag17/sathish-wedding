/* Little golden particles drifting in the welcome (temple) scene, like dust in a sunbeam. */
(() => {
  const canvas = document.getElementById("motes");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.closest(".hero");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // One soft glowing dot, drawn once and stamped for every particle.
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const sc = sprite.getContext("2d");
  const glow = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, "rgba(255,244,214,1)");
  glow.addColorStop(.25, "rgba(255,214,130,.95)");
  glow.addColorStop(.55, "rgba(255,180,80,.32)");
  glow.addColorStop(1, "rgba(255,180,90,0)");
  sc.fillStyle = glow;
  sc.fillRect(0, 0, 64, 64);

  let W = 0, H = 0, motes = [], running = false, last = 0;

  const make = (anywhere) => ({
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : H + 10 + Math.random() * 40,
    r: 3.5 + Math.random() * 8,                    // glow radius in px
    rise: 6 + Math.random() * 16,                  // px per second, upwards
    sway: 6 + Math.random() * 18,
    phase: Math.random() * Math.PI * 2,
    drift: .25 + Math.random() * .6,
    tw: .6 + Math.random() * 1.6,                  // twinkle speed
    max: .6 + Math.random() * .4
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(90, Math.max(40, W * H / 10000)));
    motes = Array.from({ length: count }, () => make(true));
    if (!running) frame(performance.now(), true);
  }

  function frame(now, once) {
    const dt = Math.min(.05, (now - last) / 1000 || 0);
    last = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    for (const m of motes) {
      if (!once && !still) {
        m.y -= m.rise * dt;
        if (m.y < -20) Object.assign(m, make(false));
      }
      const x = m.x + Math.sin(t * m.drift + m.phase) * m.sway;
      const edge = Math.min(1, Math.max(0, Math.min(m.y, H - m.y) / (H * .12)));   // fade near top and bottom
      const a = m.max * edge * (.55 + .45 * Math.sin(t * m.tw + m.phase));
      if (a <= .01) continue;
      ctx.globalAlpha = a;
      ctx.drawImage(sprite, x - m.r * 2, m.y - m.r * 2, m.r * 4, m.r * 4);
    }
    ctx.globalAlpha = 1;
    if (running) requestAnimationFrame(frame);
  }

  function start() { if (running || still) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function stop() { running = false; }

  new ResizeObserver(resize).observe(hero);
  resize();
  if (!still) {
    // Only animate while the temple scene is on screen and the tab is visible.
    let seen = true;
    const sync = () => (seen && !document.hidden ? start() : stop());
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(hero);
    document.addEventListener("visibilitychange", sync);
    sync();
  }
})();
