const BOOKING = {
  display: "+91 90000 00000",
  tel: "+919000000000",
};
function applyPhone() {
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.textContent = BOOKING.display;
    if (el instanceof HTMLAnchorElement) {
      el.setAttribute("href", `tel:${BOOKING.tel}`);
    }
  });
}
function initBooking() {
  const dialog = document.querySelector("#book-dialog");
  const nameEl = document.querySelector("#book-cab-name");
  if (!(dialog instanceof HTMLDialogElement) || !nameEl) return;
  const second = document.querySelector("#book-cab-name-2");
  document.querySelectorAll("[data-book]").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-book") || "this cab";
      nameEl.textContent = name;
      if (second) second.textContent = name;
      dialog.showModal();
    });
  });
  dialog.querySelectorAll("[data-close-dialog]").forEach((el) => {
    el.addEventListener("click", () => dialog.close());
  });
  dialog.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });
}
function initNav() {
  const toggle = document.querySelector("#nav-toggle");
  const nav = document.querySelector("#site-nav");
  if (!(toggle instanceof HTMLButtonElement) || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}
applyPhone();
initBooking();
initNav();