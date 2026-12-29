(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".language[data-lang]"));
  var shots = Array.prototype.slice.call(document.querySelectorAll("img[data-shot-base]"));
  var nav = document.querySelector("[data-nav]");
  var LANGS = ["ko", "en", "ja"];
  var TEXT = {
    ko: {
      title: "아처 듀얼 Android | 지원",
      nav: "본문 탐색",
      alts: {
        title: "아처 듀얼 타이틀 화면과 언어·음량 설정",
        battle: "아처 듀얼 성벽 전투 화면, 조준 나침반과 상단 상태 게이지",
        shop: "아처 듀얼 대장간 상점, 단련·장비·화살·아군 탭",
        boss: "아처 듀얼 보스전, 드래곤 용병과 궁수 병사 협동 전투"
      }
    },
    en: {
      title: "Archer Duel Android | Support",
      nav: "On this page",
      alts: {
        title: "Archer Duel title screen with language and sound settings",
        battle: "Archer Duel castle battle with aiming compass and unified status gauges",
        shop: "Archer Duel 3-tab Forge Shop for training, gear, arrows, and allies",
        boss: "Archer Duel boss wave with Dragon Mercenary and archer allies"
      }
    },
    ja: {
      title: "アーチャーデュエル Android | サポート",
      nav: "ページ内ナビゲーション",
      alts: {
        title: "アーチャーデュエルのタイトル画面と言語・音量設定",
        battle: "アーチャーデュエルの城壁バトル、照準コンパスとステータスゲージ",
        shop: "アーチャーデュエルの鍛冶屋ショップ（鍛錬・装備・矢・味方）",
        boss: "アーチャーデュエルのボス戦、ドラゴン傭兵と弓兵の連携"
      }
    }
  };

  function detectLang() {
    var navLang = (navigator.language || "").toLowerCase();
    if (navLang.indexOf("ja") === 0) return "ja";
    if (navLang.indexOf("en") === 0) return "en";
    return "ko";
  }

  function applyLanguage(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "ko";
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (nav) nav.setAttribute("aria-label", TEXT[lang].nav);
    shots.forEach(function (img) {
      var base = img.getAttribute("data-shot-base");
      if (!base) return;
      img.setAttribute("src", "assets/gameplay-" + base + "-" + lang + ".jpg");
      if (TEXT[lang].alts[base]) img.setAttribute("alt", TEXT[lang].alts[base]);
    });
  }

  function applyRoute() {
    var hash = location.hash;
    var m = /-(ko|en|ja)$/.exec(hash);
    if (m) applyLanguage(m[1]);
    else applyLanguage(detectLang());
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
