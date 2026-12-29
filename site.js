(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".language[data-lang]"));
  var nav = document.querySelector("[data-nav]");
  var LANGS = ["ko", "en"];
  var TEXT = {
    ko: {
      title: "아처 듀얼 Android | 지원",
      nav: "본문 탐색"
    },
    en: {
      title: "Archer Duel Android | Support",
      nav: "On this page"
    }
  };

  function applyLanguage(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "ko";
    document.body.classList.toggle("english", lang === "en");
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (nav) nav.setAttribute("aria-label", TEXT[lang].nav);
  }

  function applyRoute() {
    var hash = location.hash;
    var m = /-(ko|en)$/.exec(hash);
    if (m) applyLanguage(m[1]);
    var privacy = document.getElementById("website-privacy");
    if (privacy && /^#(privacy|app)(-|$)/.test(hash)) privacy.open = true;
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var lang = button.getAttribute("data-lang");
      applyLanguage(lang);
      var section = "home";
      var match = /^#(home|play|support|privacy|app)(?:-|$)/.exec(location.hash);
      if (match) section = match[1];
      history.replaceState(null, "", "#" + section + "-" + lang);
    });
  });

  window.addEventListener("hashchange", applyRoute);
  applyRoute();
})();
