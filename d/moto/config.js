// Un fichier par client : tout ce qui change d'un loueur à l'autre est ici.
window.AGENCY = {
  name: "Virage Sud",
  city: "Agadir",
  whatsapp: "",            // ex. "212600000000" ; vide = WhatsApp demande à qui envoyer
  maps: "",                // nom + adresse exacts de la fiche Google ; vide = la ville
  rating: null,            // vraie note Google uniquement, ex. { score: "5,0", count: 161 }
  demo: "sample",          // "sample" = client fictif, "proposal" = maquette, "" = site livré
  start: 3,                // la moto montrée en premier
  // du plus tranquille au plus penché. word = le mot géant derrière la moto, w = taille de la photo
  cars: [
    { id: "vespa", model: "Vespa GTS 125",  word: "VESPA",  price: 250,  cc: 125, seats: 2, w: .94 },
    { id: "pcx",   model: "Honda PCX 125",  word: "PCX",    price: 220,  cc: 125, seats: 2, w: .94 },
    { id: "cbx",   model: "Honda CB150X",   word: "CB150X", price: 350,  cc: 150, seats: 2, w: .92 },
    { id: "mt",    model: "Yamaha MT-09",   word: "MT-09",  price: 900,  cc: 890, seats: 2, w: .84 },
    { id: "f900",  model: "BMW F 900 GS",   word: "F900",   price: 1300, cc: 895, seats: 2, w: 1 }
  ],
  trips: [
    { place: "Taghazout", km: 19,  car: "vespa", road: "N1" },
    { place: "Taroudant", km: 80,  car: "cbx" },
    { place: "Tiznit",    km: 95,  car: "pcx", road: "N1" },
    { place: "Essaouira", km: 175, car: "mt", road: "N1" },
    { place: "Marrakech", km: 260, car: "f900" }
  ]
};
