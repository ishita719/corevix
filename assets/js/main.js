/* Corevix Technology — site behaviour (no dependencies) */
(function () {
  "use strict";
  var WHATSAPP = "919243238242";
  var EMAIL = "info@corevixtechnology.com";
  document.documentElement.classList.add("js");

  /* Header: switch to light style after scrolling */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 40); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.querySelector(".i-menu").hidden = open;
      toggle.querySelector(".i-close").hidden = !open;
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.querySelector(".i-menu").hidden = false; toggle.querySelector(".i-close").hidden = true; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) toggle.click();
    });
  }

  /* Reveal on scroll: only elements that start below the fold get hidden first */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.remove("is-pending"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -60px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains("reveal"); });
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 5) * 70 + "ms";
        el.classList.add("is-pending"); io.observe(el);
      }
    });
  }

  /* Count-up numbers in the hero */
  if (!reduce) {
    document.querySelectorAll("[data-count-to]").forEach(function (el) {
      var to = parseFloat(el.dataset.countTo), dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || "", t0 = null;
      function frame(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * e).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  /* Gentle 3D tilt of the hero dashboard following the pointer */
  var hero = document.querySelector(".hero"), mock = document.querySelector(".hero .mock");
  if (hero && mock && !reduce && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      mock.style.setProperty("--ry", (-7 + x * 8).toFixed(2) + "deg");
      mock.style.setProperty("--rx", (3 - y * 6).toFixed(2) + "deg");
    });
    hero.addEventListener("pointerleave", function () { mock.style.removeProperty("--ry"); mock.style.removeProperty("--rx"); });
  }

  /* Solutions filter */
  var chips = document.querySelectorAll("[data-filter]");
  var products = document.querySelectorAll(".product[data-cat]");
  var count = document.querySelector("[data-count]");
  function applyFilter(cat) {
    var shown = 0;
    products.forEach(function (p) {
      var match = cat === "all" || p.dataset.cat === cat;
      p.hidden = !match;
      if (match) shown++;
    });
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.filter === cat)); });
    if (count) count.textContent = "Showing " + shown + " solution" + (shown === 1 ? "" : "s");
  }
  if (chips.length) {
    chips.forEach(function (c) { c.addEventListener("click", function () { applyFilter(c.dataset.filter); }); });
    var fromHash = (location.hash || "").replace("#", "");
    var valid = Array.prototype.some.call(chips, function (c) { return c.dataset.filter === fromHash; });
    applyFilter(valid ? fromHash : "all");
  }

  /* Contact form: compose the enquiry and hand it to WhatsApp or email */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var interest = params.get("interest");
    if (interest) {
      var sel = form.querySelector("#interest");
      var opt = Array.prototype.find.call(sel.options, function (o) { return o.value === interest; });
      if (!opt) { opt = new Option(interest, interest); sel.add(opt, 1); }
      sel.value = interest;
    }
    function validate() {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.value.trim() !== "" && (input.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
        field.classList.toggle("invalid", !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      return ok;
    }
    function compose() {
      var v = function (id) { var el = form.querySelector("#" + id); return el ? el.value.trim() : ""; };
      return [
        "Hello Corevix team,",
        "",
        "Name: " + v("name"),
        "Email: " + v("email"),
        v("company") ? "Company: " + v("company") : "",
        v("country") ? "Country: " + v("country") : "",
        "Interested in: " + v("interest"),
        v("budget") ? "Budget: " + v("budget") : "",
        "",
        v("message")
      ].filter(function (l, i, arr) { return l !== "" || (arr[i - 1] !== ""); }).join("\n");
    }
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      var via = (e.submitter && e.submitter.value) || "whatsapp";
      var text = compose();
      var url = via === "email"
        ? "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Project enquiry from " + form.querySelector("#name").value.trim()) + "&body=" + encodeURIComponent(text)
        : "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener");
      if (status) {
        status.textContent = via === "email"
          ? "Your email app should open with the enquiry filled in. Press send there to reach us."
          : "WhatsApp should open with your enquiry filled in. Press send there to reach us.";
        status.classList.add("show");
      }
    });
    form.addEventListener("input", function (e) {
      var field = e.target.closest(".field");
      if (field && field.classList.contains("invalid") && e.target.value.trim()) field.classList.remove("invalid");
    });
  }

  /* Current year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
