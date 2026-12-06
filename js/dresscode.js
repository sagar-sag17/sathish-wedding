/* Guest dress code: pick a celebration and Women / Men, then a colour. Each colour has its own outfit photos. */
window.DressCode = (() => {
  function init(config) {
    const data = config.dressCode;
    const el = id => document.getElementById(id);
    const state = { side: "bride", event: "reception", who: "women", outfit: 0, colour: 0 };

    const side = () => data.sides[state.side];
    const rack = () => data[state.event][state.who];
    const colour = () => rack().colours[state.colour];
    const eventTitle = () => config.events.find(e => e.id === state.event)?.title || state.event;
    const photo = (i, c = colour()) => `photos/dress/${state.who}-${c.id}-${i + 1}.jpg`;

    function drawLooks() {
      const c = colour();
      [...el("looks").children].forEach((card, i) => {
        const img = card.querySelector("img");
        img.src = photo(i, c);
        img.alt = `${rack().outfits[i]} in ${c.name}`;
      });
    }

    function summary() {
      const c = colour(), outfit = rack().outfits[state.outfit];
      el("colourChoice").textContent = c.name;
      el("colourNote").textContent = c.note;
      el("myLook").textContent = `Your look: ${outfit} in ${c.name}`;
      [...el("swatches").children].forEach((b, i) => b.setAttribute("aria-pressed", i === state.colour));
      [...el("looks").children].forEach((card, i) => card.setAttribute("aria-pressed", i === state.outfit));
      const text = `I’m a guest from the ${side().label} at ${config.bride.name} & ${config.groom.name}’s ${eventTitle()}! ` +
        `My outfit: ${outfit} in ${c.name}. What are you wearing? \u{1F339}`;
      const url = location.protocol.startsWith("http") ? `\n${location.href.split("#")[0]}` : "";
      el("shareBtn").href = "https://wa.me/?text=" + encodeURIComponent(text + url);
    }

    function render() {
      el("sideNote").textContent = side().note;
      el("dressTip").textContent = rack().tip;
      state.colour = Math.min(state.colour, rack().colours.length - 1);
      state.outfit = Math.min(state.outfit, rack().outfits.length - 1);

      el("swatches").replaceChildren(...rack().colours.map((c, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "swatch";
        b.setAttribute("aria-label", c.name);
        b.style.setProperty("--c", c.hex);
        if (c.swatch) b.style.backgroundImage = `url("${c.swatch}")`;
        b.append(Object.assign(document.createElement("span"), { textContent: c.name }));
        b.addEventListener("click", () => { state.colour = i; drawLooks(); summary(); });
        return b;
      }));

      el("looks").replaceChildren(...rack().outfits.map((name, i) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "look";
        const img = new Image();
        img.draggable = false; img.decoding = "async";
        const cap = document.createElement("span");
        cap.textContent = name;
        card.append(img, cap);
        card.addEventListener("click", () => { state.outfit = i; summary(); });
        return card;
      }));
      el("looks").scrollTo({ left: 0 });
      drawLooks();
      summary();
    }

    function bind(groupId, key, attr, before) {
      const group = el(groupId);
      group.addEventListener("click", e => {
        const button = e.target.closest("button");
        if (!button) return;
        state[key] = button.dataset[attr];
        before?.();
        [...group.querySelectorAll("button")].forEach(b => b.setAttribute("aria-pressed", b === button));
        render();
      });
    }
    bind("sideToggle", "side", "side", () => {            // each side opens on its own rack, but Women / Men can still be switched
      state.who = side().who;
      state.colour = 0;
      [...el("whoToggle").querySelectorAll("button")].forEach(b => b.setAttribute("aria-pressed", b.dataset.who === state.who));
    });
    bind("eventToggle", "event", "event");
    bind("whoToggle", "who", "who");

    el("surpriseBtn").addEventListener("click", () => {
      const pick = (n, not) => { let i; do i = Math.floor(Math.random() * n); while (n > 1 && i === not); return i; };
      state.colour = pick(rack().colours.length, state.colour);
      state.outfit = pick(rack().outfits.length, state.outfit);
      drawLooks(); summary();
    });

    render();
  }

  return { init };
})();
