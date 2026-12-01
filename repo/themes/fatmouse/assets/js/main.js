(function () {
  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function apply(theme, persist) {
    theme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    if (persist !== false) {
      try { localStorage.setItem("theme", theme); } catch (e) {}
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  }

  function initialTheme() {
    var fromHash = (location.hash.match(/theme=(light|dark)/) || [])[1];
    var fromQuery = (location.search.match(/[?&]theme=(light|dark)/) || [])[1];
    if (fromHash || fromQuery) return fromHash || fromQuery;
    try {
      var stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") return stored;
    } catch (e) {}
    return "light";
  }

  apply(initialTheme(), false);

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(currentTheme() === "dark" ? "light" : "dark", true);
    });
  });

  var moreBtn = document.querySelector("[data-more-toggle]");
  var moreMenu = document.getElementById("more-menu");
  if (moreBtn && moreMenu) {
    moreBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      var open = !moreMenu.classList.contains("is-open");
      moreMenu.classList.toggle("is-open", open);
      moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function () {
      moreMenu.classList.remove("is-open");
      moreBtn.setAttribute("aria-expanded", "false");
    });
  }

  var qrModal = document.getElementById("qr-modal");
  var qrImage = document.getElementById("qr-modal-image");
  var qrTitle = document.getElementById("qr-modal-title");
  var qrText = document.getElementById("qr-modal-text");

  function closeQr() {
    if (!qrModal) return;
    qrModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-qr]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      if (!qrModal || !qrImage) return;
      qrImage.src = el.getAttribute("data-qr");
      qrImage.alt = (el.getAttribute("data-qr-name") || "") + " QR code";
      if (qrTitle) qrTitle.textContent = el.getAttribute("data-qr-name") || "QR";
      if (qrText) qrText.textContent = el.getAttribute("data-qr-hint") || "";
      qrModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (qrModal) {
    qrModal.addEventListener("click", function (event) {
      if (event.target.closest("[data-qr-close]") || event.target.classList.contains("modal-backdrop")) {
        closeQr();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeQr();
    });
  }
})();
