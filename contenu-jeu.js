// -*- Contenu enrichi du jeu premium "La Route des Amoureux" -*-
// 52 étapes (une par semaine, tient un an), 4 niveaux, avec suggestions d'inspiration.

const GAME = {
  niveaux: [
    {
      id: 1, nom: "Premiers pas", sous: "On apprend à se retrouver", couleur: "#ff8fa3",
      etapes: [
        {type:"Défi", titre:"Le message inattendu", texte:"Envoyez-vous chacun, dans la journée, un message qui commence par « je repense à… ». Un souvenir, un détail, une envie."},
        {type:"Question", titre:"Le déclic", texte:"À quel moment précis as-tu su que je comptais vraiment pour toi ? Racontez-le chacun votre tour, sans vous interrompre."},
        {type:"Rituel", titre:"Dix minutes rien qu'à nous", texte:"Ce soir, dix minutes sans téléphone, face à face, à parler de votre journée. Pas de télé, pas d'écran."},
        {type:"Jeu", titre:"Deviner l'autre", texte:"Chacun écrit sur un papier le plat préféré de l'autre, sa peur secrète et son rêve du moment. On compare."},
        {type:"Défi", titre:"Le compliment sincère", texte:"Dites-vous une chose que vous admirez chez l'autre et que vous n'avez jamais dite à voix haute. Regardez-vous en le disant."},
        {type:"Rituel", titre:"Le réveil complice", texte:"Demain matin, prenez trente secondes de plus au réveil, juste pour un câlin, avant de vous lever.", idees:["Un mot doux glissé à l'oreille","Un café préparé pour l'autre","Un compliment pour bien commencer la journée"]},
        {type:"Question", titre:"Ce qui m'a séduit", texte:"Qu'est-ce qui t'a plu chez moi au tout début, avant même qu'on se parle vraiment ?"},
        {type:"Défi", titre:"La photo souvenir", texte:"Prenez une photo de vous deux aujourd'hui, spontanée, et rangez-la dans un album « notre route ».", idees:["Un selfie en riant","Une photo de vos mains liées","Une image du lieu où vous êtes"]},
        {type:"Jeu", titre:"Trois vérités, un mensonge", texte:"Chacun énonce trois vérités et un mensonge sur soi. L'autre doit trouver le mensonge. Vous allez apprendre des choses."},
        {type:"Rituel", titre:"Le bonsoir attentionné", texte:"Ce soir, avant de dormir, dites-vous une chose que vous avez aimée dans votre journée ensemble."},
        {type:"Défi", titre:"La chanson de nous", texte:"Choisissez ensemble une chanson qui vous représente en ce moment. Écoutez-la, collés l'un à l'autre."},
        {type:"Question", titre:"Mon endroit préféré", texte:"Quel est ton endroit préféré au monde avec moi, et pourquoi celui-là ?"},
        {type:"Défi", titre:"Le petit geste", texte:"Faites à l'autre, aujourd'hui, un geste que vous ne faites jamais d'habitude.", idees:["Lui préparer son plat préféré","Ranger quelque chose qui l'agace","Lui écrire un petit mot surprise"]},
      ]
    },
    {
      id: 2, nom: "Complices", sous: "On rit et on s'amuse ensemble", couleur: "#e8455a",
      etapes: [
        {type:"Jeu", titre:"Le concours de mimes", texte:"Chacun mime à tour de rôle un moment marquant de votre histoire. L'autre doit deviner lequel."},
        {type:"Défi", titre:"La soirée à thème", texte:"Choisissez un pays au hasard et improvisez une soirée à son image : un plat, une musique, une ambiance.", idees:["Italie : pâtes maison et musique napolitaine","Japon : plateau à partager et déco zen","Mexique : tacos et playlist festive"]},
        {type:"Question", titre:"Nos fous rires", texte:"Quel est le fou rire dont tu te souviens le mieux, tous les deux ? Revivez-le en le racontant."},
        {type:"Rituel", titre:"La private joke du jour", texte:"Inventez ensemble une expression ou un geste secret qui n'appartient qu'à vous. Utilisez-le dès aujourd'hui."},
        {type:"Défi", titre:"Le défi photo", texte:"Recréez une vieille photo de vous deux, à l'identique, pose pour pose. Comparez avec l'originale."},
        {type:"Jeu", titre:"Tu préfères, version pimentée", texte:"Trois dilemmes chacun, inventés pour l'autre, sur mesure. On répond, on explique, on découvre."},
        {type:"Défi", titre:"Le blind test de nous", texte:"Faites-vous deviner des chansons qui comptent dans votre histoire, à fredonner sans les paroles."},
        {type:"Rituel", titre:"Le compliment surprise", texte:"Cette semaine, laissez un compliment écrit là où l'autre le trouvera par hasard.", idees:["Dans son sac ou sa poche","Sur le miroir de la salle de bain","Dans sa boîte à déjeuner"]},
        {type:"Jeu", titre:"La bataille de souvenirs", texte:"Chacun raconte un souvenir que l'autre a peut-être oublié. Celui qui surprend le plus l'autre gagne."},
        {type:"Défi", titre:"La recette à quatre mains", texte:"Cuisinez ensemble un plat que vous ne maîtrisez ni l'un ni l'autre. Riez de vos ratés.", idees:["Des sushis maison","Un soufflé","Des macarons"]},
        {type:"Question", titre:"Notre pire idée", texte:"Quelle est la pire idée qu'on ait eue ensemble, et qu'on ne regrette pas du tout ?"},
        {type:"Défi", titre:"La danse du salon", texte:"Mettez votre chanson préférée à fond et dansez dans le salon, même très mal. Surtout très mal."},
        {type:"Rituel", titre:"Le jeu du soir", texte:"Ressortez un jeu de société oublié et jouez une partie, juste tous les deux, ce soir."},
      ]
    },
    {
      id: 3, nom: "Confidents", sous: "On se confie et on s'ouvre", couleur: "#3432ca",
      etapes: [
        {type:"Question", titre:"Ce que je n'ose pas dire", texte:"Y a-t-il quelque chose que tu aimerais me dire depuis longtemps, sans avoir osé ? En douceur."},
        {type:"Rituel", titre:"La lettre à ouvrir", texte:"Écrivez-vous chacun une courte lettre sur ce que l'autre représente aujourd'hui. Échangez et lisez en silence."},
        {type:"Question", titre:"Mes zones fragiles", texte:"De quoi as-tu le plus besoin de ma part quand ça ne va pas ? Apprenez à vous rassurer l'un l'autre."},
        {type:"Défi", titre:"Le pardon léger", texte:"Y a-t-il un petit reproche que tu traînes ? Dis-le sans accuser, et tournez la page ensemble."},
        {type:"Question", titre:"Fiers de nous", texte:"De quoi es-tu le plus fier, dans notre histoire à deux ? Célébrez le chemin parcouru."},
        {type:"Rituel", titre:"Le merci du soir", texte:"Chaque soir cette semaine, dites-vous une chose que vous avez appréciée chez l'autre dans la journée."},
        {type:"Question", titre:"Ma plus grande peur", texte:"Quelle est la peur que tu portes et dont tu ne parles jamais ? Confiez-vous, sans jugement."},
        {type:"Défi", titre:"Le moment vulnérable", texte:"Partagez un souvenir difficile de votre passé que l'autre ne connaît pas encore. Écoutez avec tendresse."},
        {type:"Question", titre:"Ce qui me rassure", texte:"Qu'est-ce que je fais qui te rassure le plus, sans même que tu me l'aies dit ?"},
        {type:"Rituel", titre:"Le check-in du couple", texte:"Posez-vous cette question, en toute honnêteté : comment tu te sens dans notre couple en ce moment ?"},
        {type:"Question", titre:"Mon rêve secret", texte:"Y a-t-il un rêve que tu gardes pour toi, de peur qu'on le trouve fou ? Partage-le ce soir."},
        {type:"Défi", titre:"Le regard silencieux", texte:"Asseyez-vous face à face et regardez-vous dans les yeux pendant deux minutes, sans parler. Ressentez."},
        {type:"Question", titre:"Ce que tu m'as appris", texte:"Qu'est-ce que tu as compris sur toi, sur la vie ou sur l'amour, grâce à notre histoire ?"},
      ]
    },
    {
      id: 4, nom: "Bâtisseurs", sous: "On rêve et on construit l'avenir", couleur: "#e5b567",
      etapes: [
        {type:"Question", titre:"Notre journée parfaite", texte:"À quoi ressemble une journée parfaite pour nous deux, dans cinq ans ? Décrivez-la ensemble, dans le détail."},
        {type:"Défi", titre:"Le projet fou", texte:"Choisissez un projet un peu fou qui vous fait envie à tous les deux. Posez la toute première étape, aujourd'hui.", idees:["Un voyage lointain","Apprendre une activité à deux","Créer quelque chose ensemble"]},
        {type:"Rituel", titre:"Notre tradition", texte:"Inventez une tradition de couple que vous garderez toute la vie. Décidez quand et comment la faire vivre.", idees:["Un dîner spécial chaque mois","Un voyage annuel au même endroit","Une photo à la même date chaque année"]},
        {type:"Question", titre:"Notre cap", texte:"Quel est le prochain grand cap qu'on devrait viser, tous les deux ? Mettez-vous d'accord sur une direction."},
        {type:"Défi", titre:"La capsule temporelle", texte:"Réunissez quelques objets, une photo, un mot. Rangez-les ensemble, à rouvrir dans un an jour pour jour."},
        {type:"Rituel", titre:"Nos vœux", texte:"Écrivez chacun trois vœux pour votre couple pour l'année à venir. Lisez-les à voix haute et scellez-les."},
        {type:"Question", titre:"Notre maison idéale", texte:"Si tout était possible, où et comment aimerais-tu qu'on vive, tous les deux ?"},
        {type:"Défi", titre:"La bucket list à deux", texte:"Écrivez ensemble dix choses que vous voulez vivre avant vos dix ans de couple. Affichez-la quelque part.", idees:["Voir une aurore boréale","Apprendre à danser","Dormir à la belle étoile"]},
        {type:"Question", titre:"Ce qu'on construit", texte:"Qu'est-ce qu'on est en train de construire ensemble, dont tu es le plus heureux ?"},
        {type:"Rituel", titre:"Le bilan tendre", texte:"Regardez le chemin parcouru depuis le début du jeu. Qu'est-ce qui a changé entre vous ?"},
        {type:"Défi", titre:"Le grand rêve", texte:"Choisissez un rêve commun et fixez-vous une date pour commencer à le réaliser. Notez-la."},
        {type:"Question", titre:"Dans dix ans", texte:"Comment aimerais-tu qu'on se souvienne de cette année-là, plus tard, tous les deux ?"},
        {type:"Rituel", titre:"La promesse", texte:"Faites-vous une promesse simple pour la suite de votre route. Une seule, mais que vous tiendrez."},
      ]
    }
  ],
  badges: [
    {id:"start", nom:"Premier pas", icone:"👣", desc:"Vous avez commencé votre route ensemble"},
    {id:"lvl1", nom:"Retrouvailles", icone:"💛", desc:"Niveau Premiers pas terminé"},
    {id:"lvl2", nom:"Complices", icone:"😄", desc:"Niveau Complices terminé"},
    {id:"lvl3", nom:"Confidents", icone:"🤍", desc:"Niveau Confidents terminé"},
    {id:"lvl4", nom:"Bâtisseurs", icone:"🏗️", desc:"Niveau Bâtisseurs terminé"},
    {id:"half", nom:"À mi-chemin", icone:"⭐", desc:"La moitié de la route parcourue"},
    {id:"gift", nom:"Généreux", icone:"🎁", desc:"Vous vous êtes offert un cadeau"},
    {id:"complete", nom:"Âmes sœurs", icone:"💞", desc:"Toute la route parcourue ensemble"},
  ],
  cadeaux: [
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
    "Un bon pour une soirée sans écran, rien que nous deux",
  ]
};
let total=0; GAME.niveaux.forEach(n=>total+=n.etapes.length);
console.log("Niveaux:",GAME.niveaux.length,"| Étapes:",total,"| Badges:",GAME.badges.length,"| Cadeaux:",GAME.cadeaux.length);
if(typeof module!=='undefined') module.exports=GAME;
