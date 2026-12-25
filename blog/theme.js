(function () {
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: light)");

  function getPreferred() {
    return localStorage.getItem("theme") || (mq.matches ? "light" : "dark");
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    var btn = document.getElementById("blogThemeToggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
      btn.textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  applyTheme(getPreferred());

  if (mq.addEventListener) {
    mq.addEventListener("change", function () {
      if (!localStorage.getItem("theme")) applyTheme(getPreferred());
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.dataset.theme || getPreferred());
    var btn = document.getElementById("blogThemeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", next);
        applyTheme(next);
      });
    }
  });
})();
