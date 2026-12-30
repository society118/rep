{
  const { id, options, start, open, confirm, text, i18n } = visits;
  const date = id("f-date");
  function showBooking(button) {
    const now = new Date();
    date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    if (date.value < date.min) date.value = date.min;
    if (button.hasAttribute("data-book"))
      id("s-sel").selectedIndex = Number(button.dataset.book);
    if (button.hasAttribute("data-barber"))
      id("b-sel").selectedIndex = Number(button.dataset.barber);
    open();
  }
  document
    .querySelectorAll("[data-open-modal],[data-book],[data-barber]")
    .forEach((button) => {
      button.onclick = () => showBooking(button);
    });
  id("book-form").onsubmit = (e) => {
    e.preventDefault();
    const day = new Date(date.value + "T12:00:00").toLocaleDateString(
      i18n.lang,
      { day: "numeric", month: "long" },
    );
    const details = [id("s-sel"), id("b-sel")]
      .map((s) => s.selectedOptions[0].text)
      .join(" · ");
    confirm(
      text().okTpl(id("f-name").value, day, id("f-time").value) +
        "\n" +
        details,
    );
  };
  start((d) => {
    options(
      "s-sel",
      d.items.map((it) => it[2]),
    );
    options("b-sel", d.barberOpts);
  });
}
