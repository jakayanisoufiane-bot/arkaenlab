// Un fichier par client : tout ce qui change d'un organisateur à l'autre est ici.
window.AGENCY = {
  name: "Piste Rouge",
  city: "Agadir",
  whatsapp: "",            // ex. "212600000000" ; vide = WhatsApp demande à qui envoyer
  maps: "",                // nom + adresse exacts de la fiche Google ; vide = la ville
  rating: null,            // vraie note Google uniquement, ex. { score: "4,9", count: 78 }
  demo: "sample",          // "sample" = client fictif, "proposal" = maquette, "" = site livré
  start: 2,                // le créneau montré en premier
  // les départs, dans l'ordre des horaires du fichier texts.js ; img = l'engin détouré
  slots: [
    { h: 9,  id: "quad",   img: "v-blue", w: .92 },
    { h: 14, id: "half",   img: "v-side", w: .98 },
    { h: 18, id: "sunset", img: "v-race", w: 1 }
  ],
  // prix par personne
  cars: [
    { id: "quad", price: 250 }, { id: "sunset", price: 350 }, { id: "buggy", price: 600 },
    { id: "camel", price: 200 }, { id: "sand", price: 300 }, { id: "half", price: 500 }
  ]
};
