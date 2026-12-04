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
    const dots = document.getElementById("dots");
    const box = document.getElementById("lightbox");
    let active = 0, open = 0;

    const slides = photos.map((photo, i) => {
      const slide = document.createElement("button");
      slide.type = "button";
      slide.className = "slide";
      slide.setAttribute("aria-label", `View photo ${i + 1}: ${photo.caption}`);
      const img = new Image();
      img.alt = photo.caption;
      img.draggable = false;
      img.onerror = () => { img.onerror = null; img.src = placeholder(i); };
      img.src = photo.src;
      const caption = document.createElement("span");
      caption.textContent = photo.caption ? `“${photo.caption}”` : "";
      slide.append(img, caption);
      slide.addEventListener("click", () => (i === active ? show(i) : go(i)));
      track.append(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to photo ${i + 1}`);
      dot.addEventListener("click", () => go(i));
      dots.append(dot);
      return slide;
    });

    const wrap = i => (i + photos.length) % photos.length;

    function mark(i) {
      active = i;
      slides.forEach((s, n) => s.classList.toggle("active", n === i));
      [...dots.children].forEach((d, n) => d.setAttribute("aria-current", n === i));
    }

    function go(i, smooth = true) {
      const s = slides[wrap(i)];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
      mark(wrap(i));
    }

    // Keep dots in step with finger swipes.
    let timer;
    track.addEventListener("scroll", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const centre = track.scrollLeft + track.clientWidth / 2;
        const dist = s => Math.abs(s.offsetLeft + s.offsetWidth / 2 - centre);
        mark(slides.reduce((best, s, i) => (dist(s) < dist(slides[best]) ? i : best), 0));
      }, 90);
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

    // On wide screens start on the second photo, so there is a neighbour on both sides.
    requestAnimationFrame(() => go(window.innerWidth >= 820 && photos.length > 2 ? 1 : 0, false));
  }

  return { init };
})();
