/* Corevix Enterprises: site behaviour, no dependencies.
   One idea runs through all the motion: disorder becomes order. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  /* ---- Mobile menu ---- */
  var menuBtn = $(".menu-btn"), menu = $("#menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  matchMedia("(min-width: 1081px)").addEventListener("change", function () { setMenu(false); });

  /* ---- Headlines stretch open ---- */
  var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  if (!still && "IntersectionObserver" in window) ready.then(function () {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("tight"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px" });
    $$(".stretch").forEach(function (h) {
      var words = h.textContent.trim().split(/\s+/);
      h.textContent = "";
      words.forEach(function (t, i) {
        var box = document.createElement("span"), inner = document.createElement("span");
        box.className = "w"; box.style.setProperty("--i", i); inner.textContent = t;
        box.appendChild(inner); h.append(box, " ");
      });
      // fix each word's box at its full width (in em, so it survives resizing)
      var size = parseFloat(getComputedStyle(h).fontSize);
      $$(".w", h).map(function (b) { return b.getBoundingClientRect().width; })
        .forEach(function (w, i) { h.children[i].style.width = (w / size + .01).toFixed(3) + "em"; });
      h.classList.add("tight");
      void h.offsetWidth;
      io.observe(h);
    });
  });

  /* ---- Scenes: scatter, then assemble according to progress 0..1 ---- */
  var scenes = $$("[data-scene]").map(function (svg) {
    var kind = svg.dataset.scene;
    var bits = $$("[data-f]", svg).map(function (el, i, all) {
      var v = el.dataset.f.split(",").map(Number), b = el.getBBox();
      return { el: el, v: v, cx: b.x + b.width / 2, cy: b.y + b.height / 2, at: i / all.length * .45 };
    });
    var doms = $$(".dom", svg), cable = $(".cable", svg);
    return { svg: svg, panel: svg.closest(".panel"), p: -1, target: 1, draw: function (p) {
      bits.forEach(function (b) {
        var k = 1 - ease(clamp((p - b.at) / .55, 0, 1));
        b.el.setAttribute("transform", k ? "translate(" + b.v[0] * k + " " + b.v[1] * k + ") rotate(" + b.v[2] * k + " " + b.cx + " " + b.cy + ")" : "");
      });
      if (cable) {
        var k = 1 - ease(clamp(p / .88, 0, 1)), d = "";
        for (var i = 0; i <= 110; i++) {
          var t = i / 110, x = 130 + 336 * t, y = 215 + Math.sin(Math.PI * t) * 60, e = Math.pow(Math.sin(Math.PI * t), .45) * k;
          x += (300 + 150 * Math.sin(t * 25 + .6) - x) * e; y += (215 + 165 * Math.sin(t * 17.3 + 1.1) - y) * e;
          d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
        }
        cable.setAttribute("d", d);
        var on = p > .9;
        $(".screen", svg).setAttribute("fill", on ? "#fff" : "#33435A");
        $(".tick", svg).setAttribute("opacity", on ? 1 : 0);
        $$(".led", svg).forEach(function (l, i) { l.setAttribute("fill", p > .88 + i * .04 ? "#0E7C86" : "#C3CCD6"); });
      }
      if (kind === "auto") {
        doms.forEach(function (r) {
          var i = +r.dataset.i, q = clamp((p * 1.12 * doms.length - i) / 2.2, 0, 1);
          r.setAttribute("transform", "rotate(" + q * q * (i === doms.length - 1 ? 90 : 66) + " " + (34 + i * 54 + 22) + " 350)");
        });
        $(".flag", svg).setAttribute("transform", "translate(0 " + (1 - ease(clamp((p - .86) / .14, 0, 1))) * 144 + ")");
      }
    } };
  });
  function sceneTargets() {
    scenes.forEach(function (s) {
      if (!s.panel) return;
      var r = s.panel.getBoundingClientRect(), h = innerHeight;
      // starts as the panel slides in, finishes a little before it unpins
      s.target = clamp((h * .55 - r.top) / (r.height - h + h * .4), 0, 1);
    });
  }
  if (still) scenes.forEach(function (s) { s.draw(1); });
  else {
    scenes.forEach(function (s) {
      if (s.panel) return;
      s.p = 0; s.draw(0); s.target = 0;
      setTimeout(function () { s.start = performance.now(); }, 350);
      s.svg.addEventListener("click", function () { s.start = performance.now(); });
    });
    sceneTargets();
    addEventListener("scroll", sceneTargets, { passive: true });
    addEventListener("resize", sceneTargets);
    (function loop(now) {
      scenes.forEach(function (s) {
        if (s.start) s.target = clamp((now - s.start) / 2600, 0, 1);
        var next = s.p < 0 ? s.target : s.p + (s.target - s.p) * .14;
        if (Math.abs(next - s.target) < .0008) next = s.target;
        if (next !== s.p) { s.p = next; s.draw(next); }
      });
      requestAnimationFrame(loop);
    })(performance.now());
  }

  /* ---- Statement: words ink in with scroll ---- */
  $$(".fill").forEach(function (p) {
    if (still) return;
    p.innerHTML = p.textContent.trim().split(/\s+/).map(function (w) { return "<span>" + w + "</span>"; }).join(" ");
    var ws = $$("span", p);
    function ink() {
      var r = p.getBoundingClientRect(), k = clamp((innerHeight * .88 - r.top) / (r.height + innerHeight * .38), 0, 1) * (ws.length + 6);
      ws.forEach(function (w, i) { w.style.setProperty("--on", clamp((k - i) / 6, 0, 1).toFixed(2)); });
    }
    ink(); addEventListener("scroll", ink, { passive: true }); addEventListener("resize", ink);
  });

  /* ---- Hero: the logo collects loose work and files it ---- */
  var box = $(".sorter");
  if (box) (function () {
    var cv = $("canvas", box), ctx = cv.getContext("2d"), handle = $(".core-handle", box), pauseBtn = $(".pause", box);
    var NAVY = "#0B1F3A", TEAL = "#0B6E78", SAF = "#FF7A1A", names = ["Operations", "IT support", "Web & apps", "Automation"];
    var W, H, s, tiny, items = [], core = { x: 0, y: 0, vx: 0, vy: 0 }, drag = false, paused = false, seen = true, hold = 0, last = 0, running = false;
    var EACH = 6, R;

    function shape(k) {
      ctx.fillStyle = [("#fff"), SAF, TEAL, NAVY][k];
      if (k === 0) {
        var w = s * .84, h = s * 1.08, c = s * .24;
        ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - c, -h / 2); ctx.lineTo(w / 2, -h / 2 + c); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.fill();
        ctx.fillStyle = "#C3CCD6"; ctx.beginPath(); ctx.moveTo(w / 2 - c, -h / 2); ctx.lineTo(w / 2, -h / 2 + c); ctx.lineTo(w / 2 - c, -h / 2 + c); ctx.fill();
        ctx.fillStyle = NAVY; [.62, .62, .4].forEach(function (l, i) { ctx.fillRect(-w * .32, -h * .1 + i * h * .17, w * l, h * .06); });
      } else if (k === 1) {
        var a = s * 1.2, b = s * .72, n = s * .13;
        ctx.beginPath(); ctx.moveTo(-a / 2, -b / 2); ctx.lineTo(a / 2, -b / 2); ctx.lineTo(a / 2, -n); ctx.arc(a / 2, 0, n, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(a / 2, b / 2); ctx.lineTo(-a / 2, b / 2); ctx.lineTo(-a / 2, n); ctx.arc(-a / 2, 0, n, Math.PI / 2, -Math.PI / 2, true); ctx.fill();
        ctx.fillStyle = NAVY; for (var i = 0; i < 4; i++) ctx.fillRect(a * .2, -b * .38 + i * b * .22, s * .05, b * .12);
        ctx.fillRect(-a * .32, -b * .14, a * .38, b * .1); ctx.fillRect(-a * .32, b * .1, a * .24, b * .1);
      } else if (k === 2) {
        var c2 = s * 1.16, d = s * .86;
        ctx.fillRect(-c2 / 2, -d / 2, c2, d); ctx.fillStyle = "#fff"; ctx.fillRect(-c2 / 2 + s * .07, -d / 2 + s * .22, c2 - s * .14, d - s * .29);
        ctx.fillStyle = SAF; ctx.fillRect(-c2 / 2 + s * .16, -d / 2 + s * .31, s * .26, d - s * .47);
        ctx.fillStyle = TEAL; ctx.fillRect(-c2 / 2 + s * .52, -d / 2 + s * .31, s * .46, s * .1); ctx.fillRect(-c2 / 2 + s * .52, -d / 2 + s * .5, s * .32, s * .1);
      } else {
        var r = s * .5; ctx.beginPath();
        for (var t = 0; t < 32; t++) { var q = t % 4 < 2 ? r : r * .76, an = (t - .5) / 32 * Math.PI * 2; ctx.lineTo(Math.cos(an) * q, Math.sin(an) * q); }
        ctx.closePath(); ctx.moveTo(r * .32, 0); ctx.arc(0, 0, r * .32, 0, Math.PI * 2, true); ctx.fill("evenodd");
      }
    }
    function shelfX(k) { return tiny ? W * (k + .5) / 4 : W * (.565 + k * .115); }
    function floorY() { return H - (tiny ? 76 : 62); }
    function slot(it) { var step = it.k === 1 ? .66 : it.k === 2 ? .74 : it.k === 3 ? .8 : .5; if (tiny) step *= .62; return { x: shelfX(it.k), y: floorY() - s * (it.k === 0 ? .56 : .5) - it.n * s * step }; }
    function loose() {
      return tiny ? { x: s + Math.random() * (W - 2 * s), y: s + Math.random() * (H * .42) }
        : { x: s * 1.2 + Math.random() * (W * .46 - s * 1.2), y: s + Math.random() * (H - s * 1.7 - 40) };
    }
    function layout() {
      W = box.clientWidth; H = box.clientHeight; tiny = W < 700;
      var dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s = tiny ? 38 : clamp(Math.min(W / 17, H / 6), 44, 74); R = s * .95;
      if (!items.length) for (var i = 0; i < EACH * 4; i++) items.push({ k: i % 4, n: Math.floor(i / 4), st: "loose", a: (Math.random() - .5) * 3 });
      items.forEach(function (it) {
        if (it.st === "loose") Object.assign(it, loose()); else { it.st = "filed"; Object.assign(it, slot(it)); it.a = 0; it.z = 1; }
      });
      core.x = clamp(core.x || W * .3, R, W - R); core.y = clamp(core.y || H * .5, R, H - R);
    }
    function put(it, size) {
      ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.a); ctx.scale(size, size); shape(it.k); ctx.restore();
    }
    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      var fy = floorY();
      ctx.fillStyle = NAVY; ctx.textAlign = "center"; ctx.font = "650 " + (tiny ? 13 : 16) + "px Archivo, sans-serif";
      for (var k = 0; k < 4; k++) {
        var w = tiny ? W / 4 - 12 : W * .1;
        ctx.fillRect(shelfX(k) - w / 2, fy, w, 6); ctx.fillText(names[k], shelfX(k), fy + 28);
      }
      ["filed", "loose", "in"].forEach(function (st) { items.forEach(function (it) { if (it.st === st) put(it, it.z === undefined ? 1 : it.z); }); });
      // the core, always opening to the right
      ctx.save(); ctx.translate(core.x, core.y);
      ctx.lineCap = "round"; ctx.strokeStyle = NAVY; ctx.lineWidth = R * .4; ctx.beginPath(); ctx.arc(0, 0, R, Math.PI * .22, Math.PI * 1.78); ctx.stroke();
      ctx.fillStyle = SAF; ctx.beginPath(); ctx.arc(0, 0, R * .32, 0, 7); ctx.fill();
      var o = still ? 0 : now / 900; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(Math.cos(o) * R * 1.42, Math.sin(o) * R * 1.42, R * .16, 0, 7); ctx.fill();
      ctx.restore();
      items.forEach(function (it) { if (it.st === "fly") put(it, it.z); });
      handle.style.transform = "translate(" + core.x + "px," + core.y + "px)";
    }
    function step(dt) {
      var near = null, best = 1e9;
      items.forEach(function (it) {
        if (it.st === "loose") {
          var dx = core.x - it.x, dy = core.y - it.y, d = Math.hypot(dx, dy);
          if (d < best) { best = d; near = it; }
          if (d < R * 2.4) { it.x += dx / d * dt * 90; it.y += dy / d * dt * 90; it.a += dt * 3; }   // pulled in
          if (d < R * 1.15) { it.st = "in"; it.t = 0; it.d = d; it.an = Math.atan2(-dy, -dx); }
        } else if (it.st === "in") {
          it.t += dt / .42;
          var u = 1 - it.t, an = it.an + it.t * 4;
          it.x = core.x + Math.cos(an) * it.d * Math.max(u, 0); it.y = core.y + Math.sin(an) * it.d * Math.max(u, 0); it.a += dt * 9; it.z = Math.max(u, .15);
          if (it.t >= 1) { it.st = "fly"; it.t = 0; it.sx = core.x + R; it.sy = core.y; it.a0 = it.a % 6.283; it.to = slot(it); it.next = "filed"; }
        } else if (it.st === "fly") {
          if (it.wait > 0) { it.wait -= dt; return; }
          it.t = Math.min(1, it.t + dt / .95);
          var e = ease(it.t), lift = Math.sin(Math.PI * e) * H * .22;
          it.x = it.sx + (it.to.x - it.sx) * e; it.y = Math.max(s * .5, it.sy + (it.to.y - it.sy) * e - lift);
          it.a = it.a0 + ((it.to.a || 0) - it.a0) * e; it.z = Math.min(1, it.next === "filed" ? .2 + it.t * 2 : 1);
          if (it.t >= 1) { it.st = it.next; it.x = it.to.x; it.y = it.to.y; }
        }
      });
      if (!drag) {
        var tx = near ? near.x : W * (tiny ? .5 : .28), ty = near ? near.y : H * (tiny ? .3 : .45);
        core.vx += (tx - core.x) * dt * 5; core.vy += (ty - core.y) * dt * 5;
        var f = Math.pow(.02, dt); core.vx *= f; core.vy *= f;
        core.x += core.vx * dt * 2.2; core.y += core.vy * dt * 2.2;
      }
      if (items.every(function (it) { return it.st === "filed"; })) {
        hold += dt;
        if (hold > 3) {   // a new day: more loose work arrives
          hold = 0;
          items.forEach(function (it) { it.st = "fly"; it.next = "loose"; it.t = 0; it.sx = it.x; it.sy = it.y; it.a0 = 0; it.to = loose(); it.to.a = (Math.random() - .5) * 3; it.wait = (EACH - it.n) * .07 + it.k * .05; });
        }
      }
    }
    function frame(now) {
      if (paused || !seen || document.hidden) { running = false; return; }
      step(Math.min((now - last) / 1000, .04)); last = now; draw(now); requestAnimationFrame(frame);
    }
    function go() { if (!running && !still) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

    if (still) items = Array.from({ length: EACH * 4 }, function (_, i) { return { k: i % 4, n: Math.floor(i / 4), st: "filed", a: 0 }; });
    layout(); draw(0); ready.then(function () { draw(0); }); go();
    new ResizeObserver(function () { if (box.clientWidth !== W || Math.abs(box.clientHeight - H) > 80) { layout(); draw(0); } }).observe(box);
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) go(); }).observe(box);
    document.addEventListener("visibilitychange", go);
    pauseBtn.addEventListener("click", function () { paused = !paused; pauseBtn.textContent = paused ? "Play" : "Pause"; pauseBtn.setAttribute("aria-pressed", paused); go(); });
    function follow(e) { var r = box.getBoundingClientRect(); core.x = clamp(e.clientX - r.left, R, W - R); core.y = clamp(e.clientY - r.top, R, H - R); core.vx = core.vy = 0; }
    handle.addEventListener("pointerdown", function (e) { drag = true; handle.setPointerCapture(e.pointerId); if (paused) pauseBtn.click(); follow(e); });
    handle.addEventListener("pointermove", function (e) { if (drag) follow(e); });
    ["pointerup", "pointercancel"].forEach(function (n) { handle.addEventListener(n, function () { drag = false; }); });
  })();

  /* ---- Time zones: one day on a shared line, in Gurugram time ---- */
  var band = $(".band");
  if (band) (function () {
    var input = $("#hour"), line = $(".scrub i"), live = true;
    var mins = function (tz) {
      var p = {}; new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
      return p.hour * 60 + p.minute;
    };
    var home = function () { return mins("Asia/Kolkata"); };
    var rows = $$(".city").map(function (el) {
      var off = ((mins(el.dataset.tz) - home()) % 1440 + 1440) % 1440, from = ((540 - off) % 1440 + 1440) % 1440, to = from + 540, day = $(".day", el);
      [[from, Math.min(to, 1440)], [0, to - 1440]].forEach(function (r) {
        if (r[1] > r[0]) { var i = document.createElement("i"); i.style.left = r[0] / 14.4 + "%"; i.style.width = (r[1] - r[0]) / 14.4 + "%"; day.appendChild(i); }
      });
      return { el: el, off: off, t: $(".t", el) };
    });
    function show(m) {
      input.value = m; line.style.left = m / 14.39 + "%";
      rows.forEach(function (r) {
        var l = Math.round(m + r.off) % 1440, hh = String(Math.floor(l / 60)).padStart(2, "0"), mm = String(l % 60).padStart(2, "0");
        r.t.textContent = hh + ":" + mm; r.el.classList.toggle("open", l >= 540 && l < 1080);
        if (r.el.classList.contains("home")) input.setAttribute("aria-valuetext", hh + ":" + mm + " in Gurugram");
      });
    }
    var run = 0;
    function glide(to) {
      var from = +input.value, t0 = performance.now(), id = ++run;
      if (still) return show(to);
      (function f(now) { if (id !== run) return; var t = clamp((now - t0) / 1600, 0, 1); show(from + (to - from) * ease(t)); if (t < 1) requestAnimationFrame(f); })(t0);
    }
    input.addEventListener("input", function () { live = false; run++; show(+input.value); });
    $(".now").addEventListener("click", function () { live = true; glide(home()); });
    show(home());
    if (!still) { show(0); new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); if (live) glide(home()); } }, { threshold: .5 }).observe(band); }
    setInterval(function () { if (live) glide(home()); }, 60000);
  })();

  /* ---- Steps: slats open one after another until someone takes over ---- */
  var slats = $$(".slat");
  if (slats.length) (function () {
    var at = 0, timer = 0, taken = false;
    function open(i) { at = i; slats.forEach(function (s, j) { s.classList.toggle("on", i === j); $("button", s).setAttribute("aria-expanded", i === j); }); }
    slats.forEach(function (s, i) {
      var take = function () { taken = true; clearInterval(timer); open(i); };
      $("button", s).addEventListener("click", take);
      $("button", s).addEventListener("focus", take);
      s.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") take(); });
    });
    if (!still) new IntersectionObserver(function (e) {
      clearInterval(timer);
      if (e[0].isIntersecting && !taken) timer = setInterval(function () { open((at + 1) % slats.length); }, 2800);
    }, { threshold: .4 }).observe($(".slats"));
  })();

  /* ---- Footer name: letters trade width around the pointer ---- */
  var giant = $(".giant");
  if (giant && !still) (function () {
    var ls = $$("span", giant), cur = ls.map(function () { return 90; }), aim = cur.slice(), on = false, seen = false, t0 = 0;
    function shareOut(c) {
      var g = ls.map(function (_, i) { return Math.exp(-Math.pow(i - c, 2) / 2.2); }), sum = g.reduce(function (a, b) { return a + b; }, 0);
      aim = g.map(function (v) { return clamp(64 + 26 * ls.length * v / sum, 62, 125); });
    }
    function loop(now) {
      if (!seen) return;
      if (!on) shareOut(3 + 3.4 * Math.sin((now - t0) / 1300));
      cur = cur.map(function (v, i) { v += (aim[i] - v) * .12; ls[i].style.fontStretch = v.toFixed(1) + "%"; return v; });
      requestAnimationFrame(loop);
    }
    giant.addEventListener("pointermove", function (e) { var r = giant.getBoundingClientRect(); on = true; shareOut((e.clientX - r.left) / r.width * ls.length - .5); });
    giant.addEventListener("pointerleave", function () { on = false; });
    new IntersectionObserver(function (e) { var was = seen; seen = e[0].isIntersecting; if (seen && !was) { t0 = performance.now(); requestAnimationFrame(loop); } }).observe(giant);
  })();

  /* ---- Enquiry form: writes the message in the visitor's own email app or WhatsApp ---- */
  var form = $("#enquiry");
  if (form) (function () {
    var val = function (id) { return $("#" + id).value.trim(); };
    var picked = function () { var r = form.querySelector("[name=interest]:checked"); return r ? r.value : ""; };
    var checks = {
      name: function () { return val("name"); }, email: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email")); },
      interest: picked, message: function () { return val("message"); }
    };
    function mark(id) {
      var ok = !!checks[id](), el = $("#" + id), field = id === "interest" ? el : el.closest(".field");
      field.classList.toggle("bad", !ok); if (id !== "interest") el.setAttribute("aria-invalid", !ok);
      return ok;
    }
    form.addEventListener("input", function (e) { var f = e.target.closest(".bad"); if (f) mark(e.target.name === "interest" ? "interest" : e.target.id); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = Object.keys(checks).filter(function (id) { return !mark(id); });
      if (bad.length) { (bad[0] === "interest" ? $("[name=interest]") : $("#" + bad[0])).focus(); return; }
      var text = ["Hello Corevix team,", "", "Name: " + val("name"), "Email: " + val("email"), val("company") ? "Company: " + val("company") : null, val("country") ? "Country: " + val("country") : null, "Interested in: " + picked(), "", val("message")]
        .filter(function (l) { return l !== null; }).join("\n");
      var wa = e.submitter && e.submitter.value === "whatsapp";
      var url = wa ? "https://wa.me/" + form.dataset.whatsapp + "?text=" + encodeURIComponent(text)
        : "mailto:" + form.dataset.email + "?subject=" + encodeURIComponent("Enquiry from " + val("name")) + "&body=" + encodeURIComponent(text);
      if (wa) window.open(url, "_blank", "noopener"); else { var a = document.createElement("a"); a.href = url; a.click(); }
      $(".note", form).textContent = (wa ? "WhatsApp" : "Your email app") + " should now be open with your enquiry filled in. Press send there to reach us.";
    });
  })();
})();
