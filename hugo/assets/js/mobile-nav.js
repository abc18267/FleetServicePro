(function () {
  const openBtn = document.getElementById("mobile-nav-open");
  const closeBtn = document.getElementById("mobile-nav-close");
  const backdrop = document.getElementById("mobile-nav-backdrop");
  const panel = document.getElementById("mobile-nav-panel");
  const navLinks = panel ? panel.querySelectorAll("a") : [];

  function openNav() {
    backdrop.classList.remove("hidden");
    panel.classList.remove("translate-x-full");
    panel.classList.add("translate-x-0");
    document.body.style.overflow = "hidden";
  }

  function closeNav() {
    backdrop.classList.add("hidden");
    panel.classList.remove("translate-x-0");
    panel.classList.add("translate-x-full");
    document.body.style.overflow = "";
  }

  if (openBtn) openBtn.addEventListener("click", openNav);
  if (closeBtn) closeBtn.addEventListener("click", closeNav);
  if (backdrop) backdrop.addEventListener("click", closeNav);

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeNav);
  });
})();
