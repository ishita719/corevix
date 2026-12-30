/* Corevix Enterprises: site behaviour, no dependencies.
   Motion is slow, precise and tied to real information where possible. */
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

  /* ---- Headlines: each word rises into place from behind its own line ---- */
  var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  if (still) document.documentElement.classList.add("go");
  else ready.then(function () {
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
    document.documentElement.classList.add("go");
  });

  /* ---- Lists and details wipe in from the left, so each rule draws itself ---- */
  if (!still) (function () {
    var items = $$(".row, .card, .tile, .dock a, .ask > p, .ask > .btn, .why li, .why h3, .why p, .faq details, .panel-copy > *:not(ul), .panel-copy li, .zones-head p, .band, .how-head p, .how > .btn, .cta-links > *, .contact .field, .contact aside > *, .foot-cols > *");
    var io = new IntersectionObserver(function (es) {
      es.filter(function (e) { return e.isIntersecting; }).forEach(function (e, i) {
        var el = e.target; io.unobserve(el);
        el.style.setProperty("--d", Math.min(i, 8) * 80 + "ms"); el.classList.add("in");
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) {
      el.classList.add("wipe"); io.observe(el);
      el.addEventListener("animationend", function (e) { if (e.target === el && e.animationName === "wipe") el.classList.remove("wipe", "in"); });
    });
  })();

  /* ---- Service pictures: each part plays over its own slice of progress 0..1 ---- */
  var out = function (t) { return 1 - Math.pow(1 - t, 3); };
  // live local times inside the web and apps picture
  function tellTime() { $$("text[data-tz], b[data-tz]").forEach(function (t) { t.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: t.dataset.tz, hour: "2-digit", minute: "2-digit" }).format(new Date()); }); }
  tellTime(); setInterval(tellTime, 15000);
  // the clock on the home page shows Gurugram time
  var hands = $$(".clock .hand"), clockSeen = false;
  function tick() {
    var s = (Date.now() + 198e5) % 864e5 / 1000;   // seconds since midnight in India (UTC +5:30 all year)
    if (still) s = Math.floor(s);
    [s / 120, s / 10, s * 6].forEach(function (a, i) {
      hands[i].style.transform = "rotate(" + a.toFixed(3) + "deg)";
      // the light stays at the upper left, so each side of a hand brightens and darkens as it turns
      if (i < 2) [-90, 90].forEach(function (side, n) { var k = Math.max(0, Math.cos((a + side + 45) * Math.PI / 180)); hands[i].children[n].setAttribute("fill", "rgb(" + [18, 21, 26].map(function (c) { return Math.round(c + k * 62); }) + ")"); });
    });
    if (clockSeen && !still) requestAnimationFrame(tick);
  }
  if (hands.length) {
    tick(); if (still) setInterval(tick, 1000);
    new IntersectionObserver(function (e) { var was = clockSeen; clockSeen = e[0].isIntersecting; if (clockSeen && !was) tick(); }).observe($(".clock"));
  }
  $$("[data-today]").forEach(function (t) { t.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long" }).format(new Date()); });
  // the laptop goes through the four service pages twice, then rests; pointing at a service shows its page
  var screens = $$(".screen img"), shows = $$(".shows a"), turn = 0, touched = false;
  function show(n) { [screens, shows].forEach(function (set) { set.forEach(function (el, i) { el.classList.toggle("on", i === n); }); }); }
  shows.forEach(function (a, i) { ["pointerenter", "focus"].forEach(function (e) { a.addEventListener(e, function () { touched = true; show(i); }); }); });
  if (shows.length && !still) new IntersectionObserver(function (e, io) {
    if (!e[0].isIntersecting) return; io.disconnect();
    var t = setInterval(function () { if (touched || ++turn > 8) clearInterval(t); else show(turn % 4); }, 3500);
  }, { threshold: .4 }).observe($(".laptop"));
  // on phones, zoom in so the words stay readable
  var phone = matchMedia("(max-width: 640px)");
  function fitScenes() {
    $$("[data-small]").forEach(function (s) {
      s.setAttribute("viewBox", phone.matches ? s.dataset.small : "0 0 600 440");
    });
  }
  fitScenes(); phone.addEventListener("change", fitScenes);
  var scenes = $$("[data-scene]").map(function (svg) {
    var parts = $$("[data-a]", svg).map(function (el) {
      var t = el.dataset.t.split(",").map(Number), b = el.getBBox();
      if (el.dataset.a === "draw") el.setAttribute("stroke-dasharray", "1 1");
      return { el: el, kind: el.dataset.a, from: t[0], span: t[1] - t[0], x: b.x, y: b.y + b.height };
    });
    // small loops that keep a finished picture working: rows refill, tickets resolve, a light runs along each line
    $$('[data-a="x"], [data-a="fade"]', svg).forEach(function (el, i) { el.style.setProperty("--n", i % 4); });
    if (!still && svg.dataset.scene !== "auto") $$('[data-a="draw"]', svg).forEach(function (el) {
      var light = el.cloneNode(); light.removeAttribute("data-a"); light.setAttribute("class", "light"); light.setAttribute("stroke", svg.dataset.scene === "ops" ? "#FF8A33" : "#BDCEFC"); el.after(light);
    });
    return { svg: svg, panel: svg.closest(".panel"), p: -1, target: 1, seen: false, live: false, draw: function (p) {
      parts.forEach(function (a) {
        var k = out(clamp((p - a.from) / a.span, 0, 1)), el = a.el;
        if (a.kind === "draw") { el.setAttribute("stroke-dashoffset", 1 - k); el.setAttribute("opacity", k ? 1 : 0); }
        else if (a.kind === "x") el.setAttribute("transform", "translate(" + a.x * (1 - k) + " 0) scale(" + Math.max(k, .0001) + " 1)");
        else if (a.kind === "y") el.setAttribute("transform", "translate(0 " + a.y * (1 - k) + ") scale(1 " + Math.max(k, .0001) + ")");
        else {
          el.setAttribute("opacity", k);
          if (a.kind !== "fade") el.setAttribute("transform", "translate(0 " + (1 - k) * (a.kind === "rise" ? 60 : 10) + ")");
        }
      });
    } };
  });
  function sceneTargets() {
    scenes.forEach(function (s) {
      if (!s.panel) return;
      var r = s.panel.getBoundingClientRect(), h = innerHeight, lap = -parseFloat(getComputedStyle(s.panel).marginBottom) || 0;
      // starts as the panel slides in, finishes a little before the next one covers it
      s.target = clamp((h * .55 - r.top) / (r.height - lap - h + h * .4), 0, 1);
      s.panel.style.setProperty("--away", lap ? clamp((h - (r.bottom - lap)) / lap, 0, 1).toFixed(3) : 0);
    });
  }
  if (still) scenes.forEach(function (s) { s.draw(1); });
  else {
    scenes.forEach(function (s) {
      if (s.panel) return;
      var arrived = document.documentElement.classList.contains("arrived");   // carried over from the home page, already drawn
      s.p = s.target = arrived ? 1 : 0; s.draw(s.p);
      if (!arrived) setTimeout(function () { s.start = performance.now(); }, 350);
      s.svg.addEventListener("click", function () { s.start = performance.now(); });
    });
    var eye = new IntersectionObserver(function (es) { es.forEach(function (e) { scenes.forEach(function (s) { if (s.svg === e.target) s.seen = e.isIntersecting; }); }); }, { threshold: .3 });
    scenes.forEach(function (s) {
      eye.observe(s.svg);
      // opening a service page carries its picture across
      var more = s.panel && $(".panel-copy .btn", s.panel);
      if (more && "PageRevealEvent" in window) more.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        s.svg.style.viewTransitionName = "picture"; try { sessionStorage.pic = 1; } catch (x) {}
      });
    });
    addEventListener("pageshow", function (e) { if (e.persisted) scenes.forEach(function (s) { if (s.panel) s.svg.style.viewTransitionName = ""; }); });
    sceneTargets();
    addEventListener("scroll", sceneTargets, { passive: true });
    addEventListener("resize", sceneTargets);
    (function loop(now) {
      scenes.forEach(function (s) {
        if (s.start) s.target = clamp((now - s.start) / 2600, 0, 1);
        var next = s.p < 0 ? s.target : s.p + (s.target - s.p) * .14;
        if (Math.abs(next - s.target) < .0008) next = s.target;
        if (next !== s.p) { s.p = next; s.draw(next); if (s.panel) s.panel.style.setProperty("--p", next.toFixed(3)); }
        var live = s.seen && s.p === 1;
        if (live !== s.live) { s.live = live; s.svg.classList.toggle("live", live); }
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

  /* ---- Server room: status lights blink on their own rhythm over the picture ---- */
  var LAMPS = window.COREVIX_LIGHTS || {}, TINT = ["90,170,255", "70,240,150", "255,170,70"];
  var halo = TINT.map(function (c) {
    var s = document.createElement("canvas"), x = s.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); s.width = s.height = 64;
    g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    [[0, "255,255,255", 1], [.14, c, 1], [.3, c, .42], [1, c, 0]].forEach(function (p) { g.addColorStop(p[0], "rgba(" + p[1] + "," + p[2] + ")"); });
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return s;
  });
  $$("[data-lights]").forEach(function (cv) {
    var box = cv.closest(".room"), view = cv.parentNode, ctx = cv.getContext("2d"), small = matchMedia("(max-width: 640px)"), lamps, seen = false, timer = 0, off = false;
    function load() {
      var flat = LAMPS[small.matches && cv.dataset.phone || cv.dataset.lights] || []; lamps = [];
      for (var i = 0; i < flat.length; i += 4) lamps.push({ x: flat[i], y: flat[i + 1], r: flat[i + 2], c: flat[i + 3], on: 1, k: 1, next: Math.random() * 40, busy: Math.random() });
    }
    function size() { var d = Math.min(devicePixelRatio || 1, 1.5); cv.width = view.clientWidth * d; cv.height = view.clientHeight * d; draw(); }
    function draw() {
      var W = cv.width, H = cv.height; ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = "lighter";
      lamps.forEach(function (l) { if (l.k < .04) return; var s = Math.max(l.r * H / 1000, .9) * 7; ctx.globalAlpha = l.k; ctx.drawImage(halo[l.c], l.x * W - s / 2, l.y * H - s / 2, s, s); });
    }
    function step() {
      lamps.forEach(function (l) {
        // blue lamps mostly stay lit; green ones flicker in bursts like network ports; amber ones blink slowly
        if (--l.next <= 0) { l.on = l.on ? (l.c || l.busy > .7 ? 0 : 1) : 1; l.next = l.c === 1 ? (l.busy > .45 ? 1 + Math.random() * 5 : 14 + Math.random() * 60) : l.c === 2 ? 14 : 8 + Math.random() * 70; }
        l.k += ((l.on ? 1 : .08) - l.k) * .6;
      });
      draw();
    }
    function run() { clearInterval(timer); timer = 0; if (seen && !off && !still && !document.hidden) timer = setInterval(step, 70); box.classList.toggle("rest", !timer); }
    load(); size();
    new ResizeObserver(size).observe(view); small.addEventListener("change", function () { load(); size(); });
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }).observe(box);
    document.addEventListener("visibilitychange", run);
    var stop = $(".hero > .pause"); if (stop && box.parentNode.classList.contains("hero")) stop.addEventListener("click", function () { off = !off; stop.textContent = off ? "Play" : "Pause"; stop.setAttribute("aria-pressed", off); run(); });
  });

  /* ---- Live check: every figure is measured in this browser ---- */
  $$('[data-scene="support"]').forEach(function (svg) {
    var put = function (id, text) { $('[data-live="' + id + '"]', svg).textContent = text; };
    var lamp = function (id, ok) { $('[data-lamp="' + id + '"]', svg).setAttribute("fill", ok ? "#1F9D61" : "#E8650A"); };
    var local = !/^https?:$/.test(location.protocol) || /^(localhost|127\.|\[::1\])/.test(location.hostname), safe = location.protocol === "https:";
    put("link", safe ? "Secure" : local ? "Connected" : "Not secure"); lamp("link", safe || local);
    function facts() {
      var n = performance.getEntriesByType("navigation")[0], ready = n ? n.domContentLoadedEventEnd : 0;
      if (ready) { put("load", (ready / 1000).toFixed(2) + " sec"); lamp("load", ready < 3000); }
      var got = performance.getEntriesByType("resource").filter(function (r) { return r.name.indexOf("?check=") < 0; }), bad = got.filter(function (r) { return r.responseStatus >= 400; }).length;
      put("files", got.length + 1 + (bad ? ", " + bad + " failed" : ", no errors")); lamp("files", !bad);
    }
    var times = [], asked = 0, timer = 0, seen = false;
    function plot() {
      var top = Math.max.apply(null, times.concat(20)) * 1.15, pts = times.map(function (t, i) { return [46 + (i + 16 - times.length) * 356 / 15, 330 - t / top * 62]; }), d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L"), end = pts[pts.length - 1];
      $(".ping-line", svg).setAttribute("d", d); $(".ping-fill", svg).setAttribute("d", d + "L" + end[0] + " 332L" + pts[0][0] + " 332Z");
      var dot = $(".ping-dot", svg); dot.setAttribute("cx", end[0]); dot.setAttribute("cy", end[1]); dot.setAttribute("opacity", 1);
    }
    function ping() {
      if (document.hidden) return;
      if (++asked > 40) { clearInterval(timer); return; }
      var from = performance.now();
      fetch("assets/img/favicon.svg?check=" + asked, { method: "HEAD", cache: "no-store" }).then(function (r) {
        if (!r.ok) throw 0;
        times.push(performance.now() - from); if (times.length > 16) times.shift();
        put("ping", Math.max(1, Math.round(times[times.length - 1])) + " ms"); put("at", "Checked " + new Date().toLocaleTimeString("en-GB")); plot(); facts();
      }).catch(function () { put("ping", "No reply"); });
    }
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting === seen) return; seen = e[0].isIntersecting; clearInterval(timer);
      if (seen) { facts(); if (/^http/.test(location.protocol)) { ping(); timer = setInterval(ping, 1500); } else put("ping", "Offline copy"); }
    }, { threshold: .2 }).observe(svg);
  });

  /* ---- Globe: a horizon view, with real daylight and local times, with real daylight and local times ---- */
  var globe = $(".globe");
  if (globe) (function () {
    var cv = $("canvas", globe), ctx = cv.getContext("2d"), pauseBtn = $(".pause", globe);
    var RAD = Math.PI / 180, W, H, R, cx, cy, lon = 48, tilt = -8, clock = 0, last = 0, paused = false, seen = false, running = false, drag = null, extra = 0, leanX = 0, leanY = 0, aimX = 0, aimY = 0;
    // simplified coastlines, as longitude,latitude pairs
    var LAND = [
      "-168,66,-162,70,-156,71,-141,70,-128,70,-115,68,-95,68,-94,72,-85,69,-82,67,-87,64,-94,60,-92,57,-82,55,-80,51,-79,55,-77,62,-70,61,-65,59,-61,56,-56,52,-60,50,-65,49,-61,46,-66,44,-70,43,-74,40,-76,36,-81,32,-80,26,-82,28,-84,30,-90,29,-97,27,-97,21,-94,18,-90,21,-87,21,-88,16,-83,15,-83,10,-78,9,-80,7,-85,10,-92,14,-97,16,-105,20,-109,25,-113,31,-110,23,-115,28,-117,33,-121,35,-124,40,-124,48,-130,54,-135,59,-145,60,-152,59,-158,56,-164,55,-158,59,-165,61,-161,64",
      "-80,73,-70,70,-62,66,-66,62,-73,65,-78,70", "-117,73,-105,73,-102,69,-115,69", "-90,76,-92,81,-65,83,-78,76", "-59,48,-56,51,-53,47", "-73,78,-60,82,-30,83,-18,79,-22,70,-40,65,-43,60,-50,62,-54,69", "-85,22,-75,20,-77,22,-82,23",
      "-78,8,-72,12,-62,10,-51,4,-50,0,-35,-6,-39,-15,-41,-22,-48,-27,-54,-34,-62,-40,-66,-45,-69,-52,-74,-52,-74,-42,-71,-30,-70,-18,-77,-13,-81,-5,-80,0",
      "-17,21,-10,30,-6,36,10,37,11,33,20,31,32,31,35,25,37,19,43,12,51,12,46,4,40,-3,39,-8,41,-15,35,-20,33,-27,27,-34,18,-34,12,-17,13,-8,9,-1,9,4,4,6,-8,5,-13,9,-17,15", "44,-16,50,-14,47,-25,44,-23",
      "-9,37,-9,43,-2,43.5,-1,46,-4.5,48.5,2,51,8,54,9,57.5,10.5,54,19,54.5,23,59,30,60,30,66,41,66.5,44,68,60,69,68,69,72,73,80,73,88,75.5,104,77.5,113,74,130,72,140,73,160,70,180,69,180,65,177,62.5,170,60,163,58,162,55,157,51,156,57,163,61,155,59,142,59,135,54.5,141,52,139,47,132,43,128,41,129,36,126,35,125,39,121,39,118,38,122,37,119,35,122,31,120,26,114,22,108,21,106,18,109,12,105,9,101,13,100,9,103,2,101,3,98,9,98,16,94,17,91,22,87,21,80,15,80,11,77.5,8,74,14,73,20,69,22,67,25,58,25.5,56,27,51,28,48,30,51,25,56,25,59.5,22.5,55,17,45,13,43,15,39,21,35,28,34.5,31,36,36,30,36.5,27,37,26,40,30,41,41,41,38,45,39,47,34,45,31,46,28,43,28,41,23,40.5,23,37,21.5,37,19,42,13,45.5,18,40,16,38,15,40,10,44,3,43,0,39,-2,37,-5,36",
      "5,59,5,62,12,66,18,70,28,71,40,67.5,30,66,30,60.5,22,60,22,63,25,65.5,21,65,17,61,18,59.5,16,56.5,13,55.5,11,59,8,58", "-5,50,1,51,1.5,53,-2,56,-2,57.5,-5,58.5,-6,56,-3,54,-5,52", "-10,52,-6,52,-6,55,-9,54.5", "-24,65.5,-14,66,-14,64.5,-20,63.5",
      "130,32,132,34,137,35,140,35,142,39,141,41.5,139,38,134,36,130,34", "140,42,145,43.5,142,45.5,140,43", "142,46,144,50,143,54,142,52", "120,18,122,18,126,7,122,7,120,14", "95,5,98,4,106,-6,102,-4", "109,1,117,7,118,1,115,-4,110,-3", "106,-6,114,-8,112,-7", "131,-1,141,-3,150,-10,141,-9,133,-4", "80,9,82,7,80,6",
      "114,-22,122,-18,131,-12,136,-12,140,-17,142,-11,146,-19,153,-26,150,-37,140,-38,131,-31,116,-35"
    ].map(function (s) { var n = s.split(",").map(Number), p = []; for (var i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; });
    var CASPIAN = [[47, 45], [53, 46], [53, 37], [49, 38]];
    function inside(p, x, y) {
      for (var i = 0, j = p.length - 1, c = false; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
      return c;
    }
    var vec = function (lo, la) { var c = Math.cos(la * RAD); return [c * Math.cos(lo * RAD), c * Math.sin(lo * RAD), Math.sin(la * RAD)]; };
    var dots = [], STEP = 1.5;
    for (var la = -56; la <= 83; la += STEP) {
      var gap = STEP / Math.cos(la * RAD);
      for (var lo = -180; lo < 180; lo += gap) if (LAND.some(function (p) { return inside(p, lo, la); }) && !inside(CASPIAN, lo, la)) dots.push(vec(lo, la));
    }
    var HOME = vec(77.03, 28.46), cities = [["New York", -74, 40.7, "America/New_York"], ["London", -.1, 51.5, "Europe/London"], ["Dubai", 55.3, 25.2, "Asia/Dubai"], ["Tokyo", 139.7, 35.7, "Asia/Tokyo"]].map(function (c, i) {
      var v = vec(c[1], c[2]), d = Math.acos(HOME[0] * v[0] + HOME[1] * v[1] + HOME[2] * v[2]), path = [];
      for (var k = 0; k <= 72; k++) {
        var t = k / 72, a = Math.sin((1 - t) * d) / Math.sin(d), b = Math.sin(t * d) / Math.sin(d), up = 1 + Math.sin(Math.PI * t) * d * .05;
        path.push([0, 1, 2].map(function (n) { return (HOME[n] * a + v[n] * b) * up; }));
      }
      return { name: c[0], v: v, path: path, at: i * 1.7, time: new Intl.DateTimeFormat("en-GB", { timeZone: c[3], hour: "2-digit", minute: "2-digit" }) };
    });
    var homeTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    var sun;
    function setSun() {
      var n = new Date(), day = (Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()) - Date.UTC(n.getUTCFullYear(), 0, 0)) / 864e5;
      sun = vec((12 - n.getUTCHours() - n.getUTCMinutes() / 60) * 15, -23.44 * Math.cos((day + 10) / 365.25 * 2 * Math.PI));
    }
    setSun(); setInterval(setSun, 60000);

    var cl, sl, ct, st;
    // returns screen x, y and depth (above 0 = facing us)
    function project(v) {
      var x = v[0] * cl + v[1] * sl, y = -v[0] * sl + v[1] * cl;
      return [cx + y * R, cy - (v[2] * ct - x * st) * R, x * ct + v[2] * st];
    }
    var visible = function (p) { return p[2] > 0 || Math.hypot(p[0] - cx, p[1] - cy) > R; };
    function layout() {
      W = cv.clientWidth; H = cv.clientHeight;
      var dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.max(W * .52, H * 1.05, 360); cx = W / 2; cy = 84 + R;
    }
    function label(p, name, time, side) {
      var small = W < 700;
      ctx.textAlign = side < 0 ? "right" : "left";
      ctx.font = "600 " + (small ? 13 : 15) + "px Archivo, sans-serif"; ctx.fillStyle = "#fff"; ctx.fillText(name, p[0] + side * 12, p[1] - 4);
      ctx.font = "500 " + (small ? 12 : 14) + "px Archivo, sans-serif"; ctx.fillStyle = "#C5D5FC"; ctx.fillText(time, p[0] + side * 12, p[1] + 13);
    }
    function trace(path, a, b) {
      ctx.beginPath(); var pen = false;
      for (var i = Math.max(0, a); i <= Math.min(path.length - 1, b); i++) {
        var p = project(path[i]);
        if (visible(p)) { if (pen) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); pen = true; } else pen = false;
      }
      ctx.stroke();
    }
    function draw() {
      cl = Math.cos((lon + extra + leanX) * RAD); sl = Math.sin((lon + extra + leanX) * RAD); ct = Math.cos((tilt + leanY) * RAD); st = Math.sin((tilt + leanY) * RAD);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#183781"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.strokeStyle = "rgba(197,213,252,.45)"; ctx.lineWidth = 1.5; ctx.stroke();
      var size = clamp(R / 210, 1.7, 3.4);
      // dots that share a shade are filled together, which keeps the turn smooth
      var shades = {};
      dots.forEach(function (v) {
        var p = project(v);
        if (p[2] < .02 || p[1] > H + 4 || p[0] < -4 || p[0] > W + 4) return;
        var light = Math.round(clamp((v[0] * sun[0] + v[1] * sun[1] + v[2] * sun[2]) * 3 + .5, 0, 1) * 10) / 10, edge = Math.ceil(Math.min(1, p[2] * 4) * 5) / 5;
        var key = "rgba(" + Math.round(140 + 70 * light) + "," + Math.round(170 + 60 * light) + "," + Math.round(214 + 38 * light) + "," + ((.65 + .35 * light) * edge).toFixed(2) + ")";
        var path = shades[key] || (shades[key] = new Path2D()), s = size * (.45 + .55 * p[2]);
        path.moveTo(p[0] + s, p[1]); path.arc(p[0], p[1], s, 0, 7);
      });
      Object.keys(shades).forEach(function (key) { ctx.fillStyle = key; ctx.fill(shades[key]); });
      ctx.lineCap = "round";
      cities.forEach(function (c, i) {
        c.out = still ? 1 : ease(clamp((clock - .9 - i * .25) / 1.4, 0, 1));
        ctx.strokeStyle = "rgba(255,255,255,.38)"; ctx.lineWidth = 1.5; trace(c.path, 0, Math.round(72 * c.out));
        if (still || clock < 3.2) return;
        var t = ((clock + c.at) % 7) / 7 * 1.3, head = Math.round(t * 72);   // a signal travels out, then rests
        if (t < 1.2) { ctx.strokeStyle = "#FF8A33"; ctx.lineWidth = 3; trace(c.path, head - 12, head); }
      });
      var now = new Date();
      cities.forEach(function (c) {
        var p = project(c.v); if (p[2] < .08 || c.out < 1) return;
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, 7); ctx.fill();
        label(p, c.name, c.time.format(now), c.name === "Tokyo" ? 1 : -1);
      });
      var h = project(HOME);
      if (h[2] > .08) {
        ctx.fillStyle = "#FF8A33"; ctx.beginPath(); ctx.arc(h[0], h[1], 6, 0, 7); ctx.fill();
        ctx.strokeStyle = "rgba(255,138,51,.6)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h[0], h[1], 12, 0, 7); ctx.stroke();
        var side = h[0] > W - 100 ? -1 : 1;   // keep the label on screen
        label([h[0] + 6 * side, h[1]], "Gurugram", homeTime.format(now), side);
      }
    }
    function frame(now) {
      if (paused || !seen || document.hidden) { running = false; return; }
      var dt = Math.min((now - last) / 1000, .05); last = now; clock += dt;
      leanX += (aimX - leanX) * Math.min(1, dt * 2.5); leanY += (aimY - leanY) * Math.min(1, dt * 2.5);
      if (!drag) { lon = W < 700 ? 66 - 40 * Math.sin(clock / 14) : 48 - 66 * Math.sin(clock / 14); extra *= Math.pow(.35, dt); }   // sweeps between Europe, Asia and the Atlantic
      draw(); requestAnimationFrame(frame);
    }
    function go() { if (!running && !still) { running = true; last = performance.now(); requestAnimationFrame(frame); } }
    layout(); draw(); ready.then(draw); go();
    new ResizeObserver(function () { layout(); draw(); }).observe(cv);
    new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) go(); }).observe(globe);
    document.addEventListener("visibilitychange", go);
    pauseBtn.addEventListener("click", function () { paused = !paused; pauseBtn.textContent = paused ? "Play" : "Pause"; pauseBtn.setAttribute("aria-pressed", paused); go(); });
    globe.parentNode.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") { aimX = (e.clientX / innerWidth - .5) * 9; aimY = (.5 - e.clientY / innerHeight) * 5; } });
    globe.parentNode.addEventListener("pointerleave", function () { aimX = aimY = 0; });
    cv.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, from: extra }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", function (e) { if (drag) { extra = drag.from - (e.clientX - drag.x) / R / RAD; if (paused || still) draw(); } });
    ["pointerup", "pointercancel"].forEach(function (n) { cv.addEventListener(n, function () { drag = null; }); });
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

  /* ---- Steps: the line runs from one step to the next, lighting each in turn ---- */
  var flow = $(".flow");
  if (flow && !still) {
    flow.classList.add("wait");
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) flow.classList.replace("wait", "run"); flow.classList.toggle("off", !e[0].isIntersecting); }, { threshold: .25 }).observe(flow);
  }

  /* ---- Operations screen: daylight on the map and who is in office hours now ---- */
  $$('[data-scene="ops"]').forEach(function (svg) {
    function now() {
      var d = new Date(), R = Math.PI / 180, day = (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5;
      var dec = -23.44 * Math.cos((day + 10) / 365.25 * 2 * Math.PI) * R, noon = (12 - d.getUTCHours() - d.getUTCMinutes() / 60) * 15;
      $$("[data-at]", svg).forEach(function (p) { var a = p.dataset.at.split(","), up = Math.sin(a[1] * R) * Math.sin(dec) + Math.cos(a[1] * R) * Math.cos(dec) * Math.cos((a[0] - noon) * R); p.setAttribute("opacity", (.32 + .68 * clamp(up * 3 + .5, 0, 1)).toFixed(2)); });
      $$("[data-hours]", svg).forEach(function (t) {
        var p = {}; new Intl.DateTimeFormat("en-GB", { timeZone: t.dataset.hours, weekday: "short", hour: "2-digit", hourCycle: "h23" }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
        var rest = /Sat|Sun/.test(p.weekday), open = !rest && +p.hour >= 9 && +p.hour < 18;
        t.textContent = rest ? "Weekend" : open ? "In hours" : "After hours"; t.previousElementSibling.setAttribute("fill", open ? "#5CF5A6" : "#7C97D3");
      });
      $('[data-live="utc"]', svg).textContent = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(d) + " UTC";
    }
    now(); setInterval(now, 15000);
  });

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
