(() => {
  const A = window.AGENCY, T = window.TEXTS;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m)), nb = s => s.replace(/ ([?!:;])/g, "\u00a0$1");
  const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), plus = (s, n) => { const d = new Date(s + "T12:00"); d.setDate(d.getDate() + n); return iso(d); };
  const today = iso(new Date()), pref = (navigator.language || "fr").slice(0, 2), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const N = A.cars.length, S = { lang: T[pref] ? pref : "fr", place: 0, from: plus(today, 3), to: plus(today, 8), car: A.cars[A.start || 0] };
  const t = () => T[S.lang], nDays = () => Math.max(1, Math.round((new Date(S.to + "T12:00") - new Date(S.from + "T12:00")) / 864e5));
  const dLabel = () => { const n = nDays(); return n + "\u00a0" + (n > 1 ? t().days : t().day); }, num = n => n.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0");
  const dateLabel = s => new Date(s + "T12:00").toLocaleDateString(S.lang, { day: "numeric", month: "long" });
  const base = () => ({ city: A.city, agency: A.name, n: N, d: dLabel() }), wa = m => "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(m);
  const spec = c => fill(t().spec, c);
  const message = () => fill(t().msg, { ...base(), car: S.car.model, from: dateLabel(S.from), to: dateLabel(S.to), place: t().places[S.place], total: num(S.car.price * nDays()), name: $("#name").value.trim() ? fill(t().me, { name: $("#name").value.trim() }) : "" });

  /* ---- un seul réglage, l'angle a (0 à 45 degrés) : le monde penche et la moto qui va avec arrive ---- */
  const stage = $("#stage"), F = 6, STEP = 9, at = i => F + i * STEP, ez = x => { x = Math.min(1, Math.max(0, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const bikes = A.cars.map(c => { const d = el("div", "bike"), i = el("img"); i.src = "img/" + c.id + ".webp"; i.alt = c.model; d.style.setProperty("--s", c.w || 1); d.append(i); $("#bikes").append(d); return d; });
  const words = A.cars.map((c, i) => { const w = el("div", "word"); (c.word).split("|").forEach(x => w.append(el("span", "", x))); $("#words").append(w); return w; });
  const arc = $("#arc"), X = k => 12 + 336 * k, Y = k => 62 - Math.sin(k * Math.PI) * 42;
  arc.innerHTML = Array.from({ length: 46 }, (_, i) => { const k = i / 45, big = !((i - F) % STEP) && i >= F; return `<path d="M${X(k)} ${Y(k)}v${big ? -20 : -10}" stroke="#fff" stroke-width="${big ? 3.4 : 1.5}" stroke-opacity="${big ? 1 : .7}"/>`; }).join("") + '<g id="ndl"><path d="M0 -34L11 6H-11Z" fill="#131211"/><circle cy="2" r="14" fill="#fff"/><circle cy="2" r="5" fill="#131211"/></g>';
  let ang = at(A.start || 0), raf = 0, W = 0;
  function fit() {
    W = stage.clientWidth; const H = stage.clientHeight, wide = W >= 900, hor = H * (wide ? .66 : .52), hi = $(".hi"), free = hor - (wide ? 215 : hi.offsetTop + hi.offsetHeight + 20);
    words.forEach(w => { const n = w.children.length; w.style.fontSize = "100px"; let mw = 0; [...w.children].forEach(s => { s.style.display = "inline-block"; mw = Math.max(mw, s.getBoundingClientRect().width / 1); s.style.display = "block"; }); w.dataset.w = mw; const f = Math.min(W * (wide ? .9 : 1.02) / mw * 100, free / (n * .74) * (wide ? 1.05 : 1.1)); w.style.fontSize = f + "px"; w.dataset.pw = mw * f / 100; });
    draw(ang);
  }
  function draw(a) {
    ang = a = Math.max(0, Math.min(45, a)); const q = (a - F) / STEP, tilt = a * (W >= 900 ? .24 : .4);
    $("#world").style.transform = `rotate(${tilt.toFixed(2)}deg)`;
    bikes.forEach((b, i) => {
      let d = i - q; if (i === 0 && d > 0) d = 0; if (i === N - 1 && d < 0) d = 0;
      const e = Math.sign(d) * ez((Math.abs(d) - .18) / .64), on = Math.abs(e) < 1; b.style.visibility = words[i].style.visibility = on ? "visible" : "hidden"; if (!on) return;
      const wheel = Math.sin(Math.min(1, Math.abs(e)) * Math.PI) * 9;
      b.style.transform = `translateX(${(-50 + 0).toFixed(1)}%) translateX(${(e * -1.25 * W).toFixed(1)}px) rotate(${(wheel * (e > 0 ? 1 : -.4)).toFixed(2)}deg) scale(${A.cars[i].w || 1})`; b.style.transformOrigin = "70% 100%";
      const pw = +words[i].dataset.pw || W; words[i].style.transform = `translate(${(-pw / 2 + e * .5 * W).toFixed(1)}px,${(Math.abs(e) * 105).toFixed(1)}%)`;
    });
    const k = a / 45; $("#ndl").setAttribute("transform", `translate(${X(k)} ${Y(k)})`); $("#deg").textContent = Math.round(a) + "°";
    const i = idx(); if (i !== shown) { shown = i; panel(); }
  }
  let shown = -1; const idx = () => Math.max(0, Math.min(N - 1, Math.round((ang - F) / STEP)));
  function panel() { const i = idx(), c = S.car = A.cars[i]; $("#use").textContent = t().uses[i]; $("#d-car").textContent = c.model; $("#d-price").textContent = num(c.price) + " " + t().perDay; $("#lean").value = ang; $("#lean").setAttribute("aria-valuetext", Math.round(ang) + "°, " + c.model); }
  function go(to, D = 800) {
    cancelAnimationFrame(raf); if (calm.matches) return draw(to); const a0 = ang, t0 = performance.now();
    const step = n => { const x = Math.min(1, (n - t0) / D); draw(a0 + (to - a0) * (1 - Math.pow(1 - x, 4))); if (x < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
  }
  const settle = () => go(at(idx()), 420);
  $("#lean").addEventListener("input", e => { cancelAnimationFrame(raf); draw(+e.target.value); }); $("#lean").addEventListener("change", settle);
  $("#lean").addEventListener("keydown", e => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s) { e.preventDefault(); go(at(Math.max(0, Math.min(N - 1, idx() + s)))); } });
  let drag = null;
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button,a,input")) return; cancelAnimationFrame(raf); drag = { x: e.clientX, a: ang }; });
  addEventListener("pointermove", e => { if (drag) draw(drag.a + (e.clientX - drag.x) / W * 22); });
  const drop = e => { if (!drag) return; const m = e.clientX - drag.x, i0 = Math.round((drag.a - F) / STEP); drag = null; if (Math.abs(m) > 40 && idx() === i0) go(at(Math.max(0, Math.min(N - 1, i0 + Math.sign(m))))); else settle(); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);

  function prices() {
    $("#fleet-h").textContent = fill(t().fleet, base());
    $("#list").replaceChildren(...A.cars.map(c => {
      const li = el("li"), b = el("button"), im = el("img"), p = el("p"); b.type = "button"; im.src = "img/" + c.id + ".webp"; im.alt = ""; im.loading = "lazy";
      p.append(el("strong", "", num(c.price * nDays()) + " DH"), document.createTextNode(fill(t().spec, c).split(",")[0])); b.append(el("b", "", c.word), im, p);
      b.setAttribute("aria-label", t().book + " " + c.model + ", " + num(c.price * nDays()) + " DH"); b.addEventListener("click", () => open(c)); li.append(b); return li;
    }));
  }
  // les dessins du roadbook : on part du point, on suit la flèche
  const TUL = ["M30 88V52Q30 34 50 34H72", "M44 88V58Q44 44 32 36L20 26", "M34 88V60Q34 48 48 42T62 22V14", "M56 88V66Q56 54 42 48T30 24V14", "M24 88V74Q24 62 40 62H50Q66 62 66 48T52 34H46Q34 34 34 22V14"], SIDE = ["M30 40V12", "M44 58V16", "M34 60L14 48", "M56 66L78 56", "M66 48L82 40"];
  const tulip = i => { const s = el("span", "tu"); s.innerHTML = `<svg viewBox="0 0 92 100" aria-hidden="true"><defs><marker id="ar${i}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#131211"/></marker></defs><path d="${SIDE[i % 5]}" stroke="#131211" stroke-width="3" fill="none"/><path d="${TUL[i % 5]}" stroke="#131211" stroke-width="6" fill="none" marker-end="url(#ar${i})"/><circle cx="${TUL[i % 5].match(/M(\d+)/)[1]}" cy="88" r="7.5" fill="#e01a14"/></svg>`; return s; };

  function render() {
    const x = t(), o = base();
    document.documentElement.lang = S.lang; document.title = A.name + ", " + fill(x.foot, o);
    $$("[data-t]").forEach(n => { n.textContent = nb(fill(x[n.dataset.t], o)); }); $$("[data-name]").forEach(n => { n.textContent = A.name; });
    const demo = $("#demo"); demo.hidden = !A.demo; demo.textContent = A.demo === "proposal" ? x.demoProposal : x.demoSample;
    $$("#langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === S.lang)); $("#lean").setAttribute("aria-label", x.drag);
    const sel = $("#place"); sel.replaceChildren(...x.places.map((p, i) => { const q = el("option", "", p); q.value = i; return q; })); sel.value = S.place;
    $("#from").min = today; $("#from").value = S.from; $("#to").min = plus(S.from, 1); $("#to").value = S.to; $("#name").placeholder = x.nameP; $("#x").setAttribute("aria-label", x.close);
    const r = $("#rating"); r.hidden = !A.rating; if (A.rating) r.textContent = "★ " + A.rating.score + " Google (" + A.rating.count + ")";
    $("#stops").replaceChildren(...A.trips.map((k, i) => { const c = A.cars.find(q => q.id === k.car), li = el("li"), b = el("button"), km = el("span", "km"), pl = el("span", "pl"), top = el("span"); b.type = "button"; km.append(el("b", "", k.km), document.createTextNode("km")); top.append(el("strong", "", k.place)); if (k.road) { top.append(document.createElement("br"), el("em", "", k.road)); } pl.append(top, el("span", "", fill(x.with, { car: c.model }))); b.append(km, tulip(i), pl); b.addEventListener("click", () => open(c)); li.append(b); return li; }));
    $("#cond").replaceChildren(...x.cond.map(([a, b]) => { const d = el("div"); d.append(el("dt", "", a), el("dd", "", b)); return d; }));
    $("#hello").href = wa(fill(x.hello, o)); $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(A.maps || A.city);
    prices(); shown = -1; fit(); sheet();
  }
  function sheet() { const c = S.car; $("#s-img").src = "img/" + c.id + ".webp"; $("#s-img").alt = c.model; $("#s-car").textContent = c.model; $("#s-sum").textContent = num(c.price * nDays()) + " " + fill(t().total, base()); $("#bubble").textContent = message(); $("#send").href = wa(message()); }
  function open(c) { S.car = c; sheet(); $("#sheet").showModal(); }
  $("#langs").addEventListener("click", e => { const l = e.target.dataset.l; if (l) { S.lang = l; render(); } });
  $("#place").addEventListener("change", e => { S.place = +e.target.value; });
  $("#from").addEventListener("change", e => { if (!e.target.value) return; S.from = e.target.value; if (S.to <= S.from) S.to = plus(S.from, 1); $("#to").min = plus(S.from, 1); $("#to").value = S.to; prices(); });
  $("#to").addEventListener("change", e => { if (!e.target.value) return; S.to = e.target.value > S.from ? e.target.value : plus(S.from, 1); e.target.value = S.to; prices(); });
  $("#book").addEventListener("submit", e => e.preventDefault()); $("#go").addEventListener("click", () => open(A.cars[idx()]));
  $("#name").addEventListener("input", sheet); $("#x").addEventListener("click", () => $("#sheet").close()); $("#sheet").addEventListener("click", e => { if (e.target.id === "sheet") e.target.close(); });
  render(); document.fonts.ready.then(fit);
  let lw = innerWidth; addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; fit(); } });
  if (!calm.matches) { const a = ang; draw(0); setTimeout(() => go(a, 1900), 250); }
  window.STAGE = { draw, go, at, fit };
})();
