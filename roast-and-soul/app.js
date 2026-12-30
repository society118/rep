{
  const { id, options, start, open, confirm, text, i18n } = visits;
  const buttons = [...document.querySelectorAll(".m-item [data-add]")];
  const cart = [];
  function category(key) {
    for (const tab of document.querySelectorAll(".m-tab"))
      tab.setAttribute("aria-pressed", String(tab.dataset.cat === key));
    for (const card of document.querySelectorAll(".m-item"))
      card.hidden = card.dataset.cat !== key;
  }
  document.querySelectorAll(".m-tab,[data-jump]").forEach((el) => {
    el.onclick = () => category(el.dataset.jump || el.dataset.cat);
  });
  // Round each drink once so the total matches the sum of the displayed prices.
  function unit(uah) {
    const { rate, code } = i18n.currency;
    return code === "USD" ? Math.round(rate * uah * 2) / 2 : rate * uah;
  }
  function price(amount) {
    if (i18n.lang === "en") return "$" + amount.toFixed(2);
    return (
      amount.toLocaleString(i18n.currency.locale) +
      "\u00a0" +
      i18n.currency.symbol
    );
  }
  function renderCart() {
    const d = text(),
      list = id("c-list");
    document.querySelector(".cart-cnt").textContent = cart.length;
    id("order-form").hidden = !cart.length;
    id("choose").hidden = !!cart.length;
    list.textContent = cart.length ? "" : d.emptyCart;
    let total = 0;
    cart.forEach((index, i) => {
      const item = d.items[index],
        cost = unit(buttons[index].dataset.price);
      total += cost;
      const row = document.createElement("div");
      const name = document.createElement("span"),
        value = document.createElement("b"),
        remove = document.createElement("button");
      name.textContent = item[4];
      value.textContent = price(cost);
      remove.textContent = "×";
      remove.setAttribute("aria-label", d.remove + " " + item[4]);
      remove.dataset.rm = i;
      remove.onclick = () => {
        cart.splice(i, 1);
        renderCart();
      };
      row.append(name, value, remove);
      list.append(row);
    });
    id("c-tot").textContent = price(total);
  }
  function add(index) {
    cart.push(index);
    renderCart();
    open();
  }
  buttons.forEach((btn, index) => (btn.onclick = () => add(index)));
  id("featured").onclick = () => add(0);
  id("choose").onclick = () => id("modal").close();
  document
    .querySelectorAll("[data-open-cart]")
    .forEach((btn) => (btn.onclick = open));
  id("order-form").onsubmit = (e) => {
    e.preventDefault();
    if (!cart.length) return;
    const d = text();
    confirm(
      d.okTpl(
        id("f-name").value,
        cart.map((index) => d.items[index][4]).join(", "),
        d.milk[id("milk-sel").selectedIndex],
        d.time[id("time-sel").selectedIndex],
      ),
    );
    cart.length = 0;
    renderCart();
  };
  start((d) => {
    options("milk-sel", d.milk);
    options("time-sel", d.time);
    document
      .querySelectorAll("[data-uah]")
      .forEach((el) => (el.textContent = price(unit(el.dataset.uah))));
    renderCart();
  });
}
