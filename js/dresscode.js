/* Guest dress code: pick a celebration and Women / Men, then a colour. Each colour has one picture showing its three outfits. */
window.DressCode = (() => {
  function init(config) {
    const data = config.dressCode;
    const el = id => document.getElementById(id);
    const state = { side: "bride", event: "reception", who: "women", outfit: 0, colour: 0 };

    const side = () => data.sides[state.side];
    const rack = () => data[state.event][state.who];
    const colour = () => rack().colours[state.colour];
    const eventTitle = () => config.events.find(e => e.id === state.event)?.title || state.event;
    const picture = (folder, i) => `photos/${folder}/${state.event}-${state.who}-${i + 1}.jpg`;

    function press(group, active) {
      [...group.children].forEach((b, i) => b.setAttribute("aria-pressed", i === active));
    }

    // Everything that depends on the chosen colour.
    function drawColour() {
      const c = colour();
      el("lookCard").style.setProperty("--c", c.hex);
      el("fabric").style.backgroundImage = `url("${picture("swatches", state.colour)}")`;
      el("colourChoice").textContent = c.name;
      el("colourTagline").textContent = c.tagline;
      el("colourMood").textContent = c.mood;
      el("colourNote").textContent = c.note;
      el("lookPhoto").src = picture("dress", state.colour);
      el("lookPhoto").alt = `${c.outfits.join(", ")} in ${c.name}`;
      el("looks").replaceChildren(...c.outfits.map((name, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = name;
        b.addEventListener("click", () => { state.outfit = i; summary(); });
        return b;
      }));
      press(el("swatches"), state.colour);
      summary();
    }

    // The chosen outfit, and the message to share.
    function summary() {
      const c = colour(), outfit = c.outfits[state.outfit];
      press(el("looks"), state.outfit);
      el("myLook").textContent = `Your look: ${outfit} in ${c.name}`;
      const text = `I’m a guest from the ${side().label} at ${config.bride.name} & ${config.groom.name}’s ${eventTitle()}! ` +
        `My outfit: ${outfit} in ${c.name}. What are you wearing? \u{1F339}`;
      const url = location.protocol.startsWith("http") ? `\n${location.href.split("#")[0]}` : "";
      el("shareBtn").href = "https://wa.me/?text=" + encodeURIComponent(text + url);
    }

    function render() {
      el("sideNote").textContent = side().note;
      el("dressTip").textContent = rack().tip;
      state.colour = Math.min(state.colour, rack().colours.length - 1);

      el("swatches").replaceChildren(...rack().colours.map((c, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "swatch";
        const dot = document.createElement("i");
        dot.style.setProperty("--c", c.hex);
        dot.style.backgroundImage = `url("${picture("swatches", i)}")`;
        b.append(dot, c.name);
        b.addEventListener("click", () => { state.colour = i; drawColour(); });
        return b;
      }));

      drawColour();
    }

    // Tapping a person in the picture picks that outfit.
    el("lookPhoto").addEventListener("click", e => {
      const box = e.currentTarget.getBoundingClientRect();
      state.outfit = Math.max(0, Math.min(2, Math.floor((e.clientX - box.left) / box.width * 3)));
      summary();
    });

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
      state.outfit = pick(colour().outfits.length, state.outfit);
      drawColour();
    });

    render();
  }

  return { init };
})();
