/* Page wiring: text from config, event cards, countdown. */
(() => {
  const cfg = window.WEDDING;
  const $ = s => document.querySelector(s);
  const IST = "Asia/Kolkata";
  const fmt = (date, options) => new Intl.DateTimeFormat("en-GB", { timeZone: IST, ...options }).format(date);

  // Names & parents
  document.querySelectorAll("[data-bind]").forEach(node => {
    const value = node.dataset.bind.split(".").reduce((o, k) => o?.[k], cfg);
    node.textContent = value || "";
    node.hidden = !value;
  });
  // Hide a whole block (e.g. "Son of …") when its detail is left empty in config.js
  document.querySelectorAll("[data-if]").forEach(node => {
    node.hidden = !node.dataset.if.split(".").reduce((o, k) => o?.[k], cfg);
  });

  const events = cfg.events.map(e => ({ ...e, from: new Date(e.start), to: new Date(e.end) }));
  const [first, last] = [events[0], events[events.length - 1]];

  // Scratch card text
  $("#prizeDays").textContent = events.map(e => fmt(e.from, { day: "numeric" })).join(" & ");
  $("#prizeMonth").textContent = fmt(last.from, { month: "long", year: "numeric" });
  $(".prize-sub").replaceChildren(...events.map(e => {
    const line = document.createElement("span");
    line.textContent = `${e.title} · ${fmt(e.from, { weekday: "short", day: "numeric", month: "short" })}`;
    return line;
  }));

  // Event cards
  const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const icons = {
    reception: `<svg viewBox="0 0 64 64"><path d="M14 10h16l-1 13a7 7 0 0 1-14 0ZM22 30v20M14 52h16M36 14l15 4-4 12a7 7 0 0 1-13-4ZM40 32l-5 19M27 49l15 5"/></svg>`,
    marriage: `<svg viewBox="0 0 64 64"><circle cx="25" cy="38" r="15"/><circle cx="41" cy="38" r="15"/><path d="M25 23l-6-8 6-6 6 6ZM48 8v8M44 12h8"/></svg>`
  };

  $("#eventGrid").replaceChildren(...events.map(e => {
    const card = document.createElement("article");
    card.className = `event ${e.id}`;
    card.innerHTML = `
      <p class="ev-day"></p>
      <p class="ev-num"></p>
      <p class="ev-month"></p>
      <p class="ev-year"></p>
      <span class="ev-rule" aria-hidden="true"></span>
      <div class="ev-item">
        <span class="ev-icon" aria-hidden="true">${icons[e.id] || icons.marriage}</span>
        <div class="ev-text">
          <p class="event-time"></p>
          <h3></h3>
        </div>
      </div>
      <p class="event-venue"></p>
      <div class="event-actions"></div>`;
    card.querySelector("h3").textContent = e.title;
    card.querySelector(".ev-day").textContent = fmt(e.from, { weekday: "long" });
    card.querySelector(".ev-num").textContent = fmt(e.from, { day: "numeric" });
    card.querySelector(".ev-month").textContent = fmt(e.from, { month: "long" });
    card.querySelector(".ev-year").textContent = fmt(e.from, { year: "numeric" });
    card.querySelector(".event-time").textContent = e.timeLabel;

    const place = [e.venue, e.address].filter(Boolean);
    const venue = card.querySelector(".event-venue");
    venue.textContent = place.length ? place.join("\n") : "Venue details coming soon";

    const actions = card.querySelector(".event-actions");
    const link = (label, href, cls) => {
      const a = document.createElement("a");
      Object.assign(a, { textContent: label, href, className: cls, target: "_blank", rel: "noopener" });
      actions.append(a);
    };
    const mapUrl = e.mapUrl || (place.length ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.join(", "))}` : "");
    if (mapUrl) link("Get location", mapUrl, "btn");
    const query = new URLSearchParams({
      action: "TEMPLATE",
      text: `${cfg.bride.name} & ${cfg.groom.name} – ${e.title}`,
      dates: `${stamp(e.from)}/${stamp(e.to)}`,
      location: place.join(", ")
    });
    link("Add to calendar", `https://calendar.google.com/calendar/render?${query}`, mapUrl ? "btn ghost" : "btn");
    return card;
  }));

  // Stacking cards: each card sticks, the next slides over it, and the one underneath settles back a little
  const stack = [...document.querySelectorAll("#eventGrid .event")];
  stack.forEach((card, i) => card.style.setProperty("--i", i));
  if (stack.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const settle = () => {
      stack.forEach((card, i) => {
        const next = stack[i + 1];
        if (!next) return;
        const stuck = parseFloat(getComputedStyle(card).top) || 0;
        const t = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - stuck) / card.offsetHeight));
        card.style.transform = `scale(${1 - .05 * t})`;
        card.style.filter = `brightness(${1 - .05 * t})`;
      });
    };
    addEventListener("scroll", settle, { passive: true });
    addEventListener("resize", settle);
    settle();
  }

  // Countdown to whichever celebration comes next
  const units = { days: 864e5, hours: 36e5, minutes: 6e4, seconds: 1e3 };
  function tick() {
    const now = Date.now();
    const next = events.find(e => now < e.to);
    const label = $("#countdownLabel");
    const grid = $("#countdown");
    if (!next) {
      label.textContent = "We’re married! Thank you for your love and blessings.";
      grid.hidden = true;
      return;
    }
    if (now >= next.from) {
      label.textContent = `The ${next.title} is happening now ✨`;
      grid.hidden = true;
      return;
    }
    grid.hidden = false;
    label.textContent = next === first ? `Counting down to our ${next.title}` : `Next up: the ${next.title}`;
    let rest = next.from - now;
    for (const [unit, size] of Object.entries(units)) {
      const value = Math.floor(rest / size);
      rest -= value * size;
      grid.querySelector(`[data-unit="${unit}"]`).textContent = String(value).padStart(2, "0");
    }
  }
  tick();
  setInterval(tick, 1000);

  Art.mount();
  Gallery.init(cfg.photos);
  DressCode.init(cfg);

  const card = Scratch.init(() => {
    Petals.shower();
    navigator.vibrate?.(60);
    $("#countdownWrap").hidden = false;
    $("#revealBtn").hidden = true;
    $("#scratchHint").textContent = "It’s a date! We can’t wait to see you.";
    $("#revealStatus").textContent = "Date revealed: " + events.map(e =>
      `${e.title} on ${fmt(e.from, { day: "numeric", month: "long", year: "numeric" })}`).join(", ");
  });
  $("#revealBtn").addEventListener("click", card.reveal);
  $("#replayBtn").addEventListener("click", Petals.shower);

  // Gentle fade-in as sections scroll into view
  if ("IntersectionObserver" in window) {
    const seen = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); seen.unobserve(en.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll("main > section:not(.hero), .closing").forEach(s => {
      s.classList.add("fade");
      seen.observe(s);
    });
  }
})();
