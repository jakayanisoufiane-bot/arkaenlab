window.TEXTS = {
  fr: {
    demoSample: "Site de démonstration par Arkane Lab. Loueur fictif, prix d'exemple.", demoProposal: "Maquette par Arkane Lab, motos et prix d'exemple. Ce n'est pas le site officiel du loueur.",
    h1: "{city} se visite à deux roues.", pick: "Prise en charge", from: "Départ", to: "Retour", places: ["Votre hôtel à Agadir", "Taghazout", "Aéroport Al Massira", "À l'agence"],
    fleet: "{n} deux-roues, le prix pour vos {d}", perDay: "DH / jour", total: "DH pour {d}", spec: "{cc} cm³, {seats} places, 2 casques",
    road: "Un plein, et on va où ?", roadSub: "Distances depuis Agadir par la route, environ.", with: "En {car}",
    condH: "Ce qui est clair avant de signer", cond: [["Livraison", "À l'hôtel, à l'aéroport ou à l'agence, à l'heure qui vous arrange."], ["Prix", "Le total affiché est le total à payer. Deux casques et antivol compris."], ["Permis", "Permis valable pour la cylindrée et passeport ou carte nationale."], ["Annulation", "Gratuite jusqu'à 24 heures avant le départ."]],
    endH: "Une question ? On répond sur WhatsApp.", foot: "Location de motos et scooters à {city}", preview: "Le message que l'agence reçoit",
    msg: "Bonjour {agency}, je voudrais réserver :\n\n{car}\nDu {from} au {to} ({d})\nPrise en charge : {place}\nTotal affiché : {total} DH{name}\n\nEst-ce disponible ?", hello: "Bonjour {agency}, j'ai une question sur une location."
  },
  en: {
    demoSample: "Demo site by Arkane Lab. Fictional rental shop, sample prices.", demoProposal: "Design proposal by Arkane Lab, sample bikes and prices. This is not the shop's official site.",
    h1: "See {city} on two wheels.", pick: "Pick-up", from: "From", to: "Until", places: ["Your hotel in Agadir", "Taghazout", "Al Massira Airport", "At our shop"],
    fleet: "{n} bikes and scooters, priced for your {d}", perDay: "DH / day", total: "DH for {d}", spec: "{cc} cc, {seats} seats, 2 helmets",
    road: "One full tank. Where to?", roadSub: "Approximate road distances from Agadir.", with: "On the {car}",
    condH: "Clear before you sign", cond: [["Delivery", "To your hotel, the airport or our shop, at the time that suits you."], ["Price", "The total you see is the total you pay. Two helmets and a lock included."], ["Licence", "A licence valid for the engine size, and passport or national ID."], ["Cancellation", "Free up to 24 hours before pick-up."]],
    endH: "A question? We answer on WhatsApp.", foot: "Motorbike and scooter rental in {city}", preview: "The message the shop gets",
    msg: "Hello {agency}, I would like to book:\n\n{car}\nFrom {from} to {to} ({d})\nPick-up: {place}\nTotal shown: {total} DH{name}\n\nIs it available?", hello: "Hello {agency}, I have a question about a rental."
  },
  de: {
    demoSample: "Demoseite von Arkane Lab. Fiktiver Verleih, Beispielpreise.", demoProposal: "Entwurf von Arkane Lab, Beispielmodelle und -preise. Nicht die offizielle Website des Verleihs.",
    h1: "{city} auf zwei Rädern.", pick: "Abholung", from: "Von", to: "Bis", places: ["Ihr Hotel in Agadir", "Taghazout", "Flughafen Al Massira", "In unserem Büro"],
    fleet: "{n} Zweiräder, Preise für Ihre {d}", perDay: "DH / Tag", total: "DH für {d}", spec: "{cc} cm³, {seats} Sitze, 2 Helme",
    road: "Vollgetankt. Wohin?", roadSub: "Ungefähre Straßenentfernung ab Agadir.", with: "Mit: {car}",
    condH: "Klar, bevor Sie unterschreiben", cond: [["Lieferung", "Ins Hotel, zum Flughafen oder in unser Büro, wann es Ihnen passt."], ["Preis", "Der angezeigte Gesamtpreis ist der Endpreis. Zwei Helme und ein Schloss inklusive."], ["Führerschein", "Gültig für den Hubraum, dazu Reisepass oder Personalausweis."], ["Stornierung", "Kostenlos bis 24 Stunden vor der Abholung."]],
    endH: "Noch Fragen? Wir antworten auf WhatsApp.", foot: "Motorrad- und Rollerverleih in {city}", preview: "Diese Nachricht erhält der Verleih",
    msg: "Hallo {agency}, ich möchte buchen:\n\n{car}\nVom {from} bis {to} ({d})\nAbholung: {place}\nAngezeigter Preis: {total} DH{name}\n\nIst das verfügbar?", hello: "Hallo {agency}, ich habe eine Frage zur Miete."
  }
};

const PLUS={
 "fr": {
  "h1": "Vous penchez jusqu'où ?",
  "uses": [
   "pour le café du matin",
   "pour la ville",
   "pour la côte",
   "pour les virages",
   "pour l'Atlas"
  ],
  "drag": "Angle, de 0 à 45 degrés",
  "dates": "Vos dates",
  "fleet": "Le prix, pour vos {d}",
  "road": "Un plein, et on va où ?",
  "day": "jour",
  "days": "jours",
  "name": "Votre nom",
  "nameP": "Prénom et nom",
  "close": "Fermer",
  "send": "Envoyer sur WhatsApp",
  "me": "\nNom : {name}",
  "endB": "Écrire sur WhatsApp",
  "maps": "Itinéraire Google Maps",
  "sheetH": "Votre demande",
  "book": "Réserver"
 },
 "en": {
  "h1": "How far do you lean?",
  "uses": [
   "for the morning coffee",
   "for the city",
   "for the coast",
   "for the bends",
   "for the Atlas"
  ],
  "drag": "Angle, 0 to 45 degrees",
  "dates": "Your dates",
  "fleet": "The price for your {d}",
  "day": "day",
  "days": "days",
  "name": "Your name",
  "nameP": "First and last name",
  "close": "Close",
  "send": "Send on WhatsApp",
  "me": "\nName: {name}",
  "endB": "Message us on WhatsApp",
  "maps": "Google Maps directions",
  "sheetH": "Your request",
  "book": "Book"
 },
 "de": {
  "h1": "Wie weit legen Sie sich rein?",
  "uses": [
   "für den Morgenkaffee",
   "für die Stadt",
   "für die Küste",
   "für die Kurven",
   "für den Atlas"
  ],
  "drag": "Winkel, 0 bis 45 Grad",
  "dates": "Ihre Daten",
  "fleet": "Der Preis für Ihre {d}",
  "day": "Tag",
  "days": "Tage",
  "name": "Ihr Name",
  "nameP": "Vor- und Nachname",
  "close": "Schließen",
  "send": "Per WhatsApp senden",
  "me": "\nName: {name}",
  "endB": "Auf WhatsApp schreiben",
  "maps": "Route in Google Maps",
  "sheetH": "Ihre Anfrage",
  "book": "Buchen"
 }
};
for(const l in PLUS)Object.assign(TEXTS[l],PLUS[l]);
