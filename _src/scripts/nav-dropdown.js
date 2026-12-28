// Header menus. The lists open without JavaScript; this closes them:
// the phone menu on a tap outside or Escape, and an open desktop list on Escape.
(() => {
  const menu = document.querySelector(".nav-menu");
  const drops = [...document.querySelectorAll(".nav-drop")];

  document.addEventListener("click", (e) => {
    if (menu && !e.target.closest(".nav-menu")) menu.removeAttribute("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (menu?.open) {
      menu.removeAttribute("open");
      menu.querySelector("summary").focus();
    }
    drops.forEach((d) => d.matches(":hover, :focus-within") && d.classList.add("is-closed"));
  });

  // A list closed with Escape can open again once the mouse or the keyboard comes back to it.
  drops.forEach((d) => {
    const reopen = () => d.classList.remove("is-closed");
    d.addEventListener("mouseenter", reopen);
    d.addEventListener("focusout", (e) => !d.contains(e.relatedTarget) && reopen());
  });
})();
