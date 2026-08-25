/**
 * ============================================================
 * ARCTIC — CONFIGURATION CENTRALE
 * ============================================================
 * Toutes les informations modifiables du site sont ici.
 * Modifiez ce fichier pour mettre à jour le site sans toucher
 * au reste du code (HTML, CSS, logique du formulaire).
 * ============================================================
 */

const ARCTIC_CONFIG = {
  // ---------- Identité ----------
  brand: {
    name: "ARCTIC",
    tagline: "La fraîcheur, autrement.",
    legalName: "ARCTIC SAS", // à adapter selon votre statut juridique
  },

  // ---------- Coordonnées ----------
  contact: {
    phone: "+33 4 00 00 00 00",
    phoneDisplay: "04 00 00 00 00",
    email: "contact@arctic-climatisation.fr",
    address: {
      street: "12 rue des Frigorifères",
      postalCode: "69000",
      city: "Lyon",
      country: "France",
    },
    hours: [
      { days: "Lundi – Vendredi", hours: "9h00 – 18h30" },
      { days: "Samedi", hours: "9h00 – 12h30" },
      { days: "Dimanche", hours: "Fermé" },
    ],
  },

  // ---------- Réseaux sociaux (laisser vide "" pour masquer le lien) ----------
  social: {
    instagram: "",
    linkedin: "",
    facebook: "",
  },

  // ---------- Zone d'intervention ----------
  // Modifiez librement cette liste : elle est utilisée dans la FAQ
  // et la section contact.
  serviceArea: {
    mainCity: "Lyon",
    radius: "et un rayon de 50 km autour de l'agglomération",
    citiesExamples: ["Lyon", "Villeurbanne", "Vénissieux", "Caluire-et-Cuire", "Écully", "Bron"],
  },

  // ---------- Délais ----------
  delays: {
    installation: "6 semaines",
    installationNote:
      "Selon disponibilité, contraintes techniques et validation du projet.",
  },

  // ---------- Estimation indicative ----------
  // Les prix sont des FOURCHETTES BASSES indicatives (à partir de).
  // Modifiez librement ces valeurs — elles ne représentent jamais
  // un devis ferme, seulement un ordre de grandeur affiché à
  // l'utilisateur à la fin du configurateur.
  pricing: {
    currency: "€",
    disclaimer:
      "Cette estimation est indicative. Le prix final dépendra de l'étude technique, du matériel choisi et des contraintes d'installation.",
    // Grille par nombre de pièces + type de besoin
    // "mono"       = climatisation murale simple (1 unité intérieure)
    // "multisplit" = plusieurs unités intérieures / 1 unité extérieure
    // "reversible" = ajout du chauffage réversible (majoration)
    base: {
      1: 1490,
      2: 2690,
      3: 3890,
      4: 4990,
      "5+": 6200,
    },
    reversibleSurcharge: 0.12, // +12% indicatif si réversible
    unknownNeedLabel: "Étude nécessaire",
  },

  // ---------- Navigation ----------
  nav: [
    { label: "Accueil", href: "#hero" },
    { label: "Nos solutions", href: "#solutions" },
    { label: "Notre méthode", href: "#methode" },
    { label: "Devis", href: "#devis" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  // ---------- SEO / métadonnées ----------
  seo: {
    title: "ARCTIC | Climatisation & Confort — La fraîcheur, autrement.",
    description:
      "ARCTIC vous accompagne dans votre projet de climatisation : conseil, étude, installation et solutions de confort adaptées à votre intérieur. Demandez votre devis gratuitement.",
    url: "https://votre-domaine-ou-username.github.io/arctic-site/",
  },
};
