/*
 * Language switching and small scroll animations.
 * Plain JavaScript, no dependencies.
 */
(function () {
  "use strict";

  var DEFAULT_LANG = "en";
  var STORAGE_KEY = "preferred-lang";

  /* Read the saved language; localStorage may be blocked, so fall back silently. */
  function readSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return saved && Object.prototype.hasOwnProperty.call(translations, saved) ? saved : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* Storage unavailable: the site still works without remembering. */
    }
  }

  function setMetaDescription(text) {
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", text);
  }

  function applyLanguage(lang) {
    var dict = translations[lang] || translations[DEFAULT_LANG];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });

    /* Translate aria-label attributes too, so screen readers get the right language. */
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-aria")];
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    document.documentElement.lang = lang;
    document.title = dict.title;
    setMetaDescription(dict.metaDescription);

    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function setupLanguageSwitch() {
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        applyLanguage(lang);
        saveLang(lang);
      });
    });
  }

  /* Fade-in on scroll. Skipped entirely if the user prefers reduced motion. */
  function setupScrollAnimations() {
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var targets = document.querySelectorAll(".fade-in");

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach(function (el) { observer.observe(el); });
  }

  setupLanguageSwitch();
  applyLanguage(readSavedLang());
  setupScrollAnimations();
})();
