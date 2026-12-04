/* Guest dress code: guests pick their side, an outfit and a colour. Photos are recoloured ahead of time. */
window.DressCode = (() => {
  function init(config) {
    const data = config.dressCode;
    const el = id => document.getElementById(id);
    const state = { side: "bride", event: "reception", who: "women", outfit: 0, colour: 0 };

    const theme = () => data[state.side][state.event];
    const rack = () => theme()[state.who];
    const eventTitle = () => config.events.find(e => e.id === state.event)?.title || state.event;

    // tools/recolour.py makes dyed/<photo>_<hex>.jpg for every swatch, and dyed/<photo>.jpg in the original colour.
    const dyed = (src, hex) => src.replace(/([^\/]+)\.\w+$/, `dyed/$1_${hex.slice(1).toLowerCase()}.jpg`);
    const plain = src => src.replace(/([^\/]+)\.\w+$/, "dyed/$1.jpg");

    // Load off-screen first, so the old picture stays until the new colour is ready.
    function show(img, src, hex) {
      const tries = [dyed(src, hex), plain(src), src];
      if (img.dataset.wanted === tries[0]) return;
      img.dataset.wanted = tries[0];
      const attempt = i => {
        const loader = new Image();
        loader.onload = () => { if (img.dataset.wanted === tries[0]) img.src = tries[i]; };
        loader.onerror = () => { if (i + 1 < tries.length) attempt(i + 1); };
        loader.src = tries[i];
      };
      attempt(0);
    }

    function paint() {
      const [colour, hex] = rack().colours[state.colour];
      const [outfit] = rack().looks[state.outfit];
      const side = data[state.side].label;

      [...el("looks").children].forEach((b, i) => {
        const [name, src] = rack().looks[i];
        b.setAttribute("aria-pressed", i === state.outfit);
        b.querySelector("img").alt = `${name} in ${colour}`;
        show(b.querySelector("img"), src, hex);
      });
      el("colourChoice").textContent = colour;
      [...el("swatches").children].forEach((b, i) => b.setAttribute("aria-pressed", i === state.colour));
      el("myLook").textContent = `Your look: ${outfit} in ${colour}`;

      const text = `I\u2019m a guest from the ${side} at ${config.bride.name} & ${config.groom.name}\u2019s ${eventTitle()}! ` +
        `My outfit: ${outfit} in ${colour} (${theme().theme} theme). What are you wearing? \u{1F339}`;
      const url = location.protocol.startsWith("http") ? `\n${location.href.split("#")[0]}` : "";
      el("shareBtn").href = "https://wa.me/?text=" + encodeURIComponent(text + url);
    }

    function render() {
      el("themeName").textContent = theme().theme;
      el("stageSide").textContent = `${data[state.side].label} guests \u00b7 ${eventTitle()}`;
      el("stage").className = `stage ${state.event}`;
      el("dressTip").textContent = rack().tip;

      el("looks").replaceChildren(...rack().looks.map(([name], i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "look";
        b.append(new Image(), Object.assign(document.createElement("span"), { textContent: name }));
        b.addEventListener("click", () => { state.outfit = i; paint(); });
        return b;
      }));

      el("swatches").replaceChildren(...rack().colours.map(([name, hex], i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.style.setProperty("--c", hex);
        b.setAttribute("aria-label", name);
        b.append(document.createElement("i"), Object.assign(document.createElement("span"), { textContent: name }));
        b.addEventListener("click", () => { state.colour = i; paint(); });
        return b;
      }));
      paint();
    }

    function bindToggle(id, key) {
      const buttons = [...el(id).querySelectorAll("button")];
      buttons.forEach(b => b.addEventListener("click", () => {
        if (state[key] === b.dataset[key]) return;
        state[key] = b.dataset[key];
        state.colour = 0;
        if (key !== "side") state.outfit = 0;
        buttons.forEach(o => o.setAttribute("aria-pressed", o === b));
        render();
      }));
    }

    bindToggle("sideToggle", "side");
    bindToggle("eventToggle", "event");
    bindToggle("whoToggle", "who");

    const another = (now, length) => length < 2 ? 0 : (now + 1 + Math.floor(Math.random() * (length - 1))) % length;
    let spinning = false;
    el("surpriseBtn").addEventListener("click", () => {
      if (spinning) return;
      spinning = true;
      const key = () => `${state.side}/${state.event}/${state.who}`;
      const started = key();
      let n = 0;
      const timer = setInterval(() => {
        if (key() === started) {
          state.outfit = another(state.outfit, rack().looks.length);
          state.colour = another(state.colour, rack().colours.length);
          paint();
        }
        if (++n === 8 || key() !== started) { clearInterval(timer); spinning = false; }
      }, 160);
    });

    render();
  }

  return { init };
})();
