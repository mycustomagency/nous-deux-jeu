// Nous Deux, le jeu : contenu. Les étapes 4 à 52 sont chiffrées et ne s'ouvrent qu'avec le code d'accès.
const GAME = {
 "niveaux": [
  {
   "id": 1,
   "nom": "Premiers pas",
   "sous": "On apprend à se retrouver",
   "couleur": "#ff8fa3",
   "etapes": [
    {
     "type": "Défi",
     "titre": "Le message inattendu",
     "texte": "Envoyez-vous chacun, dans la journée, un message qui commence par « je repense à… ». Un souvenir, un détail, une envie."
    },
    {
     "type": "Question",
     "titre": "Le déclic",
     "texte": "À quel moment précis as-tu su que je comptais vraiment pour toi ? Racontez-le chacun votre tour, sans vous interrompre."
    },
    {
     "type": "Rituel",
     "titre": "Dix minutes rien qu'à nous",
     "texte": "Ce soir, dix minutes sans téléphone, face à face, à parler de votre journée. Pas de télé, pas d'écran."
    },
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  },
  {
   "id": 2,
   "nom": "Complices",
   "sous": "On rit et on s'amuse ensemble",
   "couleur": "#e8455a",
   "etapes": [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  },
  {
   "id": 3,
   "nom": "Confidents",
   "sous": "On se confie et on s'ouvre",
   "couleur": "#3432ca",
   "etapes": [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  },
  {
   "id": 4,
   "nom": "Bâtisseurs",
   "sous": "On rêve et on construit l'avenir",
   "couleur": "#e5b567",
   "etapes": [
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null
   ]
  }
 ],
 "badges": [
  {
   "id": "start",
   "nom": "Premier pas",
   "icone": "👣",
   "desc": "Vous avez commencé votre route ensemble"
  },
  {
   "id": "lvl1",
   "nom": "Retrouvailles",
   "icone": "💛",
   "desc": "Niveau Premiers pas terminé"
  },
  {
   "id": "lvl2",
   "nom": "Complices",
   "icone": "😄",
   "desc": "Niveau Complices terminé"
  },
  {
   "id": "lvl3",
   "nom": "Confidents",
   "icone": "🤍",
   "desc": "Niveau Confidents terminé"
  },
  {
   "id": "lvl4",
   "nom": "Bâtisseurs",
   "icone": "🏗️",
   "desc": "Niveau Bâtisseurs terminé"
  },
  {
   "id": "half",
   "nom": "À mi-chemin",
   "icone": "⭐",
   "desc": "La moitié de la route parcourue"
  },
  {
   "id": "gift",
   "nom": "Généreux",
   "icone": "🎁",
   "desc": "Vous vous êtes offert un cadeau"
  },
  {
   "id": "complete",
   "nom": "Âmes sœurs",
   "icone": "💞",
   "desc": "Toute la route parcourue ensemble"
  }
 ],
 "cadeaux": [
  "Un bon pour un massage de dix minutes, sans rien attendre en retour",
  "Un bon pour choisir le prochain film, sans négociation",
  "Un bon pour un petit déjeuner au lit préparé avec amour",
  "Un bon pour une soirée où c'est l'autre qui décide de tout",
  "Un bon pour un câlin de cinq minutes, montre en main",
  "Un bon pour réaliser une petite envie, sans discuter",
  "Un bon pour une balade main dans la main, où tu veux",
  "Un bon pour un compliment écrit, rien que pour toi",
  "Un bon pour te laisser gagner la prochaine partie",
  "Un bon pour une surprise de mon choix, quand tu veux",
  "Un bon pour préparer ton plat préféré ce week-end",
  "Un bon pour une soirée sans écran, rien que nous deux"
 ]
};
const GAME_ENC = {"salt":"0k9Mcd/WGq8rHtnrpdWPsQ==","iv":"OJODAzxA1xZ/nLiX","iter":150000,"free":3,"data":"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"};
