(() => {
  const A = window.AGENCY, T = window.TEXTS;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m)), nb = s => s.replace(/ ([?!:;])/g, "\u00a0$1").replace(/(\d) h\b/g, "$1\u00a0h");
  const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), plus = (s, n) => { const d = new Date(s + "T12:00"); d.setDate(d.getDate() + n); return iso(d); };
  const today = iso(new Date()), pref = (navigator.language || "fr").slice(0, 2), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const SL = A.slots, N = SL.length, item = id => A.cars.find(c => c.id === id), S = { lang: T[pref] ? pref : "fr", slot: A.start, from: plus(today, 3), ppl: 2, car: item(SL[A.start].id) };
  const t = () => T[S.lang], num = n => n.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0");
  const dLabel = () => S.ppl + "\u00a0" + (S.ppl > 1 ? t().many : t().one), dateLabel = s => new Date(s + "T12:00").toLocaleDateString(S.lang, { day: "numeric", month: "long" });
  const base = () => ({ city: A.city, agency: A.name, n: A.cars.length, d: dLabel() }), wa = m => "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(m);
  const label = c => t().items[c.id][0], detail = c => t().items[c.id][1];
  const message = () => fill(t().msg, { ...base(), car: label(S.car), from: dateLabel(S.from), place: t().places[S.slot], total: num(S.car.price * S.ppl), name: $("#name").value.trim() ? fill(t().me, { name: $("#name").value.trim() }) : "" });

  /* ---- la scène dépend d'une seule chose : l'heure h. Le soleil, le ciel, le sable et l'engin suivent ---- */
  const stage = $("#stage"), ez = x => { x = Math.min(1, Math.max(0, x)); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const hex = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)), lerp = (a, b, k) => a + (b - a) * k, mix = (a, b, k) => { a = hex(a); b = hex(b); return "rgb(" + a.map((v, i) => Math.round(lerp(v, b[i], k))) + ")"; };
  const H0 = SL[0].h, H1 = SL[N - 1].h;
  const LIGHT = [ // un réglage de lumière par créneau
    { top: "#79b4dc", mid: "#cfe0dd", low: "#ffd9a0", sun: "#fff3cf", word: "#ffffff", b: 1.06, s: .92, r: 0, d: 0, size: .30, sy: .47 },
    { top: "#1f7fcb", mid: "#6db6e2", low: "#d9ecec", sun: "#ffe27a", word: "#ffffff", b: 1.2, s: .85, r: 6, d: 0, size: .34, sy: .27 },
    { top: "#4a1440", mid: "#c9321f", low: "#ff9a2e", sun: "#ffbe1f", word: "#fff6e0", b: .8, s: 1.45, r: -13, d: .34, size: .58, sy: .4 }
  ];
  const veh = SL.map(s => { const d = el("div", "veh"), i = el("img"); i.src = "img/" + s.img + ".webp"; i.alt = ""; d.style.setProperty("--w", s.w || 1); d.append(i); $("#vehs").append(d); return d; });
  let hour = SL[A.start].h, raf = 0;
  const posOf = h => { h = Math.max(H0, Math.min(H1, h)); let i = 0; while (i < N - 2 && h > SL[i + 1].h) i++; return i + (h - SL[i].h) / (SL[i + 1].h - SL[i].h); };
  function draw(h) {
    hour = h = Math.max(H0, Math.min(H1, h)); const W = stage.clientWidth, Hh = stage.clientHeight, p = posOf(h), i = Math.min(N - 2, Math.floor(p)), k = p - i, a = LIGHT[i], b = LIGHT[i + 1], v = q => lerp(a[q], b[q], k);
    const wide = W >= 900, hi = $(".hi"); $("#hour").style.top = wide ? "" : hi.offsetTop + hi.offsetHeight + 12 + "px"; const x = (h - H0) / (H1 - H0), st = stage.style;
    $("#sky").style.background = `linear-gradient(${mix(a.top, b.top, k)}, ${mix(a.mid, b.mid, k)} 34%, ${mix(a.low, b.low, k)} 58%)`;
    const d = v("size") * (wide ? Math.min(W * .5, Hh * .9) : W), sun = $("#sun"); sun.style.width = sun.style.height = d + "px"; sun.style.background = mix(a.sun, b.sun, k);
    sun.style.transform = `translate(${lerp(.14, wide ? .8 : .72, x) * W - d / 2}px,${v("sy") * Hh - d / 2}px)`; sun.style.boxShadow = `0 0 ${d * .5}px ${d * .12}px ${mix(a.sun, b.sun, k).replace("rgb", "rgba").replace(")", ",.45)")}`;
    $("#hour").textContent = Math.round(h) + "h"; $("#hour").style.color = mix(a.word, b.word, k);
    const f = `brightness(${v("b").toFixed(3)}) saturate(${v("s").toFixed(3)}) hue-rotate(${v("r").toFixed(1)}deg)`; $("#dune").style.filter = f; $("#shade").style.opacity = v("d").toFixed(3);
    $("#vehs").style.filter = `brightness(${lerp(1, v("b"), .5).toFixed(3)}) saturate(${lerp(1, v("s"), .35).toFixed(3)})`;
    veh.forEach((n, j) => { const q = j - p, e = Math.sign(q) * ez((Math.abs(q) - .3) / .5), on = Math.abs(e) < 1; n.style.visibility = on ? "visible" : "hidden"; if (on) n.style.transform = `translate(calc(-50% + ${(e * 1.2 * W).toFixed(1)}px),${(Math.sin(Math.abs(e) * 9) * 12).toFixed(1)}px) rotate(${(e * -9 + Math.sin(e * 14) * 2.2).toFixed(2)}deg)`; });
    $("#knob").style.left = `calc(23px + (100% - 46px) * ${x.toFixed(4)})`;
    const j = Math.round(p); if (j !== shown) { shown = j; panel(); }
  }
  let shown = -1;
  function panel() { const s = SL[shown < 0 ? A.start : shown], c = item(s.id); S.slot = Math.max(0, shown); S.car = c; $("#d-car").textContent = label(c); $("#d-price").textContent = num(c.price) + " " + t().perDay; const r = $("#time"); r.value = hour; r.setAttribute("aria-valuetext", s.h + "h, " + label(c)); $("#place").value = S.slot; $$("#marks button").forEach((b, i) => b.setAttribute("aria-pressed", i === shown)); }
  function go(to, D = 900) { cancelAnimationFrame(raf); if (calm.matches) return draw(to); const a = hour, t0 = performance.now(); const step = n => { const x = Math.min(1, (n - t0) / D); draw(a + (to - a) * ez(x)); if (x < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
  const settle = () => go(SL[Math.round(posOf(hour))].h, 500), jump = i => go(SL[Math.max(0, Math.min(N - 1, i))].h, 1100);
  $("#time").addEventListener("input", e => { cancelAnimationFrame(raf); draw(+e.target.value); }); $("#time").addEventListener("change", settle);
  $("#time").addEventListener("keydown", e => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s) { e.preventDefault(); jump(Math.round(posOf(hour)) + s); } });
  let drag = null;
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button,a,input")) return; cancelAnimationFrame(raf); drag = { x: e.clientX, h: hour, i: Math.round(posOf(hour)) }; });
  addEventListener("pointermove", e => { if (drag) draw(drag.h + (e.clientX - drag.x) / stage.clientWidth * 9); });
  const drop = e => { if (!drag) return; const m = e.clientX - drag.x, i0 = drag.i; drag = null; if (Math.abs(m) > 40 && Math.round(posOf(hour)) === i0) jump(i0 + Math.sign(m)); else settle(); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);

  /* ---- les sorties : des couches de sable, de la plus claire à la plus sombre ---- */
  const SAND = [["#f6d49a", 0], ["#eeb164", 0], ["#e08a3c", 0], ["#b54c1b", 1], ["#86301a", 1], ["#4d1814", 1]];
  const EDGE = ["M0 60C90 14 170 6 250 34S360 84 400 70V101H0Z", "M0 40C60 84 150 80 220 44S350 0 400 22V101H0Z", "M0 74C110 70 160 20 240 14S360 40 400 56V101H0Z"];
  function layers() {
    $("#fleet-h").textContent = fill(t().fleet, base());
    $("#list").replaceChildren(...A.cars.map((c, i) => {
      const [col, light] = SAND[i % 6], li = el("li", light ? "lt" : ""), b = el("button"), sun = el("span", "disc"), im = el("img"), tx = el("span", "tx"); li.style.setProperty("--c", col); b.type = "button";
      im.src = "img/" + c.id + ".webp"; im.alt = ""; im.loading = "lazy"; sun.append(im);
      const e = el("span", "edge"); e.innerHTML = `<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path d="${EDGE[i % 3]}" fill="${col}"/></svg>`;
      tx.append(el("strong", "", label(c)), el("span", "", detail(c)), el("b", "", num(c.price * S.ppl) + " DH")); b.append(sun, e, tx); b.setAttribute("aria-label", t().book + " " + label(c) + ", " + num(c.price * S.ppl) + " DH"); b.addEventListener("click", () => open(c)); li.append(b); return li;
    }));
  }
  function track() { // une trace de pneus qui descend le long des étapes
    const box = $("#steps"), W = box.clientWidth, H = box.clientHeight, wide = W >= 900, x = wide ? W * .5 : 46, a = wide ? W * .16 : 20; let d = `M${x} -40`; const n = 5;
    for (let i = 0; i < n; i++) { const y0 = i * H / n - (i ? 0 : 40), y1 = (i + 1) * H / n + (i === n - 1 ? 60 : 0), s = i % 2 ? 1 : -1; d += ` C${x + a * s} ${y0 + (y1 - y0) * .33} ${x + a * s} ${y0 + (y1 - y0) * .66} ${x} ${y1}`; }
    const w = wide ? 58 : 30; $("#track").setAttribute("viewBox", `0 0 ${W} ${H}`); $("#track").innerHTML = `<path d="${d}" fill="none" stroke="#b54c1b" stroke-width="${w}" stroke-dasharray="6 7"/><path d="${d}" fill="none" stroke="#2b0d0b" stroke-width="${w * .22}"/>`;
  }
  function render() {
    const x = t(), o = base();
    document.documentElement.lang = S.lang; document.title = A.name + ", " + fill(x.foot, o);
    $$("[data-t]").forEach(n => { n.textContent = nb(fill(x[n.dataset.t], o)); }); $$("[data-name]").forEach(n => { n.textContent = A.name; });
    const demo = $("#demo"); demo.hidden = !A.demo; demo.textContent = A.demo === "proposal" ? x.demoProposal : x.demoSample;
    $$("#langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === S.lang)); $("#time").setAttribute("aria-label", x.pick);
    $("#marks").replaceChildren(...SL.map((s, i) => { const b = el("button", "", s.h + "\u00a0h"); b.type = "button"; b.addEventListener("click", () => jump(i)); return b; }));
    $("#place").replaceChildren(...x.places.map((p, i) => { const q = el("option", "", nb(p)); q.value = i; return q; }));
    $("#ppl").replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8].map(i => { const q = el("option", "", i + " " + (i > 1 ? x.many : x.one)); q.value = i; return q; })); $("#ppl").value = S.ppl;
    $("#from").min = today; $("#from").value = S.from; $("#name").placeholder = x.nameP; $("#x").setAttribute("aria-label", x.close);
    const r = $("#rating"); r.hidden = !A.rating; if (A.rating) r.textContent = "★ " + A.rating.score + " Google (" + A.rating.count + ")";
    $("#stops").replaceChildren(...x.steps.map(([a, b]) => { const li = el("li"); li.append(el("strong", "", a), el("p", "", b)); return li; }));
    $("#cond").replaceChildren(...x.cond.map(([a, b]) => { const d = el("div"); d.append(el("dt", "", a), el("dd", "", b)); return d; }));
    $("#hello").href = wa(fill(x.hello, o)); $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(A.maps || A.city);
    layers(); shown = -1; draw(hour); track(); sheet();
  }
  function sheet() { const c = S.car; $("#s-img").src = "img/" + c.id + ".webp"; $("#s-img").alt = ""; $("#s-car").textContent = label(c); $("#s-sum").textContent = num(c.price * S.ppl) + " " + fill(t().total, base()); $("#bubble").textContent = nb(message()); $("#send").href = wa(message()); }
  function open(c) { S.car = c; sheet(); $("#sheet").showModal(); }
  $("#langs").addEventListener("click", e => { const l = e.target.dataset.l; if (l) { S.lang = l; render(); } });
  $("#place").addEventListener("change", e => { S.slot = +e.target.value; }); $("#ppl").addEventListener("change", e => { S.ppl = +e.target.value; layers(); });
  $("#from").addEventListener("change", e => { if (e.target.value) S.from = e.target.value; });
  $("#book").addEventListener("submit", e => e.preventDefault()); $("#go").addEventListener("click", () => { S.slot = shown; open(item(SL[shown].id)); });
  $("#name").addEventListener("input", sheet); $("#x").addEventListener("click", () => $("#sheet").close()); $("#sheet").addEventListener("click", e => { if (e.target.id === "sheet") e.target.close(); });
  $("#time").min = H0; $("#time").max = H1; render(); document.fonts.ready.then(track);
  let lw = innerWidth; addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; draw(hour); track(); } });
  if (!calm.matches) { const h = hour; draw(H0); setTimeout(() => go(h, 2600), 400); }
  window.STAGE = { draw, go, jump };
})();
