/* Golden scratch card. Calls onReveal once enough foil has been scratched away. */
window.Scratch = (() => {
  function init(onReveal) {
    const card = document.getElementById("scratchCard");
    const canvas = document.getElementById("scratchCanvas");
    const prize = document.getElementById("scratchPrize");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let drawing = false, done = false, touched = false, prev = null, moves = 0, width = 0;

    function paint() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = card.clientWidth, h = card.clientHeight;
      if (!w || !h) return;
      width = w;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";

      const g = ctx.createLinearGradient(0, 0, w, h);
      [[0, "#b98a35"], [0.25, "#f3dc98"], [0.45, "#c99a43"], [0.68, "#f8e7ae"], [1, "#a97a2a"]]
        .forEach(([s, c]) => g.addColorStop(s, c));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 650; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,.45)" : "rgba(120,80,20,.28)";
        ctx.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
      }
      ctx.strokeStyle = "rgba(110,70,15,.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      ctx.fillStyle = "#5d3a0c";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.min(38, w / 9.5)}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillText("Scratch here", w / 2, h / 2 - 12);
      ctx.font = "500 11px Montserrat, sans-serif";
      ctx.fillText("✦  USE YOUR FINGER OR MOUSE  ✦", w / 2, h / 2 + 30);
      card.classList.add("ready");
    }

    function point(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function scratch(to) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "#000"; // fully opaque, so one pass removes the foil
      ctx.lineWidth = Math.max(40, width / 9);
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(to.x + 0.01, to.y);
      ctx.stroke();
      prev = to;
    }

    function cleared() {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let empty = 0, total = 0;
      for (let i = 3; i < data.length; i += 4 * 24) {
        total++;
        if (data[i] < 40) empty++;
      }
      return empty / total;
    }

    function reveal() {
      if (done) return;
      done = true;
      drawing = false;
      card.classList.add("revealed");
      prize.removeAttribute("aria-hidden");
      onReveal();
    }

    canvas.addEventListener("pointerdown", e => {
      if (done) return;
      drawing = touched = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) { /* not capturable */ }
      prev = point(e);
      scratch(prev);
    });
    canvas.addEventListener("pointermove", e => {
      if (!drawing) return;
      scratch(point(e));
      if (++moves % 6 === 0 && cleared() > 0.45) reveal();
    });
    ["pointerup", "pointercancel"].forEach(type =>
      canvas.addEventListener(type, () => {
        if (!drawing) return;
        drawing = false;
        if (cleared() > 0.45) reveal();
      })
    );

    // Repaint only when the width really changes (mobile address bars resize height constantly).
    window.addEventListener("resize", () => {
      if (!done && card.clientWidth !== width) paint();
    });

    paint();
    if (document.fonts) {
      document.fonts.load('600 30px "Cormorant Garamond"').then(() => { if (!touched && !done) paint(); }).catch(() => {});
    }
    return { reveal };
  }

  return { init };
})();
