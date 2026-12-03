const menuButton = document.querySelector(".menu-toggle");
if (menuButton) {
  const bar = menuButton.closest(".brandbar");
  const closeMenu = () => menuButton.setAttribute("aria-expanded", "false");
  bar.classList.add("menu-ready");
  menuButton.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", String(menuButton.getAttribute("aria-expanded") !== "true"));
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!bar.contains(event.target)) closeMenu();
  });
  matchMedia("(max-width: 760px)").addEventListener("change", closeMenu);
  window.addEventListener("pageshow", closeMenu);
}
