/* Swipeable photo carousel with a full-screen viewer. */
window.Gallery = (() => {
  function placeholder(i) {
    const hues = [345, 28, 150, 275, 200];
    const h = hues[i % hues.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 400 500">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="hsl(${h},55%,90%)"/><stop offset="1" stop-color="hsl(${h},38%,72%)"/></linearGradient></defs>
      <rect width="400" height="500" fill="url(#g)"/>
      <path d="M90 420V230a110 110 0 0 1 220 0v190" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
      <text x="200" y="260" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="46" fill="#7a1f35">K &amp; S</text>
      <text x="200" y="312" text-anchor="middle" font-family="Georgia,serif" font-size="19" fill="#7a1f35">Photo coming soon</text>
    </svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function init(photos) {
    const section = document.getElementById("gallery");
    if (!photos.length) { section.hidden = true; return; }

    const track = document.getElementById("track");
    const box = document.getElementById("lightbox");
    let active = 0, open = 0;

    // The frame stays put; the photos slide inside it.
    const slides = photos.map((photo, i) => {
      const slide = document.createElement("button");
      slide.type = "button";
      slide.className = "slide";
      slide.setAttribute("aria-label", `View photo ${i + 1}: ${photo.caption}`);
      const img = new Image();
      img.alt = photo.caption;
      img.draggable = false;
      img.loading = i < 2 ? "eager" : "lazy";
      img.onerror = () => { img.onerror = null; img.src = placeholder(i); };
      img.src = photo.src;
      slide.append(img);
      slide.addEventListener("click", () => show(i));
      track.append(slide);
      return slide;
    });

    const wrap = i => (i + photos.length) % photos.length;

    function mark(i) { active = i; }

    function go(i, smooth = true) {
      i = wrap(i);
      track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? "smooth" : "auto" });
      mark(i);
    }

    // Remember which photo is showing after a finger swipe.
    track.addEventListener("scroll", () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== active && i >= 0 && i < photos.length) mark(i);
    }, { passive: true });

    section.querySelector(".prev").addEventListener("click", () => go(active - 1));
    section.querySelector(".next").addEventListener("click", () => go(active + 1));
    window.addEventListener("resize", () => go(active, false));

    function show(i) {
      open = wrap(i);
      const img = slides[open].querySelector("img");
      box.querySelector("img").src = img.src;
      box.querySelector("img").alt = img.alt;
      box.querySelector("figcaption").textContent = photos[open].caption;
      if (!box.open) box.showModal();
    }

    box.querySelector(".prev").addEventListener("click", () => show(open - 1));
    box.querySelector(".next").addEventListener("click", () => show(open + 1));
    box.querySelector(".lb-close").addEventListener("click", () => box.close());
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") show(open - 1);
      if (e.key === "ArrowRight") show(open + 1);
    });
    box.addEventListener("close", () => go(open, false));

    let startX = null;
    box.addEventListener("pointerdown", e => (startX = e.clientX));
    box.addEventListener("pointerup", e => {
      if (startX !== null && Math.abs(e.clientX - startX) > 50) show(open + (e.clientX < startX ? 1 : -1));
      startX = null;
    });

    mark(0);
  }

  return { init };
})();
