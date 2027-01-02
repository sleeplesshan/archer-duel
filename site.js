(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".language[data-lang]"));
  var shots = Array.prototype.slice.call(document.querySelectorAll("img[data-shot-base]"));
  var nav = document.querySelector("[data-nav]");
  var brand = document.querySelector("[data-brand]");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav-section]"));
  var copyBtn = document.querySelector("[data-copy-email]");
  var copyStatus = document.querySelector("[data-copy-status]");
  var LANGS = ["ko", "en", "ja"];
  var currentLang = null;
  var copyTimer = null;

  var TEXT = {
    ko: {
      title: "아처 듀얼 | 지원",
      nav: "본문 탐색",
      copied: "복사됨",
      copyFailed: "직접 복사해 주세요",
      alts: {
        title: "아처 듀얼 타이틀 화면과 언어·음량 설정",
        battle: "아처 듀얼 성벽 전투 화면, 반투명 조준 나침반과 상단 상태 게이지",
        shop: "아처 듀얼 3탭 대장간 상점, 단련·장비, 화살·소모품, 아군 탭",
        boss: "아처 듀얼 보스전, 드래곤 용병과 성벽 궁수 협동 전투"
      }
    },
    en: {
      title: "Archer Duel | Support",
      nav: "On this page",
      copied: "Copied",
      copyFailed: "Please copy manually",
      alts: {
        title: "Archer Duel title screen with language and sound settings",
        battle: "Archer Duel castle battle with translucent aim compass and unified gauges",
        shop: "Archer Duel 3-tab Forge Shop for Stats & Gear, Arrows & Items, and Allies",
        boss: "Archer Duel boss wave with Dragon Mercenary and castle archer"
      }
    },
    ja: {
      title: "アーチャーデュエル | サポート",
      nav: "ページ内ナビゲーション",
      copied: "コピーしました",
      copyFailed: "手動でコピーしてください",
      alts: {
        title: "アーチャーデュエルのタイトル画面と言語・音量設定",
        battle: "アーチャーデュエルの城壁バトル、半透明の照準コンパスとステータスゲージ",
        shop: "アーチャーデュエルの3タブショップ（鍛錬・装備、矢・消耗品、味方）",
        boss: "アーチャーデュエルのボス戦、ドラゴン傭兵と城壁の弓手の連携"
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
    currentLang = lang;
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (nav) nav.setAttribute("aria-label", TEXT[lang].nav);
    if (brand) brand.setAttribute("href", "#home-" + lang);
    navLinks.forEach(function (a) {
      var section = a.getAttribute("data-nav-section");
      if (section) a.setAttribute("href", "#" + section + "-" + lang);
    });
    shots.forEach(function (img) {
      var base = img.getAttribute("data-shot-base");
      if (!base) return;
      img.setAttribute("src", "assets/gameplay-" + base + "-" + lang + ".jpg");
      if (TEXT[lang].alts[base]) img.setAttribute("alt", TEXT[lang].alts[base]);
    });
    if (copyStatus) copyStatus.textContent = "";
  }

  function applyRoute(isInit) {
    var hash = location.hash;
    var m = /-(ko|en|ja)$/.exec(hash);
    if (m) {
      applyLanguage(m[1]);
    } else if (isInit || !currentLang) {
      applyLanguage(detectLang());
    }
    var privacy = document.getElementById("website-privacy");
    if (privacy && /^#(privacy|app)(-|$)/.test(hash)) privacy.open = true;
  }

  function showCopyStatus(ok) {
    if (!copyStatus) return;
    var lang = currentLang || "ko";
    copyStatus.textContent = ok ? TEXT[lang].copied : TEXT[lang].copyFailed;
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(function () {
      if (copyStatus) copyStatus.textContent = "";
    }, 2400);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.className = "sr-copy";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var addr = copyBtn.getAttribute("data-copy-email") || "sleeplesshan@muse.ai";
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(addr).then(
          function () { showCopyStatus(true); },
          function () { showCopyStatus(fallbackCopy(addr)); }
        );
      } else {
        showCopyStatus(fallbackCopy(addr));
      }
    });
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

  window.addEventListener("hashchange", function () {
    applyRoute(false);
  });
  applyRoute(true);
})();
