/* Hand-built SVG decorations, so the page needs no image downloads. */
window.Art = (() => {
  // Small seeded random so the flowers look the same on every visit.
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function rose(x, y, r, hue) {
    const tones = {
      pink: ["#e9a3b0", "#f2bcc5", "#f8d3d8", "#c96b80"],
      red: ["#a3243f", "#bd3a54", "#d35c70", "#6f1027"],
      cream: ["#efdcc4", "#f7ead8", "#fdf6ea", "#cfae85"]
    }[hue];
    const petal = "M0 0C-.62-.18-.72-.92-.2-1C-.08-1.02 0-.94 0-.94S.08-1.02.2-1C.72-.92.62-.18 0 0Z";
    const ring = (count, scale, fill, offset) =>
      Array.from({ length: count }, (_, i) =>
        `<path d="${petal}" fill="${fill}" stroke="${tones[3]}" stroke-width=".025" transform="rotate(${offset + (360 / count) * i}) scale(${scale})"/>`
      ).join("");
    return `<g transform="translate(${x} ${y}) rotate(${(rand() * 360) | 0}) scale(${r})">
      ${ring(6, 1, tones[0], 0)}${ring(5, 0.76, tones[1], 33)}${ring(4, 0.54, tones[2], 10)}
      <circle r=".25" fill="${tones[1]}"/>
      <path d="M.02.01C-.1-.05-.04-.17.08-.13C.22-.07.17.15-.01.17C-.22.18-.28-.1-.12-.23" fill="none" stroke="${tones[3]}" stroke-width=".045" stroke-linecap="round"/>
    </g>`;
  }

  function leaf(x, y, len, angle, fill) {
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${len})">
      <path d="M0 0C.25-.34.72-.3 1 0C.72.3.25.34 0 0Z" fill="${fill}"/>
      <path d="M.05 0H.85" stroke="#fff" stroke-opacity=".35" stroke-width=".025"/></g>`;
  }

  function jasmine(x, y, r) {
    const petals = [0, 72, 144, 216, 288]
      .map(a => `<ellipse cx="0" cy="-.6" rx=".34" ry=".6" fill="#fffdf7" stroke="#ddcfae" stroke-width=".07" transform="rotate(${a})"/>`)
      .join("");
    return `<g transform="translate(${x} ${y}) scale(${r})">${petals}<circle r=".22" fill="#e9bd4c"/></g>`;
  }

  /* Corner bouquet, drawn for the top-left corner; CSS mirrors it for the others. */
  function bouquet() {
    seed = 11;
    const greens = ["#7f9a72", "#9bb08a", "#617f5c", "#b3c29c"];
    let out = "";
    const stems = [[60, 60, 150, 12], [60, 60, 120, 42], [60, 60, 150, 76], [40, 90, 120, 94], [90, 40, 120, -4]];
    stems.forEach(([x, y, len, ang]) => {
      const a = (ang * Math.PI) / 180;
      const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
      out += `<path d="M${x} ${y}Q${(x + ex) / 2 + 14} ${(y + ey) / 2 - 14} ${ex} ${ey}" fill="none" stroke="#8a9f78" stroke-width="1.6"/>`;
      for (let t = 0.3; t <= 1; t += 0.17) {
        const px = x + (ex - x) * t + 6, py = y + (ey - y) * t - 6;
        out += leaf(px, py, 22 + rand() * 20, ang + (rand() > 0.5 ? 48 : -48), greens[(rand() * 4) | 0]);
      }
      out += jasmine(ex, ey, 6 + rand() * 3);
    });
    out += rose(48, 48, 56, "pink") + rose(122, 38, 32, "cream") + rose(34, 122, 35, "red") +
           rose(103, 96, 29, "pink") + rose(172, 30, 18, "red") + rose(28, 180, 20, "cream") +
           rose(150, 128, 14, "cream");
    [[88, 150], [160, 72], [70, 102], [132, 70], [200, 52], [52, 214]].forEach(([x, y]) => (out += jasmine(x, y, 6)));
    return `<svg viewBox="-14 -14 254 264" xmlns="http://www.w3.org/2000/svg">${out}</svg>`;
  }

  /* Mango-leaf and marigold garland. One tile, repeated across the top of the hero. */
  function thoranam() {
    seed = 23;
    let one = `<path d="M0 8Q30 20 60 8" fill="none" stroke="#8a6a2f" stroke-width="2"/>`;
    [8, 22, 38, 52].forEach((x, i) => {
      one += leaf(x, 13, i % 2 ? 40 : 32, 90 + (rand() * 10 - 5), i % 2 ? "#4f7a45" : "#678f52");
    });
    for (let x = 0; x <= 60; x += 10) {
      const y = 8 + Math.sin((x / 60) * Math.PI) * 6;
      one += `<circle cx="${x}" cy="${y}" r="6.5" fill="${(x / 10) % 2 ? "#f2a51f" : "#e57b17"}"/>
              <circle cx="${x}" cy="${y}" r="3.2" fill="#fbc23f"/>`;
    }
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='60' height='62' viewBox='0 0 60 62'>${one}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function mount() {
    const flowers = bouquet();
    document.querySelectorAll('[data-art="bouquet"]').forEach(el => (el.innerHTML = flowers));
    document.querySelectorAll('[data-art="thoranam"]').forEach(el => (el.style.backgroundImage = thoranam()));
  }

  return { mount, bouquet };
})();
