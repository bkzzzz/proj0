(function () {
  "use strict";

  function qs(selector) {
    return document.querySelector(selector);
  }

  function qsa(selector) {
    return Array.from(document.querySelectorAll(selector));
  }

  function setYear() {
    var yearEl = qs("#year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function initProjectFilter() {
    var grid = qs("#projectGrid");
    if (!grid) return;

    var chips = qsa(".chip");
    var projects = qsa(".project");

    function setActiveChip(activeChip) {
      chips.forEach(function (c) {
        c.classList.toggle("active", c === activeChip);
      });
    }

    function matchesFilter(project, filter) {
      if (filter === "all") return true;
      var tags = (project.getAttribute("data-tags") || "")
        .split(",")
        .map(function (t) { return t.trim(); });
      return tags.indexOf(filter) !== -1;
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter") || "all";
        setActiveChip(chip);
        projects.forEach(function (p) {
          p.style.display = matchesFilter(p, filter) ? "" : "none";
        });
      });
    });
  }

  function initContactForm() {
    var form = qs("#contactForm");
    if (!form) return;

    var nameEl = qs("#name");
    var emailEl = qs("#email");
    var messageEl = qs("#message");

    var nameError = qs("#nameError");
    var emailError = qs("#emailError");
    var messageError = qs("#messageError");
    var success = qs("#formSuccess");

    function setText(el, msg) {
      if (el) el.textContent = msg;
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      setText(success, "");
      setText(nameError, "");
      setText(emailError, "");
      setText(messageError, "");

      var ok = true;

      var nameVal = (nameEl.value || "").trim();
      var emailVal = (emailEl.value || "").trim();
      var messageVal = (messageEl.value || "").trim();

      if (nameVal.length < 2) {
        setText(nameError, "Name must be at least 2 characters.");
        ok = false;
      }

      if (!isValidEmail(emailVal)) {
        setText(emailError, "Please enter a valid email address.");
        ok = false;
      }

      if (messageVal.length < 10) {
        setText(messageError, "Message must be at least 10 characters.");
        ok = false;
      }

      if (ok) {
        setText(success, "Validated locally. This demo does not submit to a server.");
        form.reset();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setYear();
    initProjectFilter();
    initContactForm();
  });
})();