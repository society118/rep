const visits = (() => {
  const id = (name) => document.getElementById(name);
  const i18n = window.E1loyI18n;
  const menu = id("mobile-menu"),
    toggle = id("menu-toggle"),
    modal = id("modal");
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.onclick = () => setMenu(menu.hidden);
  document.addEventListener("click", (event) => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  function options(name, values) {
    const field = id(name),
      selected = field.selectedIndex;
    field.replaceChildren(...values.map((v, i) => new Option(v, i)));
    field.selectedIndex = Math.max(selected, 0);
  }
  const text = () => copy[i18n.lang];
  function start(onLanguage) {
    window.addEventListener("e1loy:langchange", () => {
      const d = text();
      document.title = d.__title;
      document.querySelectorAll("[data-copy]").forEach((node) => {
        node.textContent = node.dataset.copy
          .split(".")
          .reduce((o, k) => o[k], d);
      });
      document
        .querySelectorAll("[data-aria]")
        .forEach((node) =>
          node.setAttribute("aria-label", d[node.dataset.aria]),
        );
      onLanguage(d);
    });
    i18n.init(null, { mount: ".tools", prepend: true });
  }
  function open() {
    id("form-wrap").hidden = false;
    id("ok-wrap").hidden = true;
    modal.setAttribute("aria-labelledby", "dialog-title");
    modal.showModal();
    modal.scrollTop = 0;
  }
  function confirm(message) {
    id("ok-msg").textContent = message;
    id("form-wrap").hidden = true;
    id("ok-wrap").hidden = false;
    modal.setAttribute("aria-labelledby", "success-title");
    modal.querySelector("form").reset();
    id("ok-close").focus();
  }
  id("m-close").onclick = id("ok-close").onclick = () => modal.close();
  modal.onclick = (event) => {
    if (event.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      modal.close();
  };
  return { id, options, start, open, confirm, text, i18n };
})();
