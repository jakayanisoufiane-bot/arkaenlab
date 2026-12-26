// Un fichier par agence : tout ce qui change d'un client à l'autre est ici.
window.AGENCY = {
  name: "Nationale 1",
  city: "Agadir",
  whatsapp: "",            // ex. "212600000000" ; vide = WhatsApp demande à qui envoyer
  maps: "",                // nom + adresse exacts de la fiche Google ; vide = la ville
  rating: null,            // ex. { score: "5,0", count: 161 } (vraie note Google uniquement)
  demo: "sample",          // "sample" = agence fictive, "proposal" = maquette pour une agence, "" = site livré
  start: 0,                // voiture affichée en premier
  // sky = haut du ciel, bas du ciel, mot géant
  cars: [
    { id: "tucson", model: "Hyundai Tucson", word: "Tucson", price: 650, seats: 5, gear: "a", fuel: "d", sky: ["#0f1a2b", "#e8743b", "#ffffff"] },
    { id: "logan",  model: "Dacia Logan",    word: "Logan",  price: 250, seats: 5, gear: "m", fuel: "e", sky: ["#ffb400", "#ffe08a", "#0b1b2e"] },
    { id: "fiat",   model: "Fiat 500",       word: "500",    price: 280, seats: 4, gear: "m", fuel: "e", sky: ["#d6201f", "#ff8a5c", "#ffffff"], w: .9 },
    { id: "duster", model: "Dacia Duster",   word: "Duster", price: 400, seats: 5, gear: "m", fuel: "d", sky: ["#c9ccc2", "#f0b98a", "#b23a12"], w: .94 },
    { id: "troc",   model: "VW T-Roc",       word: "T-Roc",  price: 550, seats: 5, gear: "a", fuel: "e", sky: ["#04393c", "#5fb8a6", "#fff3c4"] },
    { id: "jogger", model: "Dacia Jogger",   word: "Jogger", price: 450, seats: 7, gear: "m", fuel: "e", sky: ["#f0785a", "#ffd9b8", "#17303a"] }
  ],
  trips: [
    { place: "Taghazout", km: 19,  car: "fiat", road: "N1" },
    { place: "Taroudant", km: 80,  car: "logan" },
    { place: "Tiznit",    km: 95,  car: "jogger", road: "N1" },
    { place: "Essaouira", km: 175, car: "duster", road: "N1" },
    { place: "Marrakech", km: 260, car: "tucson" }
  ]
};
