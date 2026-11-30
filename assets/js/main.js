/* Corevix Enterprises — site behaviour (no dependencies) */
(function () {
  "use strict";

  /* ======================================================================
     CONTACT DETAILS: fill these in. Anything left empty stays hidden.
     email:    e.g. "hello@yourdomain.com"
     phone:    shown as written, e.g. "+91 98765 43210"
     whatsapp: digits only with country code, e.g. "919876543210"
     ====================================================================== */
  var CONTACT = {
    email: "",
    phone: "",
    whatsapp: ""
  };

  document.documentElement.classList.add("js");

  /* Show configured contact details wherever the page asks for them */
  var waLink = function (text) { return "https://wa.me/" + CONTACT.whatsapp + (text ? "?text=" + encodeURIComponent(text) : ""); };
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var kind = el.dataset.contact, value = CONTACT[kind];
    if (!value) return;
    var a = el.tagName === "A" ? el : el.querySelector("a");
    if (a) {
      a.href = kind === "email" ? "mailto:" + value : kind === "phone" ? "tel:" + value.replace(/[^\d+]/g, "") : waLink("Hello Corevix team, I would like to discuss your services.");
      if (el.tagName !== "A") a.textContent = kind === "whatsapp" ? "+" + value : value;
    }
    el.hidden = false;
  });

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

  /* Code card: split into lines so they can type in */
  document.querySelectorAll(".code-card").forEach(function (card) {
    var lines = card.innerHTML.split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    card.innerHTML = lines.map(function (l, i) { return '<span class="ln" style="--i:' + i + '">' + (l || " ") + "</span>"; }).join("");
  });

  /* Count-up numbers */
  function countUp(el) {
    var to = parseFloat(el.dataset.countTo), dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || "", t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* Trigger in-view animations: steps, code card, counters */
  var targets = document.querySelectorAll(".steps, .code-card, [data-count-to]");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("in-view"); });
  } else {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in-view");
        if (en.target.dataset.countTo) countUp(en.target);
        vio.unobserve(en.target);
      });
    }, { threshold: 0.3 });
    targets.forEach(function (el) { vio.observe(el); });
  }

  /* Rotating word in the hero headline */
  var rot = document.querySelector(".rotator");
  if (rot && !reduce) {
    var words = rot.children, idx = 0;
    setInterval(function () {
      var cur = words[idx]; idx = (idx + 1) % words.length; var next = words[idx];
      cur.classList.remove("on"); cur.classList.add("out");
      next.classList.remove("out"); next.classList.add("on");
      setTimeout(function () { cur.classList.remove("out"); }, 600);
    }, 2600);
  }

  /* Scroll progress bar */
  var bar = document.createElement("div");
  bar.className = "scroll-progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ")";
  }
  progress();
  window.addEventListener("scroll", progress, { passive: true });

  /* Cursor spotlight on cards */
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest && e.target.closest(".card, .product");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true });
  }

  /* Draggable logo mark: follows the pointer gently, can be dragged, springs home */
  var mark = document.querySelector(".hero-mark");
  if (mark) {
    var start = null;
    mark.addEventListener("pointerdown", function (e) {
      start = { x: e.clientX, y: e.clientY };
      mark.setPointerCapture(e.pointerId);
      mark.classList.add("is-dragging", "was-dragged");
    });
    mark.addEventListener("pointermove", function (e) {
      if (!start) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      mark.style.setProperty("--dx", dx + "px");
      mark.style.setProperty("--dy", dy + "px");
      mark.style.setProperty("--rot", Math.max(-35, Math.min(35, dx / 6)) + "deg");
    });
    function release() {
      if (!start) return;
      start = null;
      mark.classList.remove("is-dragging");
      mark.style.setProperty("--dx", "0px"); mark.style.setProperty("--dy", "0px"); mark.style.setProperty("--rot", "0deg");
    }
    mark.addEventListener("pointerup", release);
    mark.addEventListener("pointercancel", release);
    var heroEl = document.querySelector(".hero");
    if (heroEl && !reduce) {
      heroEl.addEventListener("pointermove", function (e) {
        if (start) return;
        var r = heroEl.getBoundingClientRect();
        mark.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * -30 + "px");
        mark.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * -30 + "px");
      });
    }
  }

  /* Intro splash: the logo draws itself once per visit */
  var seen = false;
  try { seen = sessionStorage.getItem("cvx-intro") === "1"; sessionStorage.setItem("cvx-intro", "1"); } catch (err) { seen = true; }
  var brandSvg = document.querySelector(".brand svg");
  if (!seen && !reduce && brandSvg) {
    var intro = document.createElement("div");
    intro.className = "intro"; intro.setAttribute("aria-hidden", "true");
    intro.appendChild(brandSvg.cloneNode(true));
    document.body.appendChild(intro);
    var close = function () {
      if (intro.classList.contains("is-done")) return;
      intro.classList.add("is-done");
      var fresh = brandSvg.cloneNode(true); brandSvg.replaceWith(fresh); // replay the header logo animation
      setTimeout(function () { intro.remove(); }, 900);
    };
    intro.addEventListener("click", close);
    setTimeout(close, 2100);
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
        v("budget") ? "Fleet size: " + v("budget") : "",
        "",
        v("message")
      ].filter(function (l, i, arr) { return l !== "" || (arr[i - 1] !== ""); }).join("\n");
    }
    var status = form.querySelector(".form-status");
    var channels = ["email", "whatsapp"].filter(function (c) { return CONTACT[c]; });
    form.querySelectorAll("[data-send]").forEach(function (b) { b.hidden = !CONTACT[b.dataset.send]; });
    if (!channels.length) {
      var note = form.querySelector("[data-send-note]");
      if (note) note.textContent = "Online enquiries open soon. Please check back shortly.";
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate() || !channels.length) return;
      var via = (e.submitter && e.submitter.value) || channels[0];
      var text = compose();
      var url = via === "email"
        ? "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent("Enquiry from " + form.querySelector("#name").value.trim()) + "&body=" + encodeURIComponent(text)
        : waLink(text);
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

  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* Hero particle network: drifting nodes linked by lines, drawn toward the cursor */
  var net = document.querySelector(".hero-net");
  if (net && !reduce && net.getContext) {
    var ctx = net.getContext("2d"), nodes = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = { x: -9999, y: -9999 }, running = true, netHero = net.parentElement;
    function size() {
      W = netHero.clientWidth; H = netHero.clientHeight;
      net.width = W * dpr; net.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(Math.min(70, W * H / 16000));
      nodes = [];
      for (var i = 0; i < count; i++) nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8, hot: Math.random() < .08 });
    }
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        var mdx = mouse.x - a.x, mdy = mouse.y - a.y, md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < 160) { a.x += mdx * .004; a.y += mdy * .004;
          ctx.strokeStyle = "rgba(255,122,26," + (1 - md / 160) * .5 + ")"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = dx * dx + dy * dy;
          if (d < 14400) { ctx.strokeStyle = "rgba(63,193,201," + (1 - d / 14400) * .28 + ")"; ctx.lineWidth = .8;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = a.hot ? "#FF7A1A" : "rgba(63,193,201,.85)";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.hot ? a.r + 1 : a.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    size(); requestAnimationFrame(draw);
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 200); });
    netHero.addEventListener("pointermove", function (e) { var r = netHero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    netHero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        var vis = en[0].isIntersecting;
        if (vis && !running) { running = true; requestAnimationFrame(draw); } else if (!vis) running = false;
      }).observe(netHero);
    }
  }

  /* Live load board (sample data): new loads keep getting booked */
  var loadList = document.querySelector('[data-live="loads"]');
  if (loadList && !reduce) {
    var lanes = [
      ["Calgary, AB", "Vancouver, BC", "Reefer", 2600], ["Edmonton, AB", "Saskatoon, SK", "Flatbed", 1350],
      ["Mississauga, ON", "Detroit, MI", "Dry van", 1250], ["Montreal, QC", "Halifax, NS", "Dry van", 3100],
      ["Regina, SK", "Winnipeg, MB", "Reefer", 1500], ["Hamilton, ON", "Buffalo, NY", "Flatbed", 980],
      ["Ottawa, ON", "Quebec City, QC", "Dry van", 1150], ["Vancouver, BC", "Seattle, WA", "Reefer", 1400]
    ];
    var count = 6, gross = 14820, li = 0;
    var cEl = document.querySelector('[data-live="count"]'), gEl = document.querySelector('[data-live="gross"]');
    var bookedEl = document.querySelector('[data-live="booked"]'), chip = document.querySelector(".fc-1");
    var bump = function (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); };
    setInterval(function () {
      if (document.hidden) return;
      var l = lanes[li++ % lanes.length];
      count += 1; gross += l[3];
      // age the existing rows: Booked -> In transit -> Delivered
      loadList.querySelectorAll(".st").forEach(function (s) {
        if (s.textContent === "In transit") { s.textContent = "Delivered"; s.className = "st st--delivered"; }
        else if (s.textContent === "Booked") { s.textContent = "In transit"; s.className = "st st--intransit"; }
      });
      var row = document.createElement("li");
      row.className = "is-new";
      row.innerHTML = '<span class="lane"><b>' + l[0] + "</b><i>→</i><b>" + l[1] + '</b></span><span class="eq">' + l[2] + '</span><span class="rate">$' + l[3].toLocaleString("en-CA") + '</span><span class="st st--booked">Booked</span>';
      loadList.insertBefore(row, loadList.firstChild);
      while (loadList.children.length > 3) loadList.removeChild(loadList.lastChild);
      cEl.textContent = count; bump(cEl);
      gEl.textContent = gross.toLocaleString("en-CA"); bump(gEl);
      if (bookedEl) bookedEl.textContent = l[0].split(",")[0] + " → " + l[1].split(",")[0];
      if (chip) { chip.classList.remove("ping"); void chip.offsetWidth; chip.classList.add("ping"); }
    }, 3600);
  }

  /* Section headings: split words for a slide-up reveal */
  var heads = document.querySelectorAll(".section-head");
  heads.forEach(function (head) {
    var h2 = head.querySelector("h2");
    if (!h2 || h2.children.length) return;
    var words = h2.textContent.trim().split(/\s+/);
    h2.setAttribute("aria-label", h2.textContent.trim());
    h2.innerHTML = words.map(function (w, i) { return '<span class="split-word" aria-hidden="true"><span style="--w:' + i + '">' + w + "</span></span>"; }).join(" ");
  });
  if (!reduce && "IntersectionObserver" in window) {
    var hio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.remove("anim-pending"); hio.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -80px 0px" });
    heads.forEach(function (head) {
      if (head.getBoundingClientRect().top > window.innerHeight * .9) { head.classList.add("anim-pending"); hio.observe(head); }
    });
  }

  /* Product cards tilt toward the cursor */
  if (finePointer && !reduce) {
    document.querySelectorAll(".product").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.classList.add("is-tilting");
        card.style.setProperty("--ty", (x * 8).toFixed(2) + "deg");
        card.style.setProperty("--tx", (-y * 8).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", function () { card.classList.remove("is-tilting"); card.style.removeProperty("--tx"); card.style.removeProperty("--ty"); });
    });

    /* Magnetic primary buttons */
    document.querySelectorAll(".btn--primary, .btn--ghost, .wa-float").forEach(function (btn) {
      btn.classList.add("is-magnetic");
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * .22 + "px," + y * .3 + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* Animate products back in when the filter changes */
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      products.forEach(function (p) { if (!p.hidden) { p.classList.remove("pop"); void p.offsetWidth; p.classList.add("pop"); } });
    });
  });

  /* Page transitions between internal pages */
  if (!reduce) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      var url = new URL(a.href, location.href);
      var norm = function (p) { return p.replace(/\/index\.html$/, "/"); };
      if (url.origin !== location.origin || (norm(url.pathname) === norm(location.pathname) && url.hash)) return;
      if (!/\.html$|\/$/.test(url.pathname)) return;
      e.preventDefault();
      document.body.classList.add("is-leaving");
      setTimeout(function () { location.href = url.href; }, 220);
    });
    window.addEventListener("pageshow", function () { document.body.classList.remove("is-leaving"); });
  }

  /* Current year */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
