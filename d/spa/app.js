(() => {
  const A = window.AGENCY, T = window.TEXTS;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m)), nb = s => s.replace(/ ([?!:;])/g, "\u00a0$1").replace(/(\d) h\b/g, "$1\u00a0h");
  const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), plus = (s, n) => { const d = new Date(s + "T12:00"); d.setDate(d.getDate() + n); return iso(d); };
  const today = iso(new Date()), pref = (navigator.language || "fr").slice(0, 2), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const S = { lang: T[pref] ? pref : "fr", slot: A.start || 0, from: plus(today, 2), ppl: 1, car: A.cars[0] };
  const t = () => T[S.lang], num = n => n.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0");
  const dLabel = () => S.ppl + "\u00a0" + (S.ppl > 1 ? t().many : t().one), dateLabel = s => new Date(s + "T12:00").toLocaleDateString(S.lang, { day: "numeric", month: "long" });
  const base = () => ({ city: A.city, agency: A.name, n: A.cars.length, d: dLabel() }), wa = m => "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(m);
  const label = c => t().items[c.id][0], detail = c => t().items[c.id][1];
  const message = () => fill(t().msg, { ...base(), car: label(S.car), from: dateLabel(S.from), place: t().places[S.slot], total: num(S.car.price * S.ppl), name: $("#name").value.trim() ? fill(t().me, { name: $("#name").value.trim() }) : "" });

  /* ---- la buée : une vitre de hammam. On écrit dedans, on l'essuie, elle revient ---- */
  const stage = $("#stage"), cv = $("#fog"), cx = cv.getContext("2d"), photo = $("#room"), mist = document.createElement("canvas"), hole = document.createElement("canvas"), hx = hole.getContext("2d");
  let W = 0, H = 0, D = 1, lines = [], drips = [], strokes = [], written = 1, raf = 0;
  const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  function size() {
    W = stage.clientWidth; H = stage.clientHeight; D = Math.min(2.5, devicePixelRatio || 1); cv.width = hole.width = mist.width = Math.round(W * D); cv.height = hole.height = mist.height = Math.round(H * D);
    const m = mist.getContext("2d"), s = document.createElement("canvas"), sx = s.getContext("2d"); s.width = 48; s.height = Math.round(48 * H / W);
    const iw = photo.naturalWidth || 3, ih = photo.naturalHeight || 2, k = Math.max(s.width / iw, s.height / ih); sx.drawImage(photo, (s.width - iw * k) / 2, (s.height - ih * k) * .4, iw * k, ih * k);
    m.imageSmoothingEnabled = true; m.imageSmoothingQuality = "high"; m.drawImage(s, 0, 0, mist.width, mist.height);
    m.fillStyle = "rgba(222,224,206,.7)"; m.fillRect(0, 0, mist.width, mist.height);
    for (let i = 0; i < 900; i++) { const r = (.5 + rnd(i) * rnd(i + 5) * 2.6) * D, x = rnd(i + 99) * mist.width, y = rnd(i + 333) * mist.height; m.fillStyle = i % 3 ? "rgba(255,255,246,.34)" : "rgba(40,44,30,.13)"; m.beginPath(); m.arc(x, y, r, 0, 7); m.fill(); }
    layout(); draw();
  }
  function layout() { // le mot : le plus grand possible, sous l'en-tête
    const wide = W >= 900, own = A.demo === "proposal", raw = own ? A.short || A.name : t().word, txt = (wide && !own ? raw.replace("|", "") : raw).split("|"), x = wide ? 48 : 18, max = (wide ? W * .62 : W - 34), top = $("header").offsetTop + $("header").offsetHeight + (wide ? 10 : 14), room = $(".ui").offsetTop - top - (wide ? 20 : 34);
    let fs = 100; cx.font = '300 100px "Josefin"'; const w = Math.max(...txt.map(s => cx.measureText(s).width)); fs = Math.min(max / w * 100, room / (txt.length * .86 + .1), wide ? 330 : 190);
    lines = txt.map((s, i) => ({ s, x, y: top + fs * (.74 + i * .86), fs })); cx.font = `300 ${fs}px "Josefin"`; drips = [];
    lines.forEach((l, i) => { const lw = cx.measureText(l.s).width; l.w = lw; for (let j = 0; j < 3; j++) drips.push({ i, x: l.x + lw * (.1 + .3 * j + rnd(i * 7 + j) * .2), y: l.y - fs * .03, len: fs * (.3 + rnd(i * 5 + j + 2) * .75), w: Math.max(1.6, fs * .02), at: (.1 + .3 * j + .2) }); });
  }
  // q : 0 = rien d'écrit, 1 = tout écrit et les gouttes ont coulé
  function draw(q = written) {
    written = q; hx.setTransform(1, 0, 0, 1, 0, 0); hx.clearRect(0, 0, hole.width, hole.height); hx.setTransform(D, 0, 0, D, 0, 0); hx.fillStyle = hx.strokeStyle = "#000"; hx.lineCap = hx.lineJoin = "round";
    const n = lines.length, wq = Math.min(1, q / .72) * n; tip = null;
    lines.forEach((l, i) => { const k = Math.min(1, Math.max(0, wq - i)); if (!k) return; hx.save(); hx.beginPath(); hx.rect(l.x - l.fs * .1, l.y - l.fs * 1.1, l.w * k + l.fs * (k < 1 ? .04 : .3), l.fs * 1.6); hx.clip(); hx.font = `300 ${l.fs}px "Josefin"`; hx.lineWidth = l.fs * .024; hx.fillText(l.s, l.x, l.y); hx.strokeText(l.s, l.x, l.y); hx.restore(); if (k < 1) tip = { x: l.x + l.w * k, y: l.y - l.fs * (.34 + .26 * Math.sin(k * l.s.length * 4.2)) }; });
    drips.forEach(d => { const born = (d.i + d.at) / n * .72, k = Math.min(1, Math.max(0, (q - born) / .5)); if (k <= 0) return; const L = d.len * (1 - Math.pow(1 - k, 2)); hx.lineWidth = d.w; hx.beginPath(); hx.moveTo(d.x, d.y); hx.lineTo(d.x, d.y + L); hx.stroke(); hx.beginPath(); hx.arc(d.x, d.y + L, d.w * 1.35, 0, 7); hx.fill(); });
    const now = performance.now(); strokes = strokes.filter(s => now - s.t < 7000);
    strokes.forEach(s => { hx.globalAlpha = Math.min(1, (7000 - (now - s.t)) / 3500); hx.lineWidth = s.w; hx.beginPath(); s.p.forEach(([x, y], i) => i ? hx.lineTo(x, y) : hx.moveTo(x, y)); if (s.p.length === 1) hx.lineTo(s.p[0][0] + .1, s.p[0][1]); hx.stroke(); }); hx.globalAlpha = 1;
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalCompositeOperation = "copy"; cx.drawImage(mist, 0, 0); cx.globalCompositeOperation = "destination-out"; cx.drawImage(hole, 0, 0); cx.globalCompositeOperation = "source-over";
  }
  let tip = null;
  const loop = () => { draw(); raf = strokes.length ? requestAnimationFrame(loop) : 0; };
  let cur = null; const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button,a,input,select")) return; cur = { p: [pt(e)], w: W < 900 ? 58 : 92, t: performance.now() }; strokes.push(cur); if (!raf) loop(); });
  addEventListener("pointermove", e => { if (!cur) return; cur.p.push(pt(e)); cur.t = performance.now(); }); const up = () => { cur = null; }; addEventListener("pointerup", up); addEventListener("pointercancel", up);
  function wipe(p, w) { strokes = p.length ? [{ p, w: w || 58, t: performance.now() }] : []; }

  const star = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 4L63.5 17.5H82.5V36.5L96 50L82.5 63.5V82.5H63.5L50 96L36.5 82.5H17.5V63.5L4 50L17.5 36.5V17.5H36.5Z"/></svg>';
  function hours() { $("#hours").replaceChildren(...t().places.map((p, i) => { const b = el("button"); b.type = "button"; b.innerHTML = star; b.append(el("span", "", nb(p).replace(/\u00a0Uhr/, ""))); b.setAttribute("aria-label", p); b.setAttribute("aria-pressed", i === S.slot); b.addEventListener("click", () => { S.slot = i; $("#place").value = i; hours(); }); return b; })); }
  function care() {
    $("#fleet-h").textContent = fill(t().fleet, base()); $("#d-car").textContent = label(A.cars[0]); $("#d-price").textContent = num(A.cars[0].price) + " " + t().perDay;
    $("#list").replaceChildren(...A.cars.map(c => { const li = el("li"), b = el("button"), im = el("img"), tx = el("span", "tx"); b.type = "button"; im.src = "img/" + c.id + ".webp"; im.alt = ""; im.loading = "lazy"; tx.append(el("strong", "", label(c)), el("span", "", detail(c)), el("b", "", num(c.price * S.ppl) + " DH")); b.append(im, tx); b.setAttribute("aria-label", t().book + " " + label(c) + ", " + num(c.price * S.ppl) + " DH"); b.addEventListener("click", () => open(c)); li.append(b); return li; }));
  }
  function render() {
    const x = t(), o = base();
    document.documentElement.lang = S.lang; document.title = A.name + ", " + fill(x.foot, o);
    $$("[data-t]").forEach(n => { n.textContent = nb(fill(x[n.dataset.t], o)); }); $$("[data-name]").forEach(n => { n.textContent = A.name; });
    const demo = $("#demo"); demo.hidden = !A.demo; demo.textContent = A.demo === "proposal" ? x.demoProposal : x.demoSample; $$("#langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === S.lang));
    $("#place").replaceChildren(...x.places.map((p, i) => { const q = el("option", "", nb(p)); q.value = i; return q; })); $("#place").value = S.slot;
    $("#ppl").replaceChildren(...[1, 2, 3, 4, 5, 6].map(i => { const q = el("option", "", i + " " + (i > 1 ? x.many : x.one)); q.value = i; return q; })); $("#ppl").value = S.ppl;
    $("#from").min = today; $("#from").value = S.from; $("#name").placeholder = x.nameP; $("#x").setAttribute("aria-label", x.close);
    const r = $("#rating"); r.hidden = !A.rating; if (A.rating) r.textContent = "★ " + A.rating.score + " Google (" + A.rating.count + ")";
    $("#stops").replaceChildren(...x.steps.map(([a, b]) => { const li = el("li"); li.append(el("strong", "", a), el("p", "", b)); return li; }));
    $("#cond").replaceChildren(...x.cond.map(([a, b]) => { const d = el("div"); d.append(el("dt", "", a), el("dd", "", b)); return d; }));
    $("#hello").href = wa(fill(x.hello, o)); $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(A.maps || A.city);
    hours(); care(); sheet(); fitSteps(); if (W) { layout(); draw(1); }
  }
  function fitSteps() { const w = document.documentElement.clientWidth, wide = w >= 900; $$("#stops strong").forEach(b => { b.style.fontSize = "100px"; b.style.alignSelf = "flex-start"; const m = b.getBoundingClientRect().width; b.style.fontSize = Math.min(wide ? 250 : 104, (wide ? w * .62 : w - 42) / m * 100) + "px"; }); }
  function sheet() { const c = S.car; $("#s-img").src = "img/" + c.id + ".webp"; $("#s-car").textContent = label(c); $("#s-sum").textContent = num(c.price * S.ppl) + " " + fill(t().total, base()); $("#bubble").textContent = nb(message()); $("#send").href = wa(message()); }
  function open(c) { S.car = c; sheet(); $("#sheet").showModal(); }
  $("#langs").addEventListener("click", e => { const l = e.target.dataset.l; if (l) { S.lang = l; render(); } });
  $("#place").addEventListener("change", e => { S.slot = +e.target.value; hours(); }); $("#ppl").addEventListener("change", e => { S.ppl = +e.target.value; care(); }); $("#from").addEventListener("change", e => { if (e.target.value) S.from = e.target.value; });
  $("#book").addEventListener("submit", e => e.preventDefault()); $("#go").addEventListener("click", () => open(A.cars[0]));
  $("#name").addEventListener("input", sheet); $("#x").addEventListener("click", () => $("#sheet").close()); $("#sheet").addEventListener("click", e => { if (e.target.id === "sheet") e.target.close(); });
  render();
  Promise.all([document.fonts.load('300 100px "Josefin"'), photo.decode().catch(() => {})]).then(() => { size(); fitSteps(); if (!calm.matches) { const t0 = performance.now() + 300; const step = n => { const q = Math.min(1, Math.max(0, (n - t0) / 3400)); draw(q); if (q < 1) requestAnimationFrame(step); else show(); }; requestAnimationFrame(step); } });
  function show() { // un doigt invisible essuie la vitre une fois, pour montrer le geste
    const y0 = H * (W < 900 ? .5 : .4), t0 = performance.now(), s = { p: [], w: W < 900 ? 58 : 92, t: t0 }; strokes.push(s);
    const go = n => { const k = Math.min(1, (n - t0) / 1100); s.p.push([W * (W < 900 ? .16 + .68 * k : .56 + .34 * k), y0 + H * (.03 - .07 * k) + Math.sin(k * 6) * 7]); s.t = n; if (!raf) loop(); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go);
  }
  let lw = innerWidth; addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; size(); fitSteps(); } });
  window.STAGE = { draw, wipe, size, tip: () => tip, word: s => { A.short = s; A.demo = "proposal"; layout(); } };
})();
