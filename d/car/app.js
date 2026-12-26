(() => {
  const A = window.AGENCY;
  const T = {
    fr: {
      demoSample: "Site de démonstration par Arkane Lab. Agence fictive, prix d'exemple.",
      demoProposal: "Maquette par Arkane Lab, voitures et prix d'exemple. Ce n'est pas le site officiel de l'agence.",
      h1: "Votre voiture vous attend à {city}.", pick: "Prise en charge", from: "Départ", to: "Retour", see: "Voir les prix",
      places: ["Aéroport Al Massira", "Votre hôtel à Agadir", "Taghazout", "À l'agence"],
      fleet: "{n} voitures, le prix pour vos {d}", day: "jour", days: "jours", perDay: "DH / jour", total: "DH pour {d}",
      seats: "places", m: "Manuelle", a: "Automatique", e: "Essence", d: "Diesel", ac: "Clim", book: "Réserver", sign: "Signature de l'agence", prev: "Voiture précédente", next: "Voiture suivante",
      road: "Et après {city}, on roule jusqu'où\u00a0?", roadSub: "Distances depuis Agadir par la route, environ.", with: "Avec la {car}",
      condH: "Ce qui est clair avant de signer",
      cond: [["Livraison", "À l'aéroport, à l'hôtel ou à l'agence, à l'heure de votre arrivée."], ["Prix", "Le total affiché est le total à payer. Pas de supplément à la remise des clés."], ["Documents", "Permis de conduire et passeport ou carte nationale."], ["Annulation", "Gratuite jusqu'à 24 heures avant le départ."]],
      endH: "Une question ? On répond sur WhatsApp.", endB: "Écrire sur WhatsApp", maps: "Itinéraire Google Maps", foot: "Location de voitures à {city}",
      sheetH: "Votre demande", name: "Votre nom", nameP: "Prénom et nom", preview: "Le message que l'agence reçoit", send: "Envoyer sur WhatsApp", close: "Fermer",
      msg: "Bonjour {agency}, je voudrais réserver :\n\n{car}\nDu {from} au {to} ({d})\nPrise en charge : {place}\nTotal affiché : {total} DH{name}\n\nEst-elle disponible\u00a0?", me: "\nNom : {name}", hello: "Bonjour {agency}, j'ai une question sur une location."
    },
    en: {
      demoSample: "Demo site by Arkane Lab. Fictional agency, sample prices.",
      demoProposal: "Design proposal by Arkane Lab, sample cars and prices. This is not the agency's official site.",
      h1: "Your car is waiting in {city}.", pick: "Pick-up", from: "From", to: "Until", see: "See prices",
      places: ["Al Massira Airport", "Your hotel in Agadir", "Taghazout", "At our office"],
      fleet: "{n} cars, priced for your {d}", day: "day", days: "days", perDay: "DH / day", total: "DH for {d}",
      seats: "seats", m: "Manual", a: "Automatic", e: "Petrol", d: "Diesel", ac: "A/C", book: "Book", sign: "Agency signature", prev: "Previous car", next: "Next car",
      road: "And after {city}, how far will you go?", roadSub: "Approximate road distances from Agadir.", with: "In the {car}",
      condH: "Clear before you sign",
      cond: [["Delivery", "To the airport, your hotel or our office, at the time you land."], ["Price", "The total you see is the total you pay. Nothing added when you get the keys."], ["Documents", "Driving licence and passport or national ID."], ["Cancellation", "Free up to 24 hours before pick-up."]],
      endH: "A question? We answer on WhatsApp.", endB: "Message us on WhatsApp", maps: "Google Maps directions", foot: "Car rental in {city}",
      sheetH: "Your request", name: "Your name", nameP: "First and last name", preview: "The message the agency gets", send: "Send on WhatsApp", close: "Close",
      msg: "Hello {agency}, I would like to book:\n\n{car}\nFrom {from} to {to} ({d})\nPick-up: {place}\nTotal shown: {total} DH{name}\n\nIs it available?", me: "\nName: {name}", hello: "Hello {agency}, I have a question about a rental."
    },
    de: {
      demoSample: "Demoseite von Arkane Lab. Fiktive Vermietung, Beispielpreise.",
      demoProposal: "Entwurf von Arkane Lab, Beispielautos und -preise. Nicht die offizielle Website der Vermietung.",
      h1: "Ihr Auto wartet in {city}.", pick: "Abholung", from: "Von", to: "Bis", see: "Preise ansehen",
      places: ["Flughafen Al Massira", "Ihr Hotel in Agadir", "Taghazout", "In unserem Büro"],
      fleet: "{n} Autos, Preise für Ihre {d}", day: "Tag", days: "Tage", perDay: "DH / Tag", total: "DH für {d}",
      seats: "Sitze", m: "Schaltung", a: "Automatik", e: "Benzin", d: "Diesel", ac: "Klima", book: "Buchen", sign: "Unterschrift der Vermietung", prev: "Vorheriges Auto", next: "Nächstes Auto",
      road: "Und nach {city}, wie weit fahren Sie?", roadSub: "Ungefähre Straßenentfernung ab Agadir.", with: "Mit dem {car}",
      condH: "Klar, bevor Sie unterschreiben",
      cond: [["Lieferung", "Zum Flughafen, ins Hotel oder in unser Büro, passend zu Ihrer Ankunft."], ["Preis", "Der angezeigte Gesamtpreis ist der Endpreis. Bei der Übergabe kommt nichts dazu."], ["Dokumente", "Führerschein und Reisepass oder Personalausweis."], ["Stornierung", "Kostenlos bis 24 Stunden vor der Abholung."]],
      endH: "Noch Fragen? Wir antworten auf WhatsApp.", endB: "Auf WhatsApp schreiben", maps: "Route in Google Maps", foot: "Autovermietung in {city}",
      sheetH: "Ihre Anfrage", name: "Ihr Name", nameP: "Vor- und Nachname", preview: "Diese Nachricht erhält die Vermietung", send: "Per WhatsApp senden", close: "Schließen",
      msg: "Hallo {agency}, ich möchte buchen:\n\n{car}\nVom {from} bis {to} ({d})\nAbholung: {place}\nAngezeigter Preis: {total} DH{name}\n\nIst es verfügbar?", me: "\nName: {name}", hello: "Hallo {agency}, ich habe eine Frage zur Miete."
    }
  };
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const fill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
  const nb = s => s.replace(/ ([?!:;])/g, "\u00a0$1");
  const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const plus = (s, n) => { const d = new Date(s + "T12:00"); d.setDate(d.getDate() + n); return iso(d); };
  const today = iso(new Date()), pref = (navigator.language || "fr").slice(0, 2), calm = matchMedia("(prefers-reduced-motion: reduce)");
  const N = A.cars.length, S = { lang: T[pref] ? pref : "fr", place: 0, from: plus(today, 3), to: plus(today, 8), car: A.cars[A.start || 0] };
  const nDays = () => Math.max(1, Math.round((new Date(S.to + "T12:00") - new Date(S.from + "T12:00")) / 864e5));
  const t = () => T[S.lang];
  const dLabel = () => { const n = nDays(); return n + "\u00a0" + (n > 1 ? t().days : t().day); };
  const num = n => n.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0");
  const dateLabel = s => new Date(s + "T12:00").toLocaleDateString(S.lang, { day: "numeric", month: "long" }).replace(/^1 (?=[a-zéû]+$)/, "1er ");
  const base = () => ({ city: A.city, agency: A.name, n: N, d: dLabel() });
  const wa = text => "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(text);
  const spec = c => [c.seats + "\u00a0" + t().seats, t()[c.gear], t()[c.fuel]].join(", ");
  const message = () => fill(t().msg, { ...base(), car: S.car.model, from: dateLabel(S.from), to: dateLabel(S.to), place: t().places[S.place], total: num(S.car.price * nDays()), name: $("#name").value.trim() ? fill(t().me, { name: $("#name").value.trim() }) : "" });

  /* ---- la scène : tout dépend d'une seule position p (0 = 1re voiture, 1 = 2e...) ---- */
  const stage = $("#stage"), hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const mix = (a, b, k) => { a = hex(a); b = hex(b); return "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * k)) + ")"; };
  const cars = A.cars.map(c => { const d = el("div", "car"), i = el("img"); i.onload = () => fit(); i.src = "img/" + c.id + ".webp"; i.alt = c.model; if (c.w) d.style.width = `calc(min(var(--cw)) * ${c.w})`; d.append(i); $("#cars").append(d); return d; });
  const words = A.cars.map((c, i) => { const w = el("div", "word"); (A.demo === "proposal" && i === (A.start || 0) ? A.short || A.name : c.word).split(" ").forEach(x => w.append(el("span", "", x))); $("#words").append(w); return w; });
  // le mot se cale derrière la voiture : son bas à mi-hauteur du toit, son haut sous le titre
  function fit() {
    const W = stage.clientWidth, H = stage.clientHeight, wide = W >= 900, floor = $("#road").offsetHeight - (wide ? 60 : 34), top = wide ? 116 : $(".hi").offsetTop + $(".hi").offsetHeight + 14;
    words.forEach((w, i) => {
      const im = cars[i].firstChild, h = cars[i].offsetWidth * (im.naturalHeight / im.naturalWidth || .5), low = floor + h * (wide ? .66 : .78), n = w.children.length, max = (H - low - top) / n;
      w.style.bottom = low + "px";
      [...w.children].forEach(s => { s.style.fontStretch = s.textContent.length > 4 ? (wide && s.textContent.length < 8 ? "84%" : "64%") : wide ? "112%" : "90%"; s.style.fontSize = "100px"; s.style.fontSize = Math.min(max / .76, W * .94 / s.getBoundingClientRect().width * 100) + "px"; });
    });
  }
  let pos = A.start || 0, raf = 0;
  function draw(p) {
    pos = p; const i0 = ((Math.floor(p) % N) + N) % N, i1 = (i0 + 1) % N, k = p - Math.floor(p), a = A.cars[i0].sky, b = A.cars[i1].sky;
    const top = mix(a[0], b[0], k), ink = mix(a[2], b[2], k);
    $("#sky").style.background = `linear-gradient(${top}, ${mix(a[1], b[1], k)} 62%)`;
    stage.style.setProperty("--ink", ink);
    cars.forEach((c, i) => { let d = ((i - p) % N + N) % N; if (d > N / 2) d -= N; const on = Math.abs(d) < 1; c.style.visibility = words[i].style.visibility = on ? "visible" : "hidden";
      if (on) { c.style.transform = `translateX(calc(-50% + ${d * 118}vw)) rotate(${Math.sin(Math.min(1, Math.abs(d)) * Math.PI) * -1.1 * Math.sign(d)}deg)`; words[i].style.transform = `translateX(${d * -34}vw)`; words[i].style.opacity = Math.max(0, 1 - Math.abs(d) * 1.9); } });
    $("#road").style.setProperty("--rx", -((p * 900) % 170) + "px");
  }
  const near = p => A.cars[((Math.round(p) % N) + N) % N];
  function land() { S.car = near(pos); panel(); }
  function go(to) {
    cancelAnimationFrame(raf); S.car = near(to); panel(); if (calm.matches) return draw(to);
    const p0 = pos, t0 = performance.now(), D = 720;
    const step = n => { const x = Math.min(1, (n - t0) / D); draw(p0 + (to - p0) * (1 - Math.pow(1 - x, 4))); if (x < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  let drag = null;
  stage.addEventListener("pointerdown", e => { if (e.target.closest("button,a,label,form")) return; cancelAnimationFrame(raf); drag = { x: e.clientX, p: pos, t: e.timeStamp }; });
  addEventListener("pointermove", e => { if (drag) draw(drag.p - (e.clientX - drag.x) / stage.clientWidth); });
  const drop = e => { if (!drag) return; const v = (drag.x - e.clientX) / Math.max(1, e.timeStamp - drag.t), r = Math.round(drag.p); let to = Math.round(pos); if (to === r && Math.abs(v) > .25) to += Math.sign(v); drag = null; go(to); };
  addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
  $("#prev").addEventListener("click", () => go(Math.round(pos) - 1)); $("#next").addEventListener("click", () => go(Math.round(pos) + 1));

  function panel() {
    const c = S.car; $("#d-car").textContent = c.model; $("#d-spec").textContent = spec(c);
    $("#d-price b").textContent = num(c.price * nDays()); $("#d-price span").textContent = fill(t().total, base());
  }
  function prices() {
    $("#fleet-h").textContent = fill(t().fleet, base());
    $("#lot").replaceChildren(...A.cars.map(c => {
      const li = el("li"), b = el("button"), im = el("img"), p = el("p", "tot"); b.type = "button"; im.src = "img/" + c.id + ".webp"; im.alt = ""; im.loading = "lazy";
      p.append(el("b", "", num(c.price * nDays()) + " DH"), el("small", "", spec(c))); b.append(el("span", "nm2", c.word), im, p);
      b.setAttribute("aria-label", t().book + " " + c.model + ", " + num(c.price * nDays()) + " DH"); b.addEventListener("click", () => open(c)); li.append(b); return li;
    }));
    fitLot(); panel();
  }
  function fitLot() { const wide = innerWidth >= 900; $$("#lot button").forEach(b => { const n = b.firstChild; n.style.fontSize = "100px"; n.style.fontSize = Math.min(wide ? 230 : 150, (b.clientWidth - (wide ? 46 : 30)) / n.getBoundingClientRect().width * 100) + "px"; }); }

  /* ---- la route : une voiture descend avec le doigt ---- */
  let way = null;
  function road() {
    const box = $(".way"), svg = $("#path"), W = box.clientWidth, H = box.clientHeight, li = $$("#stops li"), amp = W < 900 ? W * .13 : Math.min(150, W * .1), rw = W < 900 ? 30 : 52;
    let d = `M${W / 2} -4`, y = 0; const pts = [[W / 2, -4]];
    li.forEach((l, i) => { const ly = l.offsetTop + l.offsetHeight / 2; pts.push([W / 2 + (i % 2 ? amp : -amp) * .9, ly]); }); pts.push([W / 2, H + 4]);
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (y0 + y1) / 2; d += ` C${x0} ${m} ${x1} ${m} ${x1} ${y1}`; }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `<path d="${d}" fill="none" stroke="#2a2b2f" stroke-width="${rw}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="20 18"/>`;
    way = { p: svg.firstChild, L: svg.firstChild.getTotalLength(), box, H }; drive();
  }
  function drive() {
    if (!way) return; const r = way.box.getBoundingClientRect(), y = Math.min(way.H - 60, Math.max(30, innerHeight * .55 - r.top));
    let a = 0, b = way.L; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; way.p.getPointAtLength(m).y < y ? a = m : b = m; }
    const q = way.p.getPointAtLength(a), m = $("#mini"), i = Math.min(A.trips.length - 1, Math.max(0, Math.floor((y - 70) / ((way.H - 180) / A.trips.length)))), id = A.trips[i].car;
    if (m.dataset.c !== id) { m.dataset.c = id; m.src = "img/" + id + ".webp"; }
    m.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-72%)`;
  }
  addEventListener("scroll", () => drive(), { passive: true });

  function render() {
    const x = t(), o = base();
    document.documentElement.lang = S.lang; document.title = A.name + ", " + fill(x.foot, o);
    $$("[data-t]").forEach(n => { n.textContent = nb(fill(x[n.dataset.t], o)); }); $$("[data-name]").forEach(n => { n.textContent = A.name; });
    const demo = $("#demo"); demo.hidden = !A.demo; demo.textContent = A.demo === "proposal" ? x.demoProposal : x.demoSample;
    $$("#langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === S.lang));
    const sel = $("#place"); sel.replaceChildren(...x.places.map((p, i) => { const q = el("option", "", p); q.value = i; return q; })); sel.value = S.place;
    $("#from").min = today; $("#from").value = S.from; $("#to").min = plus(S.from, 1); $("#to").value = S.to;
    $("#name").placeholder = x.nameP; $("#x").setAttribute("aria-label", x.close); $("#prev").setAttribute("aria-label", x.prev); $("#next").setAttribute("aria-label", x.next);
    const r = $("#rating"); r.hidden = !A.rating; if (A.rating) r.textContent = "★ " + A.rating.score + " Google (" + A.rating.count + ")";
    $("#stops").replaceChildren(...A.trips.map(k => { const c = A.cars.find(q => q.id === k.car), li = el("li"), b = el("b", "", k.km + " "), g = el("button", "", fill(x.with, { car: c.model })); b.append(el("small", "", "km")); g.type = "button"; g.addEventListener("click", () => open(c)); li.append(b, el("strong", "", k.place), g); return li; }));
    $("#cond").replaceChildren(...x.cond.map(([a, b]) => { const d = el("div"); d.append(el("dt", "", a), el("dd", "", b)); return d; }));
    $("#hello").href = wa(fill(x.hello, o)); $("#maps").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(A.maps || A.city);
    prices(); sheet(); road();
  }
  function sheet() {
    $("#s-img").src = "img/" + S.car.id + ".webp"; $("#s-img").alt = S.car.model; $("#s-car").textContent = S.car.model;
    $("#s-sum").textContent = num(S.car.price * nDays()) + " " + fill(t().total, base()); $("#bubble").textContent = message(); $("#send").href = wa(message());
  }
  function open(c) { S.car = c; sheet(); $("#sheet").showModal(); }

  $("#langs").addEventListener("click", e => { const l = e.target.dataset.l; if (l) { S.lang = l; render(); } });
  $("#place").addEventListener("change", e => { S.place = +e.target.value; });
  $("#from").addEventListener("change", e => { if (!e.target.value) return; S.from = e.target.value; if (S.to <= S.from) S.to = plus(S.from, 1); $("#to").min = plus(S.from, 1); $("#to").value = S.to; prices(); });
  $("#to").addEventListener("change", e => { if (!e.target.value) return; S.to = e.target.value > S.from ? e.target.value : plus(S.from, 1); e.target.value = S.to; prices(); });
  $("#book").addEventListener("submit", e => e.preventDefault());
  $("#go").addEventListener("click", () => open(near(pos)));
  $("#name").addEventListener("input", sheet);
  $("#x").addEventListener("click", () => $("#sheet").close());
  $("#sheet").addEventListener("click", e => { if (e.target.id === "sheet") e.target.close(); });
  render(); fit(); draw(pos);
  document.fonts.ready.then(() => { fit(); fitLot(); road(); });
  let lw = innerWidth; addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; fit(); fitLot(); road(); } });
  if (!calm.matches) { const p = pos; draw(p - .6); setTimeout(() => go(p), 150); }
  window.STAGE = { draw, go, land, road };
})();
