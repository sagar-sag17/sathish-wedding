/* The closed door. "Open the Invitation" swings it open slowly, then the welcome scene is revealed. */
(() => {
  const $ = s => document.querySelector(s);
  const gate = $("#gate"), button = $("#openBtn"), page = $("main");
  if (!gate || !button) return;

  const root = document.documentElement;
  const finish = () => {
    gate.remove();
    root.classList.remove("locked");
    page.inert = false;
    window.scrollTo(0, 0);
  };

  page.inert = true;

  button.addEventListener("click", () => {
    document.body.classList.add("is-open");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();

    button.disabled = true;
    gate.classList.add("opening");
    navigator.vibrate?.(40);
    setTimeout(finish, 4400);
  }, { once: true });
})();
