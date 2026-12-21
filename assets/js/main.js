/* ==========================================================================
   Silver Builders — Minimal Vanilla JS (Elementor-Equivalent Interactions)
   No animations, no external libraries.
   Handles: mobile menu toggle, project category filter, contact form feedback.
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Mobile Navigation Menu Toggle (matches Elementor Nav Menu widget) */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var siteNav = document.querySelector("[data-site-nav]");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (siteNav.classList.contains("is-open")) {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", function (event) {
      if (
        siteNav.classList.contains("is-open") &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* 2. Project Category Filter (matches Elementor Gallery/Portfolio filter tabs) */
  var filterButtons = document.querySelectorAll("[data-filter]");
  var projectCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        projectCards.forEach(function (card) {
          var categories = (card.getAttribute("data-category") || "").split(" ");
          var match = selected === "all" || categories.indexOf(selected) !== -1;
          if (match) {
            card.removeAttribute("hidden");
          } else {
            card.setAttribute("hidden", "");
          }
        });
      });
    });
  }

  /* 3. Contact / Enquiry Form Handler (replace with Elementor Form / WPForms in WP) */
  var forms = document.querySelectorAll("[data-enquiry-form]");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var notice = form.querySelector("[data-form-notice]");
      var nameInput = form.querySelector("[name='name']");
      var phoneInput = form.querySelector("[name='phone']");
      var emailInput = form.querySelector("[name='email']");
      var messageInput = form.querySelector("[name='message']");

      var name = nameInput ? nameInput.value.trim() : "";
      var phone = phoneInput ? phoneInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";

      if (!notice) {
        return;
      }

      notice.classList.remove("form-notice--success", "form-notice--error");

      if (!name || (!phone && !email) || !message) {
        notice.textContent =
          "Please fill in your name, either a phone number or email address, and your project details.";
        notice.classList.add("is-visible", "form-notice--error");
        return;
      }

      notice.textContent =
        "Thank you, " +
        name +
        ". Your enquiry is ready to be sent. On this static preview, please call +91-9447700004 or email sales@silverbuilders.co.in directly — once converted to WordPress, connect this form to Elementor Form or WPForms.";
      notice.classList.add("is-visible", "form-notice--success");
      form.reset();
    });
  });

  /* 4. Current year in footer copyright */
  var yearNodes = document.querySelectorAll("[data-current-year]");
  var currentYear = String(new Date().getFullYear());
  yearNodes.forEach(function (node) {
    node.textContent = currentYear;
  });
})();
