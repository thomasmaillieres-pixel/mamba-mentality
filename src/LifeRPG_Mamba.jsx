/* ============================================================================
   LifeRPG — MAMBA EDITION
   ───────────────────────────────────────────────────────────────────
   "Rest at the end, not in the middle." — Kobe Bryant
   ───────────────────────────────────────────────────────────────────
   • 6 tiers : Rookie → Starter → Veteran → All-Star → MVP → Hall of Fame
   • 5 divisions par tier (V → I), 5 épreuves par division — 150 par royaume
   • Chaque épreuve = session complète (4-6 sous-tâches denses)
   • Boss tests entre tiers (5 par royaume)
   • Citations authentiques de Kobe + leçons originales dans son esprit
   • 4 AM Club : bonus si épreuve validée avant 7h du matin
============================================================================ */

import { useState, useEffect, useRef } from "react";
import {
  Dumbbell, HeartPulse, Wallet, Brain, TrendingUp,
  Plus, Check, Lock, Compass, Map as MapIcon, Layers, User, Award,
  Flame, X, Target, NotebookPen, ChevronDown, ChevronUp, Quote,
  Sunrise, Trophy, Zap,
} from "lucide-react";

/* ─── Helpers ───────────────────────────────────────────────────────────── */

const L = (intro, points, kobe) => ({ intro, points, kobe });
const E = (title, tasks, lesson) => ({ title, tasks, lesson });

/* ─── Structure ─────────────────────────────────────────────────────────── */

const TIERS = [
  { id: "rookie",     name: "Rookie",       color: "#6a7a8c" },
  { id: "starter",    name: "Starter",      color: "#c08552" },
  { id: "veteran",    name: "Veteran",      color: "#b9c2d0" },
  { id: "allstar",    name: "All-Star",     color: "#d9b25a" },
  { id: "mvp",        name: "MVP",          color: "#552583" },
  { id: "hof",        name: "Hall of Fame", color: "#FDB927" },
];
const ROMAN = ["V", "IV", "III", "II", "I"];
const DIVS_PER_TIER = 5;
const EPS_PER_DIV = 5;
const TOTAL_EPS = TIERS.length * DIVS_PER_TIER * EPS_PER_DIV; // 150

function locate(n) {
  const tierIdx = Math.floor(n / (DIVS_PER_TIER * EPS_PER_DIV));
  const rest = n % (DIVS_PER_TIER * EPS_PER_DIV);
  const divIdx = Math.floor(rest / EPS_PER_DIV);
  const epIdx = rest % EPS_PER_DIV;
  return { tierIdx, divIdx, epIdx };
}
function rankFor(progress) {
  if (progress >= TOTAL_EPS) {
    return { tierIdx: 5, divIdx: 4, label: "Hall of Fame I", color: TIERS[5].color, finished: true };
  }
  const { tierIdx, divIdx } = locate(progress);
  return {
    tierIdx, divIdx,
    label: `${TIERS[tierIdx].name} ${ROMAN[divIdx]}`,
    color: TIERS[tierIdx].color,
    finished: false,
  };
}
function bossPendingFor(progress, defeated) {
  for (let t = 0; t < TIERS.length - 1; t++) {
    const endOfTier = (t + 1) * DIVS_PER_TIER * EPS_PER_DIV;
    if (progress >= endOfTier && (defeated || 0) <= t) return { tierIdx: t };
  }
  return null;
}

/* ─── Scaling Mamba ─────────────────────────────────────────────────────────
   Plus dense que la v9 mythique, mais reste atteignable par un athlète obsédé.
   Hall of Fame I = ce qu'un pro peut faire en 1 jour intense, pas en 1 session.
─────────────────────────────────────────────────────────────────────────── */

function mambaMult(divGlobal) {
  // divGlobal 0..29 — Rookie V (0) à Hall of Fame I (29)
  if (divGlobal < 5)  return 1.0 + divGlobal * 0.2;       // Rookie  : 1.0 → 1.8
  if (divGlobal < 10) return 2.2 + (divGlobal - 5) * 0.32; // Starter : 2.2 → 3.5
  if (divGlobal < 15) return 4.0 + (divGlobal - 10) * 0.5; // Veteran : 4.0 → 6.0
  if (divGlobal < 20) return 7.0 + (divGlobal - 15) * 0.75; // All-Star: 7 → 10
  if (divGlobal < 25) return 12 + (divGlobal - 20) * 1.0;  // MVP     : 12 → 16
  return 18 + (divGlobal - 25) * 1.75;                     // HoF     : 18 → 25
}

/* ─── Citations authentiques de Kobe Bryant ──────────────────────────────── */

const KOBE_QUOTES = [
  "Rest at the end, not in the middle.",
  "Be obsessed with the process, not the outcome.",
  "There's no easy way out. There's no shortcut home.",
  "Great things come from hard work and perseverance. No excuses.",
  "I have nothing in common with lazy people who blame others for their lack of success.",
  "The moment you give up is the moment you let someone else win.",
  "Heroes come and go, but legends are forever.",
  "If you're afraid to fail, then you're probably going to fail.",
  "Pain doesn't tell you when you ought to stop. Pain is the little voice in your head that tries to hold you back.",
  "Everything negative — pressure, challenges — is all an opportunity for me to rise.",
  "Once you know what it is in life that you want to do, then the world becomes that playground.",
  "Friends can come and go, but banners hang forever.",
  "I'll do whatever it takes to win.",
  "Use your success to give back. Lift others up.",
  "I have self-doubt. I have insecurity. I have fear of failure. You don't deny it, you embrace it.",
  "The mamba mentality is all about focusing on the process.",
  "What if you could be greater? What if you could be the greatest?",
  "Booing is what comes when they're trying to motivate themselves to be better.",
  "Mamba out.",
  "Dedication makes dreams come true.",
];
const KQ = (i) => KOBE_QUOTES[i % KOBE_QUOTES.length];

/* ============================================================================
   CONTENU — Royaume "The Body" — sessions denses
============================================================================ */

// Chaque template définit une composition complète (4-6 sous-tâches)
// Le scaling s'applique aux quantités numériques de chaque sous-tâche.

const BODY_LESSONS = [
  // Rookie tier — Build the foundation
  L("Tu commences par les bases. Pas glamour. Pas Instagram. Juste le travail.",
    ["Forme parfaite > volume bâclé",
     "Le corps mémorise les répétitions, pas les intentions",
     "Chaque session compte. Aucune ne compte."],
    KQ(2)),
  L("Mainstream gym, mainstream results. Tu n'es pas mainstream.",
    ["Sors de ta zone — toujours",
     "Ce qui te fatigue te construit",
     "Le confort est l'ennemi"],
    KQ(0)),
  L("Le tronc est ta fondation. Sans gainage, tout s'écroule.",
    ["Un dos solide = pas de blessure",
     "Le core travaille à chaque seconde de ta vie",
     "Ignore-le et tu paieras à 40 ans"],
    KQ(3)),
  L("Cardio. Encore. Toujours.",
    ["Le coeur est un muscle comme les autres",
     "L'endurance distingue les pros des amateurs",
     "Cours quand tu n'as pas envie. Surtout là."],
    KQ(4)),
  L("Récupérer n'est pas se reposer. C'est se reconstruire.",
    ["Sommeil 8h non-négociable",
     "Étirements quotidiens — 10 min minimum",
     "Hydratation : 3L/jour les jours d'entraînement"],
    KQ(1)),
  // Starter tier — Stack the routines
  L("La routine ne se discute pas. Elle s'exécute.",
    ["Même heure, mêmes exercices, même intensité",
     "Discipline = liberté",
     "Le talent t'amène ici. La routine te garde."],
    KQ(5)),
  L("Tu ne lèves pas pour soulever. Tu lèves pour grandir.",
    ["Augmente d'un kilo, d'une rep, d'une seconde — chaque session",
     "Note tout. La mémoire ment, le carnet pas",
     "Le plateau est une illusion. La constance est la vérité."],
    KQ(6)),
  L("Variation. Tu n'es pas un robot.",
    ["Changement d'angle = nouveau muscle activé",
     "Surprise = adaptation = progrès",
     "Mais varie l'angle, pas la rigueur"],
    KQ(7)),
  L("Endurance lourde. Travailler quand le corps dit non.",
    ["La fatigue est un mensonge que ton cerveau te raconte",
     "5 reps de plus après l'échec",
     "C'est là que ça compte"],
    KQ(8)),
  L("Le mental dépasse le physique. Toujours.",
    ["Visualise la session avant de la faire",
     "Visualise le résultat. Puis exécute",
     "Pas de visualisation = pas de session"],
    KQ(9)),
  // Veteran tier — Master the craft
  L("Tu es vétéran. Tu n'apprends plus, tu polis.",
    ["Maîtrise = exécution sans pensée",
     "10 000 reps, pas 1 rep × 10 000",
     "Chaque détail compte"],
    KQ(10)),
  L("Force pure. Lourd. Lent. Précis.",
    ["80-90% du max, séries courtes (3-5 reps)",
     "Repos long (3-5 min entre séries)",
     "Le PR vient à celui qui respecte la récup"],
    KQ(11)),
  L("Hypertrophie : la science avant la sueur.",
    ["8-12 reps, surcharge progressive",
     "Volume hebdomadaire = clé",
     "Mange la moitié de ce que tu lèves (en grammes de protéine)"],
    KQ(12)),
  L("Conditioning. Pas pour le show. Pour l'apocalypse.",
    ["HIIT 2× / semaine min",
     "VO2 max = mesure de ton avenir",
     "Le moteur que tu construis te suit à vie"],
    KQ(13)),
  L("Mobilité. Ce que tout le monde skip et regrette à 45 ans.",
    ["10 min de mobilité quotidienne — non négociable",
     "Hanches, épaules, chevilles = priorités",
     "Un athlète raide est un athlète bientôt blessé"],
    KQ(14)),
  // All-Star tier — Performance metrics
  L("Tu mesures ou tu devines. Choisis.",
    ["Poids, mesures, photos — chaque semaine",
     "Performance trackée = performance améliorée",
     "Sans data tu ne sais pas ce qui marche"],
    KQ(15)),
  L("Force absolue : qui es-tu sous la barre ?",
    ["1RM testé prudemment, avec échauffement complet",
     "Connais tes chiffres, respecte tes chiffres",
     "Pas de mensonge sous la barre"],
    KQ(16)),
  L("Endurance avancée. Les distances qui changent un homme.",
    ["Sorties longues hebdomadaires",
     "Zone 2 + sprints courts = combinaison royale",
     "Le 21 km est une école de vie"],
    KQ(17)),
  L("Composition corporelle. Le miroir ne ment pas.",
    ["Suivi rigoureux protéines / glucides / lipides",
     "Photos hebdo dans la même lumière",
     "Le gras se cache, le muscle se révèle"],
    KQ(18)),
  L("Récupération avancée. Les pros récupèrent comme ils s'entraînent.",
    ["Massage / mobilité dédiée 30 min / semaine",
     "Sauna, froid, sommeil — armes secrètes",
     "Cycle de deload toutes les 4-6 semaines"],
    KQ(19)),
  // MVP tier — Elite athlete level
  L("Tu n'es plus un amateur. Comporte-toi comme un pro.",
    ["Tout est planifié : meals, sleep, training",
     "Aucune session non programmée",
     "Le chaos est pour ceux qui n'ont pas d'objectif"],
    KQ(0)),
  L("Power. La puissance, pas juste la force.",
    ["Mouvements explosifs : squat jump, clean, push press",
     "Vitesse × force = puissance",
     "C'est ce qui te rendra athlétique à 50 ans"],
    KQ(2)),
  L("Hybride. Force ET endurance. Refuse le choix.",
    ["CrossFit-style mais avec ta tête",
     "Capable de courir 10 km ET squat 1.5× ton poids",
     "L'athlète complet est le futur"],
    KQ(4)),
  L("Compétition. Tu n'es bon que face à un mur.",
    ["Inscris-toi à 1 compétition (course, hyrox, push-up challenge)",
     "L'objectif extérieur force la rigueur intérieure",
     "Sans deadline, tu erres"],
    KQ(6)),
  L("Coach toi-même. Ou trouve quelqu'un qui le fait mieux que toi.",
    ["Filme tes séances. Regarde-les. Corrige.",
     "Demande un avis extérieur — 1 fois / mois",
     "Tu ne vois pas tes propres patterns"],
    KQ(8)),
  // Hall of Fame tier — Legacy
  L("Tu vises l'élite. L'élite des élites.",
    ["Tu es dans le top 1% des gens qui s'entraînent",
     "Pour rester là : entraînement quotidien sans rechute",
     "La constance est ton seul rival"],
    KQ(11)),
  L("Maîtrise rare. Mouvements que personne dans ta salle ne fait.",
    ["Pistol squat, planche, muscle-up, handstand walk",
     "Ces mouvements prennent années — c'est ça l'intérêt",
     "L'avancée vient après la frustration"],
    KQ(13)),
  L("Performance constante. Pas un pic. Une ligne.",
    ["PRs réguliers, jamais de régression majeure",
     "Routine pérenne — tu la suis depuis 1 an+",
     "Tu te connais mieux que ton médecin"],
    KQ(15)),
  L("Distance ultime. Marathon, semi, trail long.",
    ["Préparation 6 mois, exécution 1 jour",
     "Le mental autant que le physique",
     "La distance est une école d'humilité"],
    KQ(17)),
  L("Transmettre. La maîtrise se prouve par l'enseignement.",
    ["Forme quelqu'un — débutant ou intermédiaire",
     "Sa progression révèle tes lacunes",
     "Tu n'as pas maîtrisé tant que tu ne peux pas enseigner"],
    KQ(13)),
];

// Templates "session" — chaque session combine plusieurs exercices
const BODY_SESSIONS = [
  // Une session par épreuve dans une division — donc 5 sessions différentes
  { name: "Push Day",
    tasks: [
      { tpl: (v) => `${v} pompes (en 3-4 séries)`, base: 30 },
      { tpl: (v) => `${v} dips ou pompes diamant`, base: 15 },
      { tpl: (v) => `${v} pompes inclinées (haut pecs)`, base: 20 },
      { tpl: (v) => `Gainage statique : ${v} min cumulées`, base: 2 },
    ],
  },
  { name: "Pull & Core",
    tasks: [
      { tpl: (v) => `${v} tractions (assistées si besoin)`, base: 8 },
      { tpl: (v) => `${v} rowing inversé ou ${v} curl bras`, base: 15 },
      { tpl: (v) => `${v} relevés de jambes ou crunchs lourds`, base: 30 },
      { tpl: (v) => `${v} sec en hollow body`, base: 30 },
    ],
  },
  { name: "Leg Day",
    tasks: [
      { tpl: (v) => `${v} squats (poids du corps ou lestés)`, base: 40 },
      { tpl: (v) => `${v} fentes par jambe`, base: 15 },
      { tpl: (v) => `${v} jump squats explosifs`, base: 20 },
      { tpl: (v) => `${v} mollets surélevés`, base: 25 },
    ],
  },
  { name: "Cardio Burn",
    tasks: [
      { tpl: (v) => `Courir ${v} km à allure modérée`, base: 2 },
      { tpl: (v) => `${v} burpees`, base: 20 },
      { tpl: (v) => `${v} min de corde à sauter ou shadow boxing`, base: 5 },
      { tpl: (v) => `${v} mountain climbers`, base: 50 },
    ],
  },
  { name: "Full Body Test",
    tasks: [
      { tpl: (v) => `${v} pompes`, base: 25 },
      { tpl: (v) => `${v} squats`, base: 35 },
      { tpl: (v) => `${v} burpees`, base: 15 },
      { tpl: (v) => `${v} sec de gainage`, base: 60 },
      { tpl: (v) => `Courir ${v} km à fond`, base: 1 },
    ],
  },
];

/* ============================================================================
   PERFORMANCES — All-Star (76+) à Hall of Fame I (150)
   Architecture : à partir d'All-Star, chaque épreuve devient une PERFORMANCE
   réelle (course, calisthenics, hybride). 5 jalons de préparation + 1 défi
   final. Tu coches les jalons au fil des semaines, tu coches le défi quand
   tu l'as accompli.
============================================================================ */

const perfEp = (title, finalChallenge, prep, lesson) => ({
  title, tasks: [...prep, "✦ " + finalChallenge],
  lesson, performance: true,
});

// Leçons partagées par phase de tier (pour pas redonder le code)
const PERF_LESSONS = {
  // All-Star — l'entrée chez les vrais
  allstarV: L("Tu n'es plus là pour apprendre. Tu es là pour prouver.",
    ["L'objectif est clair — pas négociable", "Préparer = répéter le geste qui compte", "Chaque jalon te rapproche du jour J"],
    "Once you know what it is in life that you want to do, the world becomes that playground."),
  allstarIV: L("Le corps suit la tête. La tête suit la routine.",
    ["Pas de skip, même fatigué", "La préparation > la performance", "Confiance = travail accumulé"],
    "Be obsessed with the process."),
  allstarIII: L("L'équilibre force-endurance. Là où la plupart abandonnent.",
    ["Force pure sans cardio = mort lente", "Cardio pur sans force = blessure", "Hybride = futur"],
    "Pain is the little voice in your head that tries to hold you back."),
  allstarII: L("Test du caractère. Quand le corps dit non, l'esprit dit go.",
    ["La douleur est information, pas commande", "L'effort se construit sur des mois", "Le défi est le maître"],
    "Everything negative is an opportunity to rise."),
  allstarI: L("All-Star. Tu es dans le top 5%. Continue.",
    ["Bilan honnête de ce que tu peux", "Comparer pour progresser", "Identifier le maillon faible"],
    "Heroes come and go, but legends are forever."),
  // MVP — l'élite
  mvpV: L("MVP. C'est plus que des chiffres. C'est qui tu es maintenant.",
    ["Les autres ne comprendront pas", "Tu deviens étranger à ton ancien toi", "C'est le prix de la transformation"],
    "There's no easy way out. There's no shortcut home."),
  mvpIV: L("Performance constante > pic ponctuel.",
    ["La régularité distingue l'élite des bons", "Pas de session ratée sans rattrapage", "Le calendrier ne ment pas"],
    "Rest at the end, not in the middle."),
  mvpIII: L("Tests croisés. Force au matin, endurance au soir. Tu peux les deux.",
    ["Hybridation totale assumée", "Chaque qualité protège l'autre", "Versatilité = arme"],
    "I'll do whatever it takes to win."),
  mvpII: L("Records personnels. Tu te bats contre toi-même, pas contre les autres.",
    ["Ton seul vrai rival", "Mesurable, comparable, dépassable", "PR > médaille"],
    "The moment you give up is the moment you let someone else win."),
  mvpI: L("MVP I. Top 1% mondial. Tu es entré dans la légende personnelle.",
    ["Beaucoup d'amateurs accomplis n'y arrivent jamais", "Tu peux maintenant choisir ta voie ultime", "Hall of Fame approche"],
    "What if you could be greater? What if you could be the greatest?"),
  // Hall of Fame — la légende
  hofV: L("Hall of Fame. À partir d'ici, ce que tu fais raconte une histoire.",
    ["Les performances de cette ère définissent ton héritage", "Mesure, filme, transmets",
     "Chaque épreuve est un chapitre"],
    "Mamba mentality is all about focusing on the process."),
  hofIV: L("Synthèses. Tu fais en 1 semaine ce que d'autres font en 1 an.",
    ["Compresse les performances", "Récupération devient ton arme secrète", "Le corps doit suivre — sinon recule"],
    "Dedication makes dreams come true."),
  hofIII: L("Distance et record absolus. Le corps comme outil de découverte.",
    ["Tu vois ce que tu pensais impossible", "Le mental dicte 80% au-delà de ce stade", "La douleur devient compagnon"],
    "Pain doesn't tell you when you ought to stop."),
  hofII: L("Maîtrise totale. Tu sais ce que ton corps peut, ne peut pas, et pourquoi.",
    ["Aucune surprise sur tes limites", "Tu programmes tes propres défis", "Tu es ton propre coach"],
    "Once you know what it is in life that you want to do, the world becomes that playground."),
  hofI: L("Hall of Fame I. L'apex. C'est ton héritage athlétique.",
    ["Ce que tu accomplis maintenant te survivra", "Transmets — c'est la dernière épreuve", "Tu es devenu une référence pour quelqu'un"],
    "Heroes come and go, but legends are forever. Mamba out."),
};

// 75 PERFORMANCES — hybride athlétique (force + endurance + calisthenics)
const BODY_PERF = [
  // ─── ALL-STAR V — Tu franchis les premières barrières (76-80) ───
  perfEp("First Muscle-Up", "Réussir 1 muscle-up strict (sans kipping)",
    ["10 sessions de 8 false-grip pull-ups",
     "10 sessions de tractions explosives (poitrine à la barre)",
     "5 sessions transitions avec élastique",
     "3 sessions de straight bar dips (5×8)",
     "1 séance technique enregistrée et analysée"],
    PERF_LESSONS.allstarV),
  perfEp("The First 10K", "Courir 10 km sans s'arrêter, allure libre",
    ["8 sorties de 5 km sans arrêt",
     "4 sorties de 7 km sans arrêt",
     "2 sorties de 9 km",
     "1 sortie longue (8 km) suivie d'un repos complet",
     "Plan de fuel et hydratation testé"],
    PERF_LESSONS.allstarV),
  perfEp("20 Pull-Ups", "20 tractions strictes en un set (pause assise tolérée si <5s)",
    ["10 sessions de pyramide 1-2-3-4-5",
     "5 sessions de tractions négatives (5×5s descente)",
     "5 sessions de dead hangs (3×30s)",
     "1 test intermédiaire : 15 tractions",
     "1 deload week complète avant la tentative"],
    PERF_LESSONS.allstarV),
  perfEp("The Pistol", "5 pistol squats stricts par jambe",
    ["10 sessions de squats bulgares lestés",
     "8 sessions de pistols assistés (chaise)",
     "5 sessions de mobilité hanches/chevilles 15 min",
     "3 sessions de pistols négatifs (descente contrôlée)",
     "1 test intermédiaire : 2 pistols par jambe"],
    PERF_LESSONS.allstarV),
  perfEp("Handstand 30s", "Tenir le handstand contre mur 30 secondes",
    ["15 sessions de wall walks (3×5)",
     "10 sessions de handstand contre mur (10×10s)",
     "5 sessions de gainage hollow body (3×30s)",
     "5 sessions épaules — wall push-ups & pike (3×10)",
     "1 test intermédiaire : tenue 15s"],
    PERF_LESSONS.allstarV),

  // ─── ALL-STAR IV — Consolidation (81-85) ───
  perfEp("10K Sub-50", "Courir 10 km en moins de 50 min",
    ["6 sorties endurance 8-10 km",
     "4 sessions de fractionné (8×400m vif)",
     "2 sorties seuil 5×1000m",
     "1 test 10K à 90%",
     "1 deload week"],
    PERF_LESSONS.allstarIV),
  perfEp("Handstand 60s", "Handstand contre mur tenu 60 secondes",
    ["10 sessions de wall handstand (5×30s)",
     "5 sessions de pike push-ups (5×10)",
     "5 sessions de gainage avancé (planche latérale 3×45s)",
     "3 sessions de scapular shrugs au mur",
     "1 test intermédiaire : tenue 45s"],
    PERF_LESSONS.allstarIV),
  perfEp("Front Lever Tuck", "Front lever jambes pliées tenu 5 secondes",
    ["12 sessions de scapular pull-ups (3×10)",
     "8 sessions de tucks à la barre (3×10s)",
     "5 sessions de hollow body avancé",
     "3 sessions de tractions explosives ventre à la barre",
     "1 test : tenue 3s"],
    PERF_LESSONS.allstarIV),
  perfEp("200 Burpees", "200 burpees dans une session, chrono libre",
    ["8 sessions de 50 burpees AMRAP",
     "5 sessions de 100 burpees fractionnés",
     "3 sessions endurance burpees (Tabata 8 sets)",
     "1 test intermédiaire : 150 burpees",
     "Plan d'hydratation et de respiration"],
    PERF_LESSONS.allstarIV),
  perfEp("1.5× BW Squat", "1RM squat à 1.5× ton poids du corps (barre lestée)",
    ["12 sessions de squat 5×5",
     "6 sessions de squat lourd 3×3",
     "4 sessions de squat 1×3 à 90%",
     "Test 1RM intermédiaire à 1.3× BW",
     "1 deload week complète avant tentative"],
    PERF_LESSONS.allstarIV),

  // ─── ALL-STAR III — Force et endurance s'équilibrent (86-90) ───
  perfEp("3 Muscle-Ups", "3 muscle-ups stricts consécutifs",
    ["10 sessions de transitions sans assistance",
     "5 sessions de muscle-up x1 + repos",
     "3 sessions de force pull-up + dip combo",
     "1 test intermédiaire : 2 muscle-ups",
     "1 session vidéo + analyse technique"],
    PERF_LESSONS.allstarIII),
  perfEp("The 15K", "Courir 15 km sans s'arrêter",
    ["8 sorties de 10-12 km",
     "4 sorties de 14 km",
     "2 sorties très lentes de 13 km (zone 2 pure)",
     "1 sortie test 13 km",
     "Plan nutrition pré-course"],
    PERF_LESSONS.allstarIII),
  perfEp("10 Pistols / Leg", "10 pistol squats par jambe en un set",
    ["10 sessions de 5 pistols × 3 séries",
     "8 sessions de squats unilatéraux lestés",
     "5 sessions mobilité spécifique",
     "1 test intermédiaire : 7 par jambe",
     "Filmer et analyser la technique"],
    PERF_LESSONS.allstarIII),
  perfEp("Plank 3min", "Planche statique stricte 3 minutes",
    ["12 sessions de plank progressif (2×1min30)",
     "5 sessions de planches latérales (3×1min)",
     "5 sessions de hollow body & superman",
     "1 test intermédiaire : 2 min 30",
     "Routine post-séance mobilité dos"],
    PERF_LESSONS.allstarIII),
  perfEp("30 Pull-Ups", "30 tractions strictes en un set",
    ["10 sessions pyramide 1-5-1",
     "5 sessions de Greasing the Groove (5 reps × 10 fois / jour)",
     "3 sessions tractions lestées 5x5",
     "1 test intermédiaire : 25 reps",
     "1 deload week"],
    PERF_LESSONS.allstarIII),

  // ─── ALL-STAR II — Hybridation (91-95) ───
  perfEp("5K Sub-25", "Courir 5 km en moins de 25 minutes",
    ["8 sessions de fractionné court (10×400m)",
     "4 sessions de seuil 3×1500m",
     "3 sorties tempo 4 km",
     "1 test 5K à 95%",
     "1 deload week"],
    PERF_LESSONS.allstarII),
  perfEp("First HSPU", "1 handstand push-up strict contre mur",
    ["12 sessions pike push-ups lestés (5×10)",
     "8 sessions HSPU négatifs (descente contrôlée 3×5)",
     "5 sessions wall handstand longue durée",
     "3 sessions force épaules (overhead press)",
     "1 test intermédiaire : HSPU avec déficit 5 cm"],
    PERF_LESSONS.allstarII),
  perfEp("100 Push-Ups", "100 pompes strictes en un set, sans pause",
    ["10 sessions de 80 pompes fractionnées",
     "5 sessions de 60 pompes en 1 set",
     "5 sessions de dips lestés (3×10)",
     "1 test : 90 pompes",
     "Routine d'échauffement épaules + poignets"],
    PERF_LESSONS.allstarII),
  perfEp("500 Squats", "500 squats poids du corps en une session",
    ["6 sessions de 300 squats fractionnés",
     "4 sessions de 400 squats par séries de 50",
     "2 sessions de 200 squats au tempo lent",
     "1 test intermédiaire : 400 reps",
     "Plan hydratation + récupération"],
    PERF_LESSONS.allstarII),
  perfEp("Front Lever 3s", "Front lever jambes tendues tenu 3 secondes",
    ["12 sessions tucks → straddle progression",
     "8 sessions tractions explosives + retention 3s",
     "5 sessions hollow body & dragon flag",
     "3 sessions back lever (préparation)",
     "1 test : straddle front lever 5s"],
    PERF_LESSONS.allstarII),

  // ─── ALL-STAR I — Athlète accompli (96-100) ───
  perfEp("Light Hyrox", "1 km course + 100 pompes + 1 km + 100 squats + 1 km — chrono libre",
    ["5 sessions enchaînant 2 stations sur 3",
     "3 sessions complètes à 80% intensité",
     "2 tests partiels (course + push-ups uniquement)",
     "1 test complet à 90%",
     "1 deload week avant le vrai"],
    PERF_LESSONS.allstarI),
  perfEp("10K Sub-45", "Courir 10 km sous 45 min",
    ["6 sorties seuil 6×1000m",
     "4 sessions de fractionné long (5×2000m)",
     "3 sorties tempo 8 km",
     "1 test 10K à 90%",
     "1 deload week"],
    PERF_LESSONS.allstarI),
  perfEp("5 Muscle-Ups", "5 muscle-ups stricts consécutifs",
    ["10 sessions muscle-up x3 + repos long",
     "5 sessions force pull-up lestée",
     "3 sessions endurance dip (3×15)",
     "1 test intermédiaire : 4 muscle-ups",
     "Filmer la technique complète"],
    PERF_LESSONS.allstarI),
  perfEp("Duathlon Prep", "20 km vélo + 5 km course en succession (chrono libre)",
    ["6 sessions de vélo seul 30+ km",
     "5 sessions de bricks (vélo court + course courte)",
     "3 sessions de transition rapide",
     "1 test à 80%",
     "1 deload week"],
    PERF_LESSONS.allstarI),
  perfEp("The All-Star Test", "Refaire tes 3 meilleures perfs All-Star dans la même semaine",
    ["Programmation hebdomadaire écrite et validée",
     "1 semaine de tapering 50% volume",
     "Test 1 (calisthenics) au jour 1",
     "Test 2 (course) au jour 3",
     "Test 3 (volume) au jour 5"],
    PERF_LESSONS.allstarI),

  // ─── MVP V — Performances qualifiantes (101-105) ───
  perfEp("The Half", "Courir un semi-marathon (21.097 km)",
    ["8 sorties longues 14-18 km",
     "5 sorties seuil 4×3000m",
     "3 sorties très longues 20 km (zone 2)",
     "1 deload week 50% volume",
     "Plan course : allure cible + ravitaillement"],
    PERF_LESSONS.mvpV),
  perfEp("50 Pull-Ups", "50 tractions strictes en plusieurs sets (max 5 sets, 2 min repos)",
    ["10 sessions pyramide 5-10-5",
     "5 sessions tractions lestées 5x5",
     "5 sessions GTG (10 reps × 8 fois / jour)",
     "1 test intermédiaire : 40 reps",
     "1 deload week"],
    PERF_LESSONS.mvpV),
  perfEp("2× BW Squat", "1RM squat à 2× ton poids du corps",
    ["16 semaines de programmation linéaire/ondulée",
     "Tests intermédiaires mensuels",
     "6 sessions de squat à 90-95%",
     "Travail accessoire (bonne hanche, bonne cheville)",
     "1 deload week complète"],
    PERF_LESSONS.mvpV),
  perfEp("10 Muscle-Ups", "10 muscle-ups stricts consécutifs",
    ["12 sessions de 5+ muscle-ups par session",
     "5 sessions de muscle-ups lestés",
     "3 sessions d'EMOM muscle-ups (1/min × 10 min)",
     "1 test : 8 muscle-ups consécutifs",
     "Récupération épaules quotidienne"],
    PERF_LESSONS.mvpV),
  perfEp("Handstand Walk 5m", "Marcher 5 mètres en handstand (chute autorisée si tu repars)",
    ["20 sessions de handstand free 10s+",
     "12 sessions de wall handstand walks",
     "5 sessions de scapular control & pike walk",
     "3 sessions d'équilibre dynamique",
     "1 test : 3 m sans chute"],
    PERF_LESSONS.mvpV),

  // ─── MVP IV — Spécialisation contrôlée (106-110) ───
  perfEp("10K Sub-42", "Courir 10 km sous 42 min",
    ["8 sessions fractionné court (15×400m)",
     "6 sessions seuil 5×2000m",
     "4 sorties tempo 8 km",
     "1 test 10K à 95%",
     "1 deload week"],
    PERF_LESSONS.mvpIV),
  perfEp("Tuck Planche 5s", "Planche tuck tenue 5 secondes",
    ["20 sessions de pseudo-push-ups",
     "12 sessions de straddle planche progression",
     "8 sessions de tuck planche hold (3×3s)",
     "5 sessions de force épaules + poignets",
     "1 test : tuck planche 3s"],
    PERF_LESSONS.mvpIV),
  perfEp("1000 Squats Day", "1000 squats poids du corps cumulés dans la journée",
    ["4 sessions de 700 squats",
     "3 sessions de 800 squats avec pauses",
     "2 sessions de variations (sumo, lent, sauté)",
     "1 test : 900 squats",
     "Plan hydratation + nutrition journée"],
    PERF_LESSONS.mvpIV),
  perfEp("60 Burpees / 5min", "60 burpees en 5 minutes strict (12/min)",
    ["10 sessions Tabata burpees (8×20s)",
     "5 sessions de 50 burpees chronométrés",
     "3 sessions d'EMOM (10 burpees/min × 6 min)",
     "1 test : 55 burpees / 5 min",
     "Routine respiration et tempo"],
    PERF_LESSONS.mvpIV),
  perfEp("Strict Bar Muscle-Up", "Bar muscle-up avec transition strictement verticale",
    ["15 sessions de muscle-ups réguliers",
     "10 sessions explosives (chest to bar haut)",
     "5 sessions de transition slow motion",
     "1 test : 3 strict bar muscle-ups",
     "Filmer chaque tentative pour ajuster"],
    PERF_LESSONS.mvpIV),

  // ─── MVP III — Tests croisés (111-115) ───
  perfEp("15K + 5K Brick", "15 km course, puis 5 km à 80% immédiatement après",
    ["6 sessions de bricks course-course",
     "5 sorties très longues 18+ km",
     "3 sessions seuil 6×1500m",
     "1 deload week",
     "Plan ravitaillement et allures cibles"],
    PERF_LESSONS.mvpIII),
  perfEp("75 Push-Ups / Set", "75 pompes strictes consécutives sans pause",
    ["12 sessions de pyramide 10-15-20-15-10",
     "6 sessions de 60 pompes en 1 set",
     "3 sessions de dips lestés 5×8",
     "1 test intermédiaire : 65 reps",
     "Routine épaules quotidienne"],
    PERF_LESSONS.mvpIII),
  perfEp("L-Sit 60s", "L-sit tenu 60 secondes (parallettes ou sol)",
    ["15 sessions de L-sit (5×15s)",
     "10 sessions de tucks → straddle progression",
     "8 sessions de hollow body & V-ups",
     "5 sessions de mobilité ischio-jambiers",
     "1 test : L-sit tenu 45s"],
    PERF_LESSONS.mvpIII),
  perfEp("The Murph-Lite", "1 mile + 50 pull-ups + 100 push-ups + 150 squats + 1 mile (chrono libre)",
    ["6 sessions de chacune des composantes",
     "4 sessions partielles (course + pull-ups)",
     "2 tests à 75% intensité",
     "1 test complet à 85%",
     "1 deload week avant le vrai"],
    PERF_LESSONS.mvpIII),
  perfEp("5K Sub-22", "Courir 5 km en moins de 22 minutes",
    ["8 sessions fractionné court (12×400m vif)",
     "6 sessions seuil 4×1500m",
     "4 sorties tempo 4 km",
     "1 test 5K à 95%",
     "1 deload week"],
    PERF_LESSONS.mvpIII),

  // ─── MVP II — Records personnels (116-120) ───
  perfEp("Duathlon Sprint", "30 km vélo + 5 km course en succession (chrono libre)",
    ["8 sessions de vélo seul 40+ km",
     "6 sessions de bricks longues",
     "3 sessions de transition rapide",
     "1 test à 85%",
     "1 deload week"],
    PERF_LESSONS.mvpII),
  perfEp("100 Burpees / 6min", "100 burpees en moins de 6 minutes",
    ["10 sessions de 80 burpees chronométrés",
     "5 sessions d'EMOM 15 burpees/min × 6 min",
     "3 sessions Tabata × 2 séries",
     "1 test : 90 burpees / 6 min",
     "Routine respiration et cadence"],
    PERF_LESSONS.mvpII),
  perfEp("20 Pistols / Leg", "20 pistol squats stricts par jambe en un set",
    ["12 sessions de 15 pistols × 3 séries",
     "8 sessions lestés avec haltère",
     "5 sessions de mobilité hanches profonde",
     "1 test : 17 par jambe",
     "Filmer la technique sur la dernière rep"],
    PERF_LESSONS.mvpII),
  perfEp("Front Lever 10s", "Front lever jambes tendues tenu 10 secondes",
    ["20 sessions de progression tuck → straddle",
     "12 sessions de full front lever (3×3s)",
     "8 sessions de tractions front lever pull",
     "5 sessions de gainage avancé",
     "1 test : full front lever 7s"],
    PERF_LESSONS.mvpII),
  perfEp("Trail 25K", "25 km de course en sentier avec dénivelé",
    ["8 sorties longues 18-22 km en trail",
     "5 sessions de dénivelé spécifique (D+ cumulé 800m+)",
     "3 sorties très longues 25 km zone 2",
     "1 deload week 50% volume",
     "Plan ravitaillement + équipement"],
    PERF_LESSONS.mvpII),

  // ─── MVP I — Top 1% (121-125) ───
  perfEp("The Murph", "Murph officiel : 1 mile + 100 pull-ups + 200 push-ups + 300 squats + 1 mile",
    ["8 sessions partielles (2-3 stations)",
     "5 sessions de chunks (50 pull-ups par exemple)",
     "3 tests à 80%",
     "1 test à 90% complet",
     "1 deload week complète"],
    PERF_LESSONS.mvpI),
  perfEp("Half Sub-1h45", "Semi-marathon en moins de 1h45",
    ["10 sorties longues 16-19 km",
     "6 sessions seuil 5×3000m allure semi",
     "4 sorties tempo 12 km",
     "1 deload week 50%",
     "Plan course détaillé"],
    PERF_LESSONS.mvpI),
  perfEp("15 Muscle-Ups", "15 muscle-ups stricts consécutifs",
    ["15 sessions de 10+ muscle-ups",
     "8 sessions lestées (sac à dos 5 kg)",
     "5 sessions EMOM (2/min × 10 min)",
     "1 test : 12 muscle-ups consécutifs",
     "Récupération coiffe des rotateurs quotidienne"],
    PERF_LESSONS.mvpI),
  perfEp("2× BW Deadlift", "Soulevé de terre à 2× ton poids du corps",
    ["16 semaines de programmation linéaire",
     "Tests intermédiaires mensuels",
     "6 sessions à 90-95%",
     "Travail accessoire (hip hinge, RDL)",
     "1 deload week"],
    PERF_LESSONS.mvpI),
  perfEp("The MVP Test", "Murph + semi-marathon + 15 muscle-ups — la même semaine",
    ["Programmation hebdomadaire validée",
     "Tapering 50% sur 10 jours",
     "Test 1 : Murph au jour 1",
     "Test 2 : Semi-marathon au jour 4",
     "Test 3 : 15 muscle-ups au jour 7"],
    PERF_LESSONS.mvpI),

  // ─── HALL OF FAME V — Performances "défi de vie" (126-130) ───
  perfEp("The Marathon", "Courir un marathon (42.195 km) — l'épreuve mythique",
    ["16 semaines de plan structuré",
     "8 sorties longues progressives 25-35 km",
     "6 sessions seuil 6×2000m allure marathon",
     "Tapering 3 semaines avant le jour J",
     "Plan course : ravitaillement, allure, mental"],
    PERF_LESSONS.hofV),
  perfEp("Iron 70.3 Prep", "30 km vélo + 10 km course immédiats — temps libre",
    ["12 sessions de vélo 50+ km",
     "8 sessions de bricks complets",
     "5 sessions de transition optimisée",
     "1 test à 85%",
     "1 deload week"],
    PERF_LESSONS.hofV),
  perfEp("100 Burpees AMRAP", "100 burpees puis maximum reps en 5 min",
    ["8 sessions de 100 burpees chronométrés",
     "5 sessions d'AMRAP burpees seul (8 min)",
     "3 tests sur la séquence complète",
     "1 test à 90%",
     "Plan respiration et cadence"],
    PERF_LESSONS.hofV),
  perfEp("Planche 10s", "Planche complète (jambes tendues, horizontales) 10 secondes",
    ["20 sessions de tuck planche longue durée",
     "15 sessions de straddle planche (3×5s)",
     "10 sessions de force épaules dédiée",
     "5 sessions de mobilité poignets profonde",
     "1 test : full planche 7s"],
    PERF_LESSONS.hofV),
  perfEp("25 Muscle-Ups", "25 muscle-ups stricts consécutifs",
    ["20 sessions de 15+ muscle-ups",
     "10 sessions lestés",
     "5 sessions EMOM (2-3/min × 12 min)",
     "1 test : 20 consécutifs",
     "Filmer le set complet"],
    PERF_LESSONS.hofV),

  // ─── HALL OF FAME IV — Synthèses (131-135) ───
  perfEp("The Double Half", "Deux semi-marathons en une semaine",
    ["8 sessions doubles 10+10 km dans la semaine",
     "6 semi-marathons d'entraînement isolés",
     "Plan récupération : massage, nutrition, sommeil",
     "1 test : un semi puis un 10K 2 jours après",
     "1 deload week avant le double"],
    PERF_LESSONS.hofIV),
  perfEp("Sprint Triathlon", "750m natation + 20 km vélo + 5 km course",
    ["10 sessions de natation 1 km+",
     "10 sessions de vélo seul 30+ km",
     "8 sessions de bricks vélo-course",
     "4 sessions de transitions chronométrées",
     "1 test complet à 85%"],
    PERF_LESSONS.hofIV),
  perfEp("200 Pull-Ups / 1h30", "200 tractions cumulées en 90 minutes",
    ["10 sessions de 150 pull-ups en 1h",
     "6 sessions d'EMOM 5/min × 30 min",
     "3 sessions de pyramides longues",
     "1 test : 180 reps / 1h30",
     "Récupération avant-bras et coudes"],
    PERF_LESSONS.hofIV),
  perfEp("The Hyrox", "Hyrox complet (8 stations × 1 km course + WOD)",
    ["10 sessions sur 3-4 stations enchaînées",
     "5 sessions sur les 8 stations à 70%",
     "3 tests partiels à 85%",
     "1 test complet à 90%",
     "1 deload week"],
    PERF_LESSONS.hofIV),
  perfEp("Trail 50K", "50 km en sentier avec dénivelé conséquent",
    ["12 sorties longues 30-40 km en trail",
     "8 sessions dénivelé 1500m+ cumulé",
     "5 sorties très longues 45 km zone 2",
     "Plan ravitaillement + équipement complet",
     "1 deload week"],
    PERF_LESSONS.hofIV),

  // ─── HALL OF FAME III — Distance et records absolus (136-140) ───
  perfEp("Marathon Sub-4h", "Marathon en moins de 4 heures",
    ["16 semaines de plan structuré objectif sub-4",
     "10 sorties longues 28-35 km à allure marathon",
     "8 sessions seuil dédié",
     "Tapering 3 semaines",
     "Plan course + plan B"],
    PERF_LESSONS.hofIII),
  perfEp("100 Muscle-Ups", "100 muscle-ups en 10 sets de 10 dans la journée",
    ["12 sessions de 50+ muscle-ups par session",
     "6 sessions de chunks 4×10",
     "3 sessions de 8×10 avec récup mesurée",
     "1 test : 70 muscle-ups dans la journée",
     "Récupération épaules quotidienne"],
    PERF_LESSONS.hofIII),
  perfEp("200 Burpees / 20min", "200 burpees en moins de 20 minutes",
    ["10 sessions de 150 burpees chronométrés",
     "6 sessions d'EMOM 12/min × 15 min",
     "3 tests sur 180 reps",
     "1 test : 190 burpees / 20 min",
     "Plan respiration et cadence"],
    PERF_LESSONS.hofIII),
  perfEp("Handstand Walk 20m", "20 mètres de handstand walk continu",
    ["30 sessions de handstand walks courts",
     "15 sessions de free handstand 30s+",
     "10 sessions de mobilité épaules + équilibre",
     "5 sessions de scapular control avancé",
     "1 test : 15 m continu"],
    PERF_LESSONS.hofIII),
  perfEp("5K Sub-20", "Courir 5 km en moins de 20 minutes",
    ["10 sessions fractionné court rapide",
     "6 sessions seuil 4×1500m allure 4'/km",
     "4 sorties tempo 5 km à 4'15/km",
     "1 test 5K à 95%",
     "1 deload week"],
    PERF_LESSONS.hofIII),

  // ─── HALL OF FAME II — Maîtrise totale (141-145) ───
  perfEp("Long Brick", "100 km vélo + 10 km course en succession",
    ["12 sessions vélo seul 80+ km",
     "8 bricks longues 60+10",
     "4 sessions de nutrition spécifique testée",
     "1 test à 85%",
     "1 deload week"],
    PERF_LESSONS.hofII),
  perfEp("Trail 80K", "80 km en montagne — distance ultra-longue",
    ["16 semaines de prépa structurée",
     "10 sorties longues 50-65 km",
     "8 sessions dénivelé 2500m+ cumulé",
     "Plan ravitaillement complet",
     "Tapering 2 semaines"],
    PERF_LESSONS.hofII),
  perfEp("500 Reps / 1h", "500 reps cumulées en 1 heure (pull-ups + push-ups + squats)",
    ["8 sessions de 350 reps en 45 min",
     "6 sessions d'EMOM longue (10 min × 5 cycles)",
     "3 sessions test à 85%",
     "1 test : 450 reps / 1h",
     "Plan récupération inter-stations"],
    PERF_LESSONS.hofII),
  perfEp("Double Murph / Month", "Deux Murph officiels en 30 jours",
    ["8 sessions Murph partielles",
     "Murph 1 à mi-mois",
     "Récupération + maintien fitness 10 jours",
     "Murph 2 à la fin du mois",
     "Bilan comparatif des deux"],
    PERF_LESSONS.hofII),
  perfEp("Full Planche 30s", "Planche complète tenue 30 secondes",
    ["30 sessions de straddle planche longue durée",
     "20 sessions de full planche (5×5s puis 3×8s)",
     "10 sessions de force épaules dédiée",
     "5 sessions de mobilité poignets et coudes",
     "1 test : full planche 20s"],
    PERF_LESSONS.hofII),

  // ─── HALL OF FAME I — L'apex absolu (146-150) ───
  perfEp("Half Ironman", "1.9 km natation + 90 km vélo + 21.1 km course (Ironman 70.3)",
    ["20 semaines de prépa structurée",
     "10 séances natation longues 2 km+",
     "10 sorties vélo 80-110 km",
     "8 bricks longues complètes",
     "Tapering 3 semaines"],
    PERF_LESSONS.hofI),
  perfEp("Ultra 100K", "100 km de trail en moins de 24 heures",
    ["20 semaines de prépa volume très élevé",
     "12 sorties longues 60-80 km",
     "8 sessions dénivelé 3000m+ cumulé",
     "Plan ravitaillement et équipement complets",
     "Tapering 3 semaines"],
    PERF_LESSONS.hofI),
  perfEp("50 Muscle-Ups", "50 muscle-ups stricts consécutifs — objectif quasi-pro",
    ["30 sessions de 30+ muscle-ups",
     "15 sessions de 40+ muscle-ups",
     "8 sessions EMOM avancée",
     "1 test : 45 consécutifs",
     "Récupération complète épaules + coudes"],
    PERF_LESSONS.hofI),
  perfEp("Full Ironman", "3.8 km nage + 180 km vélo + 42 km course (Ironman complet)",
    ["32 semaines de prépa structurée",
     "Plan nutrition individuel testé",
     "12 sorties longues vélo 150+ km",
     "8 sorties longues course 30+ km",
     "Tapering 4 semaines"],
    PERF_LESSONS.hofI),
  perfEp("The Legacy Test", "Refaire tes 3 plus grandes perfs (au choix) sur une seule semaine — filmé, documenté, transmis",
    ["Sélection des 3 perfs majeures de ta carrière LifeRPG",
     "Programmation de la semaine validée",
     "Tapering 10 jours",
     "Test 1 au jour 1, filmé entièrement",
     "Test 2 et 3 répartis avec récupération, tout documenté + publié"],
    PERF_LESSONS.hofI),
];

// Génère les 150 épreuves : 75 sessions (Rookie/Starter/Veteran) + 75 perfs (All-Star/MVP/HoF)
function buildBodyEpreuves() {
  const all = [];
  // Phase 1 : sessions denses pour les 75 premières épreuves
  for (let div = 0; div < 15; div++) {
    const mult = mambaMult(div);
    const lesson = BODY_LESSONS[div];
    for (let ep = 0; ep < 5; ep++) {
      const session = BODY_SESSIONS[ep];
      const tasks = session.tasks.map((t) => {
        const v = Math.round(t.base * mult * 10) / 10;
        return t.tpl(v);
      });
      tasks.push("Hydratation 50cl post-session");
      all.push(E(session.name, tasks, lesson));
    }
  }
  // Phase 2 : performances rédigées pour les 75 dernières épreuves
  for (let i = 0; i < BODY_PERF.length; i++) all.push(BODY_PERF[i]);
  return all;
}
const BODY_EPS = buildBodyEpreuves();

/* ============================================================================
   CONTENU — "The Engine" (Vitalité), "The Hustle" (Fortune),
   "The Mind" (Esprit), "The Game" (Trading)
   Structures similaires — sessions denses Mamba.
============================================================================ */

// Génère un royaume Mamba générique avec lessons par division (legacy — sessions partout)
function buildMambaRealm(sessions, lessons) {
  const all = [];
  for (let div = 0; div < 30; div++) {
    const mult = mambaMult(div);
    const lesson = lessons[div] || lessons[lessons.length - 1];
    for (let ep = 0; ep < 5; ep++) {
      const session = sessions[ep % sessions.length];
      const tasks = session.tasks.map((t) => {
        const v = Math.round(t.base * mult * 10) / 10;
        return t.tpl(v);
      });
      if (div >= 15) tasks.push("Documenter chiffres et ressentis");
      if (div >= 20) tasks.push("Identifier 1 axe d'amélioration");
      all.push(E(session.name, tasks, lesson));
    }
  }
  return all;
}

// Génère un royaume Mamba HYBRIDE : sessions denses pour Rookie/Starter/Veteran
// (div 0-14), performances rédigées pour All-Star/MVP/HoF (div 15-29).
function buildMambaRealmHybrid(sessions, lessons, perfs) {
  const all = [];
  // Phase 1 : sessions denses scalées (div 0 à 14, soit 75 épreuves)
  for (let div = 0; div < 15; div++) {
    const mult = mambaMult(div);
    const lesson = lessons[div] || lessons[lessons.length - 1];
    for (let ep = 0; ep < 5; ep++) {
      const session = sessions[ep % sessions.length];
      const tasks = session.tasks.map((t) => {
        const v = Math.round(t.base * mult * 10) / 10;
        return t.tpl(v);
      });
      all.push(E(session.name, tasks, lesson));
    }
  }
  // Phase 2 : performances rédigées (75 épreuves, déjà construites avec perfEp)
  for (let i = 0; i < perfs.length; i++) all.push(perfs[i]);
  return all;
}

// ── Engine (Vitalité) ──
const ENGINE_SESSIONS = [
  { name: "Sleep Protocol",
    tasks: [
      { tpl: (v) => `${v} nuits de 8h consécutives`, base: 1 },
      { tpl: (v) => `Coucher à heure fixe ${v} soirs d'affilée`, base: 1 },
      { tpl: (v) => `Zéro écran ${v} min avant dodo`, base: 30 },
      { tpl: (v) => `Tracker qualité sommeil ${v} jours`, base: 1 },
    ] },
  { name: "Hydration Drill",
    tasks: [
      { tpl: (v) => `Boire ${v} L d'eau dans la journée`, base: 2 },
      { tpl: (v) => `${v} verres au réveil avant café`, base: 1 },
      { tpl: (v) => `Zéro soda / boisson sucrée ${v} jours`, base: 1 },
      { tpl: (v) => `Tracker hydratation ${v} jours`, base: 1 },
    ] },
  { name: "Clean Eating Block",
    tasks: [
      { tpl: (v) => `${v} jours sans sucre ajouté`, base: 1 },
      { tpl: (v) => `${v} repas avec légumes + protéines`, base: 3 },
      { tpl: (v) => `${v} jours sans alcool`, base: 1 },
      { tpl: (v) => `${v} jours sans junk food`, base: 1 },
    ] },
  { name: "Movement Quotidien",
    tasks: [
      { tpl: (v) => `${v} jours à 10 000 pas`, base: 1 },
      { tpl: (v) => `${v} min d'étirements quotidiens`, base: 10 },
      { tpl: (v) => `${v} montées d'escaliers (skip ascenseur)`, base: 5 },
      { tpl: (v) => `Marcher au tel ${v} fois`, base: 2 },
    ] },
  { name: "Recovery Stack",
    tasks: [
      { tpl: (v) => `${v} sessions étirements profonds (20+ min)`, base: 1 },
      { tpl: (v) => `${v} min de mobilité par jour`, base: 10 },
      { tpl: (v) => `Méditation guidée ${v} jours`, base: 3 },
      { tpl: (v) => `${v} bains froids ou douches froides`, base: 1 },
    ] },
];
const ENGINE_LESSONS = TIERS.map((_, ti) =>
  Array.from({ length: 5 }, (_, di) => {
    const lessonsByTier = [
      L("Le moteur ne ment pas. Sommeil, eau, mouvement. C'est tout.",
        ["8h non négociables", "3L d'eau", "10 000 pas minimum"],
        KQ(ti * 5 + di)),
      L("Nutrition pro = pensée pro.",
        ["Tu deviens ce que tu manges", "Sucre = poison lent", "Protéines = construction"],
        KQ(ti * 5 + di + 1)),
      L("Le sommeil est ta meilleure performance enhancing drug. Légale.",
        ["7-9h dur, sacré", "Heure fixe coucher/lever", "Pas d'écran 1h avant"],
        KQ(ti * 5 + di + 2)),
      L("Bouger toute la journée. Pas juste la séance.",
        ["NEAT > workout pour la composition", "Escaliers > ascenseur, toujours", "Marche entre les meetings"],
        KQ(ti * 5 + di + 3)),
      L("Récupérer comme un athlète olympique. Sinon tu casses.",
        ["Sauna, froid, massage, mobilité", "Stress chronique = blessure programmée", "Le repos est un skill"],
        KQ(ti * 5 + di + 4)),
      L("Les rituels te sauvent quand la motivation t'abandonne.",
        ["Routine matin + routine soir non négociables",
         "Auto-pilote sur les bases", "Énergie économisée pour ce qui compte"],
        KQ(ti * 5 + di + 5)),
    ];
    return lessonsByTier[ti] || lessonsByTier[lessonsByTier.length - 1];
  })
).flat();
// 75 PERFORMANCES — protocoles santé tenus dans le temps
const ENGINE_PERF = [
  // ── All-Star V (76-80) — Premières habitudes ancrées ──
  perfEp("21-Day Sleep Lock", "21 nuits consécutives de 8h+ avec heure fixe",
    ["Définir l'heure coucher/lever stricte",
     "1 semaine sans écran 1h avant",
     "1 semaine avec routine soir documentée",
     "Tracker chaque nuit (durée + qualité)",
     "Identifier 3 obstacles récurrents"], PERF_LESSONS.allstarV),
  perfEp("Zero Sugar 30", "30 jours stricts sans sucre ajouté",
    ["Lister tous les sucres cachés de ton alimentation",
     "1 semaine de transition (réduire progressivement)",
     "Préparer 5 recettes sans sucre",
     "Tracker chaque jour d'écart",
     "Bilan énergie / mental à mi-parcours"], PERF_LESSONS.allstarV),
  perfEp("Hydration Marathon", "60 jours à 3L d'eau par jour minimum",
    ["Équipement (gourde 1L) et plan journée",
     "1 semaine de tracking de référence",
     "30 jours avec tracking strict",
     "Identifier les moments creux d'hydratation",
     "Bilan urines + énergie sur 60 jours"], PERF_LESSONS.allstarV),
  perfEp("10K Steps Streak", "60 jours consécutifs à 10 000 pas minimum",
    ["Équipement de tracking (montre/téléphone)",
     "1 semaine référence",
     "Routine marches obligatoires intégrées",
     "Tracker chaque jour, jamais en dessous",
     "Bilan distance cumulée totale"], PERF_LESSONS.allstarV),
  perfEp("Sober Month", "30 jours sans une seule goutte d'alcool",
    ["Annoncer à ton entourage proche",
     "Plan alternatif pour les sorties",
     "Tracker énergie / sommeil quotidien",
     "Identifier 3 situations à risque",
     "Bilan complet : ce qui change"], PERF_LESSONS.allstarV),

  // ── All-Star IV (81-85) — Discipline avancée ──
  perfEp("Morning Routine 30", "30 jours de routine matinale parfaite (lever 6h, eau, sport, méditation)",
    ["Écrire ta routine 5-étapes",
     "1 semaine de rodage avec ajustements",
     "21 jours stricts",
     "Plan pour les week-ends",
     "Bilan : qu'est-ce qui tient ?"], PERF_LESSONS.allstarIV),
  perfEp("Whole Foods 30", "30 jours sans aucun aliment industriel transformé",
    ["Lister les aliments interdits clairement",
     "Meal prep 3 jours à l'avance",
     "Plan resto / sorties sociales",
     "Tracker quotidien",
     "Bilan énergie / digestion / poids"], PERF_LESSONS.allstarIV),
  perfEp("Cold Exposure", "30 jours de douche froide quotidienne (2 min min)",
    ["1 semaine transition (eau tiède → fraîche)",
     "Tracker quotidien avec durée",
     "Atteindre 2 min consécutives",
     "Tester eau glacée 1 fois (5°)",
     "Bilan mental / énergie"], PERF_LESSONS.allstarIV),
  perfEp("Mobility Daily 60", "60 jours de mobilité quotidienne (15 min min)",
    ["Choisir une routine spécifique",
     "Tracker chaque session",
     "Identifier 3 zones bloquées",
     "Tester progression sur 1 mouvement clé",
     "Bilan amplitude avant/après"], PERF_LESSONS.allstarIV),
  perfEp("Caffeine Reset", "21 jours sans aucune caféine",
    ["Sevrage progressif sur 1 semaine (-25%)",
     "Tracker énergie / sommeil quotidien",
     "Identifier remplacements (tisanes)",
     "Bilan mi-parcours",
     "Réintroduction contrôlée après"], PERF_LESSONS.allstarIV),

  // ── All-Star III (86-90) — Équilibre intégré ──
  perfEp("Whole Athlete Week", "1 semaine en mode pro complet : sommeil + nutrition + sport + récupération",
    ["Programmation complète écrite",
     "Préparer tous les repas à l'avance",
     "Bloquer agenda sport + récup",
     "Tracker tous les paramètres",
     "Bilan : qu'est-ce qui était dur ?"], PERF_LESSONS.allstarIII),
  perfEp("Sleep Performance Audit", "30 jours de sommeil mesuré + 3 paramètres optimisés",
    ["Tracker de sommeil (app/montre)",
     "Identifier baseline",
     "Tester 3 changements (température, lumière, repas)",
     "Mesurer impact de chaque variable",
     "Routine finale optimisée écrite"], PERF_LESSONS.allstarIII),
  perfEp("Macros Tracked", "30 jours de macros trackés (protéines / glucides / lipides)",
    ["App de tracking choisie et configurée",
     "Calculer macros cibles personnelles",
     "1 semaine de baseline",
     "21 jours stricts dans la cible",
     "Bilan composition corporelle"], PERF_LESSONS.allstarIII),
  perfEp("Stress Reset 21", "21 jours de méditation 20 min + journaling 10 min quotidiens",
    ["Choisir technique méditation",
     "Heure fixe (matin idéal)",
     "Tracker stress 0-10 quotidien",
     "Identifier déclencheurs stress",
     "Bilan changements observés"], PERF_LESSONS.allstarIII),
  perfEp("Movement All-Day", "30 jours avec mouvement toutes les heures (debout, marche, mobilité)",
    ["Timer 60 min configuré",
     "5 mini-exercices listés",
     "Tracker chaque journée complète",
     "Plan pour les journées bureau",
     "Bilan posture / énergie"], PERF_LESSONS.allstarIII),

  // ── All-Star II (91-95) — Optimisation ──
  perfEp("Body Recomp 90", "90 jours de composition corporelle suivie (poids + photos + mesures)",
    ["Photos référence sous 3 angles",
     "Mesures tour de taille / cuisses / bras",
     "Pesée hebdo à heure fixe",
     "Plan nutrition + sport adapté",
     "Bilan mensuel chiffré"], PERF_LESSONS.allstarII),
  perfEp("No Phone Mornings", "60 jours sans téléphone les 60 premières min du matin",
    ["Téléphone hors chambre",
     "Routine matin sans écran définie",
     "Tracker quotidien strict",
     "Plan urgences (qui peut t'appeler)",
     "Bilan attention / mood"], PERF_LESSONS.allstarII),
  perfEp("Intermittent Fasting", "60 jours de jeûne intermittent 16/8",
    ["Fenêtre alimentation définie",
     "Plan repas dans la fenêtre",
     "Tracker énergie matin",
     "Adaptation week-end / sorties",
     "Bilan composition + énergie"], PERF_LESSONS.allstarII),
  perfEp("Hot/Cold Therapy", "30 jours de sauna + immersion froide 3×/semaine",
    ["Identifier ressources (sauna, baignoire glace)",
     "Protocole : 15 min chaud, 3 min froid",
     "Tracker chaque session",
     "Adapter intensité progressivement",
     "Bilan sommeil + récupération"], PERF_LESSONS.allstarII),
  perfEp("Walk Everywhere", "30 jours avec 15 000 pas/jour minimum",
    ["Réorganiser trajets pour marcher",
     "Plan B météo difficile",
     "Tracker quotidien strict",
     "Compagnon de marche optionnel",
     "Bilan kilomètres cumulés"], PERF_LESSONS.allstarII),

  // ── All-Star I (96-100) — Athlète accompli ──
  perfEp("Pro Athlete Month", "30 jours de mode pro : 9h sommeil + nutrition + sport + récup quotidiens",
    ["Programmation 30 jours écrite",
     "Budget alimentation + récup calculé",
     "Tracker quotidien complet",
     "Identifier 2 jours obstacles majeurs",
     "Bilan transformation"], PERF_LESSONS.allstarI),
  perfEp("Sleep 9h × 30", "30 jours à 9h de sommeil minimum sans une seule entorse",
    ["Coucher 22h max",
     "Routine soir 1h avant",
     "Tracker précis quotidien",
     "Plan week-end / sorties",
     "Bilan énergie / perf sport"], PERF_LESSONS.allstarI),
  perfEp("Clean 60", "60 jours sans alcool, sucre ajouté, junk food, ou écrans le soir",
    ["Lister tous les interdits clairement",
     "Préparer environnement (placards vides)",
     "Tracker quotidien strict",
     "Plan social events",
     "Bilan complet 60 jours"], PERF_LESSONS.allstarI),
  perfEp("Daily Cold Plunge", "60 jours d'immersion froide quotidienne (3 min minimum)",
    ["Setup à domicile ou ailleurs",
     "Routine matinale intégrée",
     "Tracker durée + ressenti",
     "Atteindre 5 min consécutives",
     "Bilan mental + énergie"], PERF_LESSONS.allstarI),
  perfEp("The All-Star Lifestyle", "1 semaine où tu reproduis tes 3 meilleurs protocoles santé en parallèle",
    ["Choisir tes 3 protocoles validés",
     "Planifier la semaine en détail",
     "Préparer environnement / nutrition",
     "Tracker tous paramètres quotidiens",
     "Bilan : qu'est-ce qui est devenu auto ?"], PERF_LESSONS.allstarI),

  // ── MVP V (101-105) — Élite santé ──
  perfEp("90-Day Reset", "90 jours de réinitialisation complète vie : sommeil + nutrition + sport + zéro toxique",
    ["Programmation 90 jours écrite et validée",
     "Photos / mesures baseline",
     "Tracker complet quotidien",
     "Bilans mensuels",
     "Comparaison J0 vs J90"], PERF_LESSONS.mvpV),
  perfEp("Sober Quarter", "90 jours sans alcool, totalement, prouvé",
    ["Annoncer publiquement (réseaux ou amis)",
     "Plan social (sorties, événements)",
     "Tracker quotidien",
     "Bilan mi-parcours (J45)",
     "Bilan mental complet J90"], PERF_LESSONS.mvpV),
  perfEp("Carnivore or Vegan Month", "30 jours en alimentation extrême choisie (100% carnivore ou 100% végétal)",
    ["Choisir voie + recherche nutrition",
     "Plan repas + suppléments si besoin",
     "Tracker énergie / digestion",
     "Bilan biologique optionnel",
     "Conclusion : on garde, on adapte, on quitte ?"], PERF_LESSONS.mvpV),
  perfEp("Macros Surplus/Cut", "60 jours en mode prise de masse ou sèche stricts (avec macros)",
    ["Choisir objectif (cut ou bulk)",
     "Calculer macros précises",
     "Photos + mesures baseline",
     "Tracker quotidien sans exception",
     "Photos finales + comparaison"], PERF_LESSONS.mvpV),
  perfEp("Recovery Pro Stack", "60 jours avec stack récup complet : sauna + froid + massage + sommeil 8h+",
    ["Setup récup (carte sauna, masseur)",
     "Programmation hebdomadaire",
     "Tracker chaque session",
     "Mesurer HRV / qualité sommeil",
     "Bilan : qu'est-ce qui a le plus d'impact ?"], PERF_LESSONS.mvpV),

  // ── MVP IV (106-110) ──
  perfEp("Year Zero Reset", "30 jours de désintox digitale : zéro réseaux sociaux, news, séries",
    ["Désinstaller toutes les apps réseaux",
     "Bloquer sites sur navigateur",
     "Plan B activités (livres, sport, sorties)",
     "Tracker temps écran (toujours actif)",
     "Bilan focus + anxiété"], PERF_LESSONS.mvpIV),
  perfEp("Mediterranean 90", "90 jours d'alimentation méditerranéenne stricte",
    ["Lister aliments autorisés / interdits",
     "Préparer 10 recettes phares",
     "Plan resto / voyage",
     "Tracker quotidien",
     "Bilan énergie + biologie si possible"], PERF_LESSONS.mvpIV),
  perfEp("Sleep Optimized", "60 jours avec sommeil mesuré + score qualité >85%",
    ["Tracker précis (Oura, Whoop, app)",
     "Baseline 1 semaine",
     "Optimiser variables une par une",
     "Atteindre 85%+ régulier",
     "Routine finale documentée"], PERF_LESSONS.mvpIV),
  perfEp("Daily Sun Exposure", "60 jours avec exposition matinale au soleil 15 min minimum",
    ["Heure fixe levée + sortie",
     "Plan jours pluvieux (luminothérapie)",
     "Tracker quotidien",
     "Mesurer humeur / énergie",
     "Bilan effets sur sommeil"], PERF_LESSONS.mvpIV),
  perfEp("Quiet Hour Daily", "60 jours avec 1h de silence total quotidien (méditation, marche, journal)",
    ["Bloquer créneau fixe",
     "Choisir activité ou rotation",
     "Tracker chaque session",
     "Plan voyages / journées chargées",
     "Bilan clarté mentale"], PERF_LESSONS.mvpIV),

  // ── MVP III (111-115) ──
  perfEp("Sport + Nutrition Athlete", "60 jours en mode prépa athlète : 5 sport/sem + nutrition perf",
    ["Programmation sport complète",
     "Plan nutrition macro précis",
     "Photos / mesures / pesée hebdo",
     "Tracker entraînement + alim",
     "Bilan performance + corporel"], PERF_LESSONS.mvpIII),
  perfEp("Detox Full", "30 jours sans alcool + sucre + caféine + écrans le soir",
    ["Calendrier strict établi",
     "Plan B social",
     "Tracker quotidien",
     "Mi-parcours bilan",
     "Bilan transformation complète"], PERF_LESSONS.mvpIII),
  perfEp("Walk 20K Daily", "30 jours à 20 000 pas/jour minimum",
    ["Réorganisation complète emploi du temps",
     "Plan météo / voyages",
     "Tracker quotidien strict",
     "Identifier les 3 stratégies clés",
     "Bilan kilomètres + composition"], PERF_LESSONS.mvpIII),
  perfEp("Discipline Streak 100", "100 jours consécutifs sans casser une seule habitude clé",
    ["Choisir 5 habitudes non-négociables",
     "Tracker visuel quotidien",
     "Plan rebond après faux pas",
     "Bilans mensuels",
     "Documenter 100 jours"], PERF_LESSONS.mvpIII),
  perfEp("Health Metrics", "Mesurer + tracker 10 paramètres santé sur 90 jours",
    ["Liste 10 paramètres (poids, HRV, sommeil, énergie...)",
     "Système de tracking unifié",
     "Bilans mensuels",
     "Identifier 3 corrélations",
     "Recommandations finales pour toi-même"], PERF_LESSONS.mvpIII),

  // ── MVP II (116-120) ──
  perfEp("Athletic Lifestyle 60", "60 jours en mode athlète pro complet (programmation pro)",
    ["Programmation détaillée 60 jours",
     "Setup logistique (cuisine, sport, récup)",
     "Tracker complet quotidien",
     "Bilans bi-hebdo",
     "Photos avant/après documentées"], PERF_LESSONS.mvpII),
  perfEp("Year of Health", "12 mois sans une seule maladie ou blessure due à hygiène de vie",
    ["Identifier les facteurs de risque personnels",
     "Plan prévention complet",
     "Tracker quotidien santé",
     "Bilans trimestriels",
     "Document final : qu'est-ce qui a marché ?"], PERF_LESSONS.mvpII),
  perfEp("Fasting Mastery", "1 fast de 72h + 5 fasts de 24h sur 90 jours",
    ["Recherche médicale préalable",
     "Protocole hydratation / électrolytes",
     "1 fast 24h test",
     "5 fasts 24h espacés",
     "Le 72h en fin de période"], PERF_LESSONS.mvpII),
  perfEp("Microbiome Optimize", "90 jours avec protocole microbiote (fibres, fermentés, zéro antibio inutile)",
    ["Recherche aliments fermentés",
     "Plan alimentation enrichi fibres",
     "Tracker digestion quotidien",
     "Bilan mi-parcours",
     "Test stool kit si possible"], PERF_LESSONS.mvpII),
  perfEp("HRV Optimization", "60 jours d'optimisation HRV avec mesure quotidienne",
    ["Tracker HRV (montre/app)",
     "Baseline 1 semaine",
     "Identifier 3 leviers d'amélioration",
     "Tester chacun 14 jours",
     "Bilan corrélations"], PERF_LESSONS.mvpII),

  // ── MVP I (121-125) ──
  perfEp("The Athlete Year", "12 mois en mode athlète : sommeil/nutrition/sport/récup parfaits",
    ["Programmation annuelle écrite",
     "Photos / biologie baseline",
     "Tracker quotidien complet",
     "Bilans mensuels documentés",
     "Document final 12 mois"], PERF_LESSONS.mvpI),
  perfEp("Substance Free Year", "12 mois sans alcool ni sucre ajouté ni junk food",
    ["Engagement écrit signé (toi-même)",
     "Plan social complet",
     "Tracker quotidien strict",
     "Bilans trimestriels",
     "Doc complet : ce qui a changé"], PERF_LESSONS.mvpI),
  perfEp("Bloodwork Optimized", "Bilan sanguin baseline + 90 jours d'optimisation + nouveau bilan amélioré",
    ["Bilan sanguin complet",
     "Identifier 3 paramètres à optimiser",
     "Protocole nutrition/sport adapté",
     "Tracker quotidien 90 jours",
     "Nouveau bilan + comparaison"], PERF_LESSONS.mvpI),
  perfEp("Body Composition Pro", "12 mois avec composition corporelle dans tes objectifs (DEXA si possible)",
    ["DEXA scan baseline",
     "Plan recomposition 12 mois",
     "Mesures + photos mensuelles",
     "Adaptation trimestrielle",
     "DEXA scan final"], PERF_LESSONS.mvpI),
  perfEp("The MVP Health Test", "Reproduire tes 3 meilleurs protocoles santé simultanément 30 jours",
    ["Sélectionner les 3 protocoles validés",
     "Programmation 30 jours intégrée",
     "Tracker tous paramètres",
     "Bilans hebdo",
     "Doc final transformation"], PERF_LESSONS.mvpI),

  // ── HOF V (126-130) — Performances santé "défi de vie" ──
  perfEp("365 Days No Alcohol", "Une année complète sans une seule goutte d'alcool",
    ["Engagement public écrit",
     "Plan toutes les occasions sociales",
     "Tracker quotidien intransigeant",
     "Bilans trimestriels documentés",
     "365 jours validés et célébrés"], PERF_LESSONS.hofV),
  perfEp("365 Days 8h+ Sleep", "365 nuits consécutives de 8h+ de sommeil",
    ["Engagement coucher 22h max strict",
     "Tracker précis quotidien",
     "Plan voyages / décalages",
     "Bilans trimestriels",
     "Documenter 365 nuits"], PERF_LESSONS.hofV),
  perfEp("Whole Foods Year", "12 mois sans un seul aliment industriel transformé",
    ["Définition stricte aliments interdits",
     "Plan cuisine + meal prep",
     "Plan voyages + sorties",
     "Tracker quotidien",
     "Doc complet 12 mois"], PERF_LESSONS.hofV),
  perfEp("Daily Movement 365", "365 jours consécutifs avec minimum 60 min mouvement (sport ou marche)",
    ["Plan A et plan B chaque jour",
     "Tracker quotidien",
     "Plan jours malades / fatigués",
     "Bilans trimestriels",
     "Documenter les 365 jours"], PERF_LESSONS.hofV),
  perfEp("Stress Free 90", "90 jours avec gestion stress mesurée + HRV constant + zéro burnout",
    ["Setup tracker HRV continu",
     "Protocole méditation + nature",
     "Plan urgences professionnelles",
     "Bilans hebdo + ajustements",
     "Doc complet 90 jours"], PERF_LESSONS.hofV),

  // ── HOF IV (131-135) — Synthèses santé ──
  perfEp("Triple Protocol Year", "12 mois en intégrant sommeil + nutrition + mouvement parfaits",
    ["Programmation annuelle complète",
     "Setup logistique total",
     "Tracker quotidien complet",
     "Bilans mensuels avec photos",
     "Doc final 12 mois transformation"], PERF_LESSONS.hofIV),
  perfEp("Yearly Detox Stack", "12 mois zéro : alcool + sucre + junk + écrans après 21h + réseaux sociaux",
    ["Liste complète interdits",
     "Préparation environnement",
     "Plan social complet",
     "Tracker quotidien strict",
     "Doc 12 mois + impact"], PERF_LESSONS.hofIV),
  perfEp("Health Metrics Tracked", "Tracker 15 paramètres santé sur 12 mois + 5 corrélations identifiées",
    ["Liste 15 paramètres mesurables",
     "Système tracking unifié",
     "Bilans mensuels",
     "Analyses corrélations trimestrielles",
     "Doc final + recommandations"], PERF_LESSONS.hofIV),
  perfEp("Energy 10/10 Daily", "90 jours consécutifs avec énergie auto-évaluée 8/10 minimum chaque jour",
    ["Tracker énergie matin/soir quotidien",
     "Identifier 3 facteurs énergie",
     "Optimiser chacun",
     "Plan jours bas (max 7/10)",
     "Bilan 90 jours sans baisse"], PERF_LESSONS.hofIV),
  perfEp("Zero Sick Year", "12 mois sans une seule maladie nécessitant arrêt de tes routines",
    ["Plan prévention complet (vaccins, hygiène)",
     "Système immunitaire optimisé (sommeil, nutrition)",
     "Tracker chaque jour santé",
     "Réagir aux moindres signes",
     "Bilan complet 12 mois"], PERF_LESSONS.hofIV),

  // ── HOF III (136-140) — Records absolus ──
  perfEp("7-Day Fast", "Un jeûne de 7 jours complet (eau uniquement)",
    ["Bilan médical préalable",
     "1 fast 48h test",
     "1 fast 72h test",
     "Plan rupture progressive",
     "Le 7 jours + journal complet"], PERF_LESSONS.hofIII),
  perfEp("Body Recomp Year", "12 mois de transformation corporelle visible (photos avant/après)",
    ["Photos baseline 4 angles",
     "Objectifs chiffrés (kg, %)",
     "Programmation sport + nutrition annuelle",
     "Photos mensuelles + mesures",
     "Comparatif final + transformation"], PERF_LESSONS.hofIII),
  perfEp("Sleep Master", "180 jours consécutifs avec sommeil 7h30+ et score qualité 90%+",
    ["Tracker précis quotidien",
     "Routine soir parfaite",
     "Plan voyages / décalages",
     "Bilans bi-hebdo",
     "180 jours documentés"], PERF_LESSONS.hofIII),
  perfEp("Cold Plunge 365", "365 jours consécutifs d'immersion froide (3 min minimum)",
    ["Setup permanent (baignoire glace, plongeon nature)",
     "Plan voyages / hivers difficiles",
     "Tracker quotidien",
     "Bilans trimestriels",
     "365 jours documentés"], PERF_LESSONS.hofIII),
  perfEp("Daily Workout 365", "365 jours consécutifs avec entraînement (sport, mobilité ou marche intense)",
    ["Routine adaptable selon énergie",
     "Plan jours malades / voyages",
     "Tracker quotidien",
     "Bilans mensuels",
     "365 jours validés"], PERF_LESSONS.hofIII),

  // ── HOF II (141-145) — Maîtrise totale ──
  perfEp("The Pro Lifestyle Year", "12 mois en mode athlète professionnel total",
    ["Programmation annuelle complète",
     "Budget santé / sport / nutrition",
     "Tracker quotidien complet",
     "Photos / biologie / perf mensuels",
     "Doc final 12 mois athlète"], PERF_LESSONS.hofII),
  perfEp("Biohacker Master", "12 mois avec 5+ protocoles biohacking testés et intégrés (fasting, cold, sauna, etc.)",
    ["Choisir 5 protocoles spécifiques",
     "Tester chacun 60 jours",
     "Mesurer impact chiffré",
     "Intégrer les 3 meilleurs",
     "Doc complet biohacking"], PERF_LESSONS.hofII),
  perfEp("Mental Health Master", "180 jours avec méditation 30 min + journal 15 min + nature 30 min quotidiens",
    ["Bloquer 75 min/jour fixe",
     "Tracker chaque session",
     "Plan jours impossibles",
     "Bilans bi-hebdo",
     "180 jours documentés"], PERF_LESSONS.hofII),
  perfEp("Recovery Pro Year", "12 mois de récupération athlète : sauna 3×/sem + massage 1×/mois + sommeil 8h+",
    ["Setup récupération complet",
     "Budget / agenda alloués",
     "Tracker chaque session récup",
     "Bilans HRV mensuels",
     "Doc 12 mois récupération"], PERF_LESSONS.hofII),
  perfEp("Longevity Protocol", "12 mois sur protocole longévité personnalisé (nutrition + exercice + supplémentation)",
    ["Recherche personnelle + médecin",
     "Bilan sanguin baseline",
     "Protocole écrit 12 mois",
     "Tracker quotidien complet",
     "Bilan final + plan suite"], PERF_LESSONS.hofII),

  // ── HOF I (146-150) — Apex absolu ──
  perfEp("The Health Legend Year", "12 mois où tu deviens un exemple de santé pour ton entourage proche",
    ["Définir 'exemple de santé' pour toi",
     "Programmation annuelle complète",
     "Tracker quotidien total",
     "3 personnes inspirées documentées",
     "Doc complet 12 mois"], PERF_LESSONS.hofI),
  perfEp("Bloodwork Top 1%", "Bilan sanguin dans le top 1% de ton âge (marqueurs vitaux optimaux)",
    ["Bilan complet baseline",
     "Identifier marqueurs à améliorer",
     "Protocole 12 mois",
     "Suivi trimestriel",
     "Bilan final top 1%"], PERF_LESSONS.hofI),
  perfEp("Total Transformation", "Photos + biologie + perf avant/après 12 mois — transformation visible et mesurable",
    ["Baseline complète (photos, biologie, perf)",
     "Programmation 12 mois holistique",
     "Suivis mensuels documentés",
     "Photos finales 12 mois",
     "Comparatif complet publié (toi-même au moins)"], PERF_LESSONS.hofI),
  perfEp("Teach Someone Else", "Transformer la santé d'une personne proche en 6 mois",
    ["Choisir la personne (consentement)",
     "Programmer son plan personnalisé",
     "Suivi hebdo de sa progression",
     "Bilans mensuels avec elle",
     "Transformation finale documentée"], PERF_LESSONS.hofI),
  perfEp("The Engine Legacy", "Document final 'comment j'ai transformé mon corps en 5 ans' — tes protocoles validés",
    ["Compilation tes apprentissages 5 ans",
     "Protocoles validés par expérience",
     "Erreurs et corrections documentées",
     "Plan transmission (article, vidéo, livre)",
     "Publication / partage final"], PERF_LESSONS.hofI),
];
const ENGINE_EPS = buildMambaRealmHybrid(ENGINE_SESSIONS, ENGINE_LESSONS, ENGINE_PERF);

// ── Hustle (Fortune) ──
const HUSTLE_SESSIONS = [
  { name: "Cash Audit",
    tasks: [
      { tpl: (v) => `Suivre toutes dépenses ${v} jours`, base: 7 },
      { tpl: (v) => `Identifier ${v} fuites mensuelles`, base: 3 },
      { tpl: (v) => `Renégocier ${v} abonnements ou factures`, base: 1 },
      { tpl: (v) => `Économiser ${v} € le mois en cours`, base: 50 },
    ] },
  { name: "Build the Reserve",
    tasks: [
      { tpl: (v) => `Mettre ${v} € sur livret`, base: 50 },
      { tpl: (v) => `Tenir le budget ${v} jours sans dépasser`, base: 7 },
      { tpl: (v) => `Calculer fonds d'urgence sur ${v} mois`, base: 3 },
      { tpl: (v) => `Lister ${v} dépenses inutiles à éliminer`, base: 5 },
    ] },
  { name: "Invest Like a Pro",
    tasks: [
      { tpl: (v) => `Investir ${v} € dans un ETF mondial`, base: 50 },
      { tpl: (v) => `Lire ${v} pages sur l'investissement`, base: 20 },
      { tpl: (v) => `Comparer ${v} brokers ou enveloppes`, base: 2 },
      { tpl: (v) => `Mettre en place ${v} DCA automatiques`, base: 1 },
    ] },
  { name: "Income Hustle",
    tasks: [
      { tpl: (v) => `Identifier ${v} sources de revenu potentiel`, base: 3 },
      { tpl: (v) => `Travailler sur side hustle ${v} heures`, base: 2 },
      { tpl: (v) => `Lire ${v} business books / articles`, base: 1 },
      { tpl: (v) => `Networking : ${v} contacts pro ce mois`, base: 2 },
    ] },
  { name: "Plan Strategique",
    tasks: [
      { tpl: (v) => `Écrire plan financier ${v} an(s)`, base: 1 },
      { tpl: (v) => `Définir ${v} objectifs chiffrés`, base: 3 },
      { tpl: (v) => `Calculer net worth ${v} fois ce mois`, base: 1 },
      { tpl: (v) => `Revue mensuelle ${v} fois consécutives`, base: 1 },
    ] },
];
const HUSTLE_LESSONS = Array.from({ length: 30 }, (_, i) => {
  const intros = [
    "L'argent ne change pas qui tu es. Il amplifie.",
    "Pay yourself first. Avant les factures. Avant tout.",
    "Tu ne deviens pas riche en dépensant moins. Tu deviens riche en gagnant plus ET en dépensant moins.",
    "Le temps est ton seul vrai atout. L'argent achète juste le temps des autres.",
    "Compound interest is the 8th wonder of the world. Use it or be used by it.",
  ];
  const pointsArr = [
    ["Trace chaque euro pendant 90 jours", "Tu connais ton budget mieux que ta partenaire", "Suivi = contrôle"],
    ["Fonds d'urgence : 6 mois minimum", "Sur livret accessible, pas en bourse", "Sans coussin, pas d'investissement"],
    ["DCA mensuel automatique sur ETF mondial", "Le temps fait 90% du travail", "Ignore les news, regarde les décennies"],
    ["1 revenu = 1 risque", "Side hustle = liberté future", "Skill > diplôme à 30 ans"],
    ["Plan écrit = plan suivi", "Sans objectifs chiffrés tu erres", "Revue mensuelle obligatoire"],
  ];
  return L(intros[i % 5], pointsArr[i % 5], KQ(i));
});
// 75 PERFORMANCES — accomplissements financiers concrets
const HUSTLE_PERF = [
  // ── All-Star V (76-80) ──
  perfEp("Emergency Fund 3 Months", "Atteindre 3 mois de dépenses en fonds d'urgence sur livret",
    ["Calculer tes 3 mois de dépenses précisément",
     "Ouvrir livret dédié si pas fait",
     "Virement automatique mensuel défini",
     "Tracker progression hebdo",
     "Atteindre l'objectif"], PERF_LESSONS.allstarV),
  perfEp("First ETF Investment", "Investir ton premier 500€ dans un ETF mondial",
    ["Recherche brokers (Boursorama, Trade Republic...)",
     "Ouvrir PEA ou compte titres",
     "Comprendre 3 ETF mondiaux (CW8, IWDA, VWCE)",
     "Choisir TON ETF avec raisons écrites",
     "Premier ordre passé"], PERF_LESSONS.allstarV),
  perfEp("60-Day Budget Lock", "Tenir un budget strict 60 jours sans dépasser une seule catégorie",
    ["Méthode budgétaire choisie (50/30/20 ou autre)",
     "Catégories définies + montants",
     "Tracker quotidien obligatoire",
     "Bilans hebdo",
     "60 jours validés sans dépassement"], PERF_LESSONS.allstarV),
  perfEp("Income Audit", "Documenter et optimiser tes 12 sources de revenus / sorties principales",
    ["Lister toutes les sources de revenu",
     "Lister tous les postes de dépense > 50€/mois",
     "Identifier 5 fuites mensuelles",
     "Renégocier 3 contrats (assurance, télécom, énergie)",
     "Économies réalisées chiffrées"], PERF_LESSONS.allstarV),
  perfEp("Net Worth First", "Calculer ton net worth complet pour la première fois + plan 6 mois",
    ["Lister tous tes actifs (comptes, biens)",
     "Lister toutes tes dettes",
     "Calculer net worth précis",
     "Définir objectif 6 mois",
     "Plan d'action écrit"], PERF_LESSONS.allstarV),

  // ── All-Star IV (81-85) ──
  perfEp("DCA Started", "Mettre en place DCA automatique mensuel sur ETF (3 mois validés)",
    ["Montant mensuel défini",
     "Virement automatique configuré",
     "1er mois exécuté",
     "2ème mois sans toucher",
     "3 mois validés avec versements"], PERF_LESSONS.allstarIV),
  perfEp("Save 20% Rate", "Atteindre 20% d'épargne sur tes revenus mensuels pendant 3 mois",
    ["Calculer ton taux d'épargne actuel",
     "Identifier 3 dépenses à couper",
     "Plan progression vers 20%",
     "1er mois à 20%",
     "3 mois consécutifs à 20%+"], PERF_LESSONS.allstarIV),
  perfEp("Side Income 100€", "Générer 100€ de revenu side hustle / extra sur 1 mois",
    ["Identifier 3 idées side hustle",
     "Choisir UNE et la lancer",
     "Premier euro gagné",
     "10 clients/ventes/heures",
     "100€ atteints"], PERF_LESSONS.allstarIV),
  perfEp("3 Books Finance", "Lire 3 livres de référence sur finance perso (avec notes)",
    ["Liste 3 livres validés (Père riche/pauvre, Bogle, etc.)",
     "Livre 1 fini avec notes",
     "Livre 2 fini avec notes",
     "Livre 3 fini avec notes",
     "Synthèse personnelle écrite"], PERF_LESSONS.allstarIV),
  perfEp("Tax Optimized", "Optimiser ta fiscalité (PEA, AV, PER selon situation) — 1 enveloppe ouverte",
    ["Étudier 3 enveloppes selon ta situation",
     "Choisir LA plus pertinente",
     "Ouvrir l'enveloppe",
     "Premier versement",
     "Plan d'utilisation 5 ans"], PERF_LESSONS.allstarIV),

  // ── All-Star III (86-90) ──
  perfEp("Emergency Fund 6 Months", "Atteindre 6 mois de dépenses en fonds d'urgence",
    ["Recalculer 6 mois de dépenses",
     "Plan d'épargne accélérée 12 mois max",
     "Versements automatiques augmentés",
     "Bilans mensuels",
     "Objectif atteint"], PERF_LESSONS.allstarIII),
  perfEp("Side Income 500€/Month", "Générer 500€/mois en side hustle pendant 3 mois consécutifs",
    ["Side hustle validé (premier 100€)",
     "Plan scaling à 500€",
     "Premier mois à 500€",
     "Deuxième mois à 500€+",
     "Trois mois à 500€+"], PERF_LESSONS.allstarIII),
  perfEp("Allocation Pro", "Construire ton allocation cible (% par classe d'actif) — la mettre en œuvre",
    ["Étudier 3 modèles d'allocation",
     "Définir ton allocation cible écrite",
     "Calculer écart actuel",
     "Rééquilibrage progressif sur 3 mois",
     "Allocation finale alignée"], PERF_LESSONS.allstarIII),
  perfEp("Annual Review", "Faire ton premier bilan financier annuel complet écrit",
    ["Compiler chiffres 12 mois",
     "Net worth début/fin année",
     "Revenus / dépenses / épargne",
     "Performance des investissements",
     "3 résolutions pour année suivante"], PERF_LESSONS.allstarIII),
  perfEp("Insurance Audit", "Auditer toutes tes assurances + optimiser (3 minimum renégociées)",
    ["Lister toutes assurances actuelles",
     "Identifier sur-couvertures et trous",
     "Devis comparatifs sur 3 contrats",
     "Renégociation / résiliation 3 contrats",
     "Économies annuelles chiffrées"], PERF_LESSONS.allstarIII),

  // ── All-Star II (91-95) ──
  perfEp("10K Savings Milestone", "Atteindre 10 000€ d'épargne / investissement total",
    ["Net worth investissable actuel",
     "Plan détaillé 12 mois pour atteindre",
     "Versements augmentés",
     "Bilan trimestriel",
     "10K atteints documentés"], PERF_LESSONS.allstarII),
  perfEp("Real Estate Studied", "Étudier sérieusement l'investissement immobilier (locatif ou résidence)",
    ["Lire 2 livres référence",
     "10 simulations financières détaillées",
     "Visiter 5 biens (sans acheter)",
     "Comprendre fiscalité locative",
     "Décision écrite : oui/non/quand"], PERF_LESSONS.allstarII),
  perfEp("Side Income 1K/Month", "Générer 1000€/mois en side income pendant 3 mois consécutifs",
    ["Plan scaling depuis 500€",
     "1er mois à 1000€",
     "2ème mois à 1000€+",
     "3 mois à 1000€+",
     "Bilan ROI temps investi"], PERF_LESSONS.allstarII),
  perfEp("Investment Plan 5Y", "Écrire ton plan d'investissement à 5 ans (objectifs chiffrés + allocation)",
    ["Vision à 5 ans écrite",
     "Objectifs chiffrés (patrimoine, revenus)",
     "Allocation cible",
     "Plan versements mensuels",
     "Plan B en cas d'aléa"], PERF_LESSONS.allstarII),
  perfEp("Debt Free", "Éliminer toutes tes dettes hors immobilier (consommation, crédit auto, etc.)",
    ["Lister toutes les dettes",
     "Plan remboursement priorisé (avalanche/snowball)",
     "Augmenter versements",
     "Première dette soldée",
     "Toutes dettes hors immo à zéro"], PERF_LESSONS.allstarII),

  // ── All-Star I (96-100) ──
  perfEp("25K Net Worth", "Atteindre 25 000€ de net worth investissable",
    ["Net worth actuel calculé",
     "Plan 12-18 mois pour atteindre",
     "Optimisation revenus + dépenses",
     "Bilans trimestriels",
     "25K atteints documentés"], PERF_LESSONS.allstarI),
  perfEp("Multiple Income Streams", "Avoir 3 sources de revenus actives simultanément (salaire + 2 side)",
    ["Source 1 : salaire stable",
     "Source 2 : side hustle 500€+/mois",
     "Source 3 : nouvelle activité lancée",
     "3 sources actives 3 mois consécutifs",
     "Bilan revenus diversifiés"], PERF_LESSONS.allstarI),
  perfEp("Wealth Books 10", "Lire 10 livres sur la création de richesse avec notes et application",
    ["Liste 10 livres validés",
     "5 livres finis avec notes",
     "8 livres finis avec notes",
     "10 livres finis",
     "Application concrète de 3 idées clés"], PERF_LESSONS.allstarI),
  perfEp("Money Mastery Test", "Démontrer maîtrise : budget + épargne + invest + sidehustle tous opérationnels 6 mois",
    ["Système budget tenu 6 mois",
     "Épargne 20%+ 6 mois",
     "Invest mensuel automatique 6 mois",
     "Side income récurrent 6 mois",
     "Bilan complet 6 mois"], PERF_LESSONS.allstarI),
  perfEp("The All-Star Money Test", "Reproduire tes 3 meilleurs résultats financiers + 1 nouveau record en 6 mois",
    ["Identifier tes 3 records (épargne, invest, side)",
     "Plan reproduction + amélioration",
     "Exécution 6 mois",
     "Bilan : reproductibilité validée",
     "Nouveau record établi"], PERF_LESSONS.allstarI),

  // ── MVP V (101-105) ──
  perfEp("50K Net Worth", "Atteindre 50 000€ de net worth investissable",
    ["Plan détaillé 18-24 mois",
     "Optimisation totale revenus/dépenses",
     "Investissements mensuels maximisés",
     "Bilans trimestriels",
     "50K atteints documentés"], PERF_LESSONS.mvpV),
  perfEp("Real Estate Buy", "Acheter ton premier bien (locatif ou résidence) après analyse complète",
    ["100 biens visités virtuellement",
     "10 visites physiques",
     "3 simulations financières complètes",
     "Offre acceptée",
     "Acte signé"], PERF_LESSONS.mvpV),
  perfEp("Business Launched", "Lancer une vraie petite entreprise (auto-entreprise ou plus)",
    ["Plan business écrit",
     "Statut juridique choisi + déclaré",
     "Premier client / vente",
     "10 premiers clients / ventes",
     "3 mois d'activité documentés"], PERF_LESSONS.mvpV),
  perfEp("12-Month DCA Streak", "12 mois consécutifs de DCA sans une seule interruption",
    ["Setup automatisation",
     "3 mois validés",
     "6 mois validés",
     "9 mois validés",
     "12 mois validés sans skip"], PERF_LESSONS.mvpV),
  perfEp("Side Income 2K/Month", "Générer 2000€/mois en side income (3 mois consécutifs)",
    ["Scaling depuis 1K/mois",
     "1er mois à 2K",
     "2ème mois à 2K+",
     "3 mois consécutifs à 2K+",
     "Bilan ROI complet"], PERF_LESSONS.mvpV),

  // ── MVP IV (106-110) ──
  perfEp("Tax Optimization Pro", "Optimisation fiscale complète documentée (gains chiffrés)",
    ["Bilan fiscalité actuelle",
     "Identifier 5 leviers d'optimisation",
     "Mettre en œuvre les 3 prioritaires",
     "Économies fiscales chiffrées sur 1 an",
     "Doc pour reproduction future"], PERF_LESSONS.mvpIV),
  perfEp("Investment Education", "Suivre une formation finance/invest reconnue + appliquer",
    ["Choisir formation (livre certifié, cours, AMF)",
     "Compléter 100% de la formation",
     "Test final / certification si possible",
     "Application des 3 enseignements clés",
     "Doc des apprentissages"], PERF_LESSONS.mvpIV),
  perfEp("Diversified Portfolio", "Portfolio diversifié sur 4+ classes d'actifs (actions, obligations, immo, cash)",
    ["Allocation cible définie 4+ classes",
     "Plan d'équilibrage 6 mois",
     "Premier équilibrage",
     "Toutes classes représentées",
     "Allocation alignée maintenue 3 mois"], PERF_LESSONS.mvpIV),
  perfEp("Estate Plan Started", "Premier plan de transmission / succession écrit (testament olographe, désignations)",
    ["Recherche juridique perso",
     "Testament olographe rédigé",
     "Bénéficiaires désignés (AV, PER)",
     "Documents sécurisés (notaire optionnel)",
     "Plan revisité 1 fois/an noté"], PERF_LESSONS.mvpIV),
  perfEp("Negotiation Master", "Négocier 5 contrats / salaires en 6 mois (chiffrer gains)",
    ["Identifier les 5 négociations possibles",
     "Préparer chaque dossier",
     "5 négociations menées",
     "Gains totaux chiffrés",
     "Doc des techniques qui marchent"], PERF_LESSONS.mvpIV),

  // ── MVP III (111-115) ──
  perfEp("Property Cash Flow", "Premier bien locatif qui génère cash flow positif",
    ["Bien locatif acquis (HoF V précédent)",
     "Locataire installé",
     "1er mois loyer encaissé",
     "Charges + emprunts < loyer",
     "3 mois cash flow positif"], PERF_LESSONS.mvpIII),
  perfEp("Business Profitable", "Business side qui dépasse 50% du salaire principal",
    ["Business lancé et structuré",
     "Plan scaling défini",
     "1er mois à 50% salaire",
     "3 mois consécutifs à 50%+",
     "Bilan rentabilité chiffrée"], PERF_LESSONS.mvpIII),
  perfEp("Stock Analysis", "Analyser et investir dans 5 actions individuelles (avec thèse écrite chaque fois)",
    ["Méthodologie d'analyse choisie",
     "5 thèses d'investissement écrites",
     "5 positions ouvertes",
     "Suivi trimestriel des thèses",
     "Bilan performance vs ETF référence"], PERF_LESSONS.mvpIII),
  perfEp("Passive Income 500€", "500€/mois de revenus passifs (dividendes, locatif net, royalties)",
    ["Lister sources passives potentielles",
     "Choisir 2 voies prioritaires",
     "Mise en place",
     "1er mois à 500€ passifs",
     "3 mois consécutifs"], PERF_LESSONS.mvpIII),
  perfEp("Money Coach", "Former 1 personne à ta méthode financière sur 3 mois",
    ["Choisir la personne",
     "Définir le programme",
     "Sessions hebdomadaires",
     "Suivi de SES progrès",
     "Bilan transformation 3 mois"], PERF_LESSONS.mvpIII),

  // ── MVP II (116-120) ──
  perfEp("100K Net Worth", "Atteindre 100 000€ de net worth investissable",
    ["Plan 24-36 mois détaillé",
     "Tous leviers activés",
     "Bilans trimestriels",
     "Milestone 75K passé",
     "100K atteints documentés"], PERF_LESSONS.mvpII),
  perfEp("Side Hustle 3K/Month", "3000€/mois en side hustle pendant 6 mois consécutifs",
    ["Scaling depuis 2K",
     "1er mois 3K",
     "3 mois consécutifs 3K+",
     "6 mois consécutifs",
     "Plan transition possible"], PERF_LESSONS.mvpII),
  perfEp("Investment Property 2", "2ème bien locatif acquis avec cash flow positif",
    ["1er bien rentable validé",
     "Capacité emprunt validée",
     "Recherche 50+ biens",
     "Acquisition 2ème bien",
     "2 biens cash flow positifs"], PERF_LESSONS.mvpII),
  perfEp("Financial Independence Calc", "Calculer ton FI number et atteindre 25% du chemin",
    ["FI number calculé (25× dépenses)",
     "% actuel du FI",
     "Plan vers 25%",
     "25% atteint",
     "Doc chemin 5 ans projeté"], PERF_LESSONS.mvpII),
  perfEp("Generosity Started", "Donner 5% de tes revenus à des causes pendant 12 mois",
    ["Identifier 3 causes alignées",
     "Plan donation mensuelle",
     "1er mois exécuté",
     "6 mois consécutifs",
     "12 mois validés + bilan impact"], PERF_LESSONS.mvpII),

  // ── MVP I (121-125) ──
  perfEp("250K Net Worth", "Atteindre 250 000€ de net worth investissable",
    ["Plan 36-60 mois écrit",
     "Tous leviers à 100%",
     "Bilans semestriels documentés",
     "Milestones 150K, 200K passés",
     "250K atteints"], PERF_LESSONS.mvpI),
  perfEp("Plan 10 Years Written", "Plan financier détaillé sur 10 ans, écrit et exécutable",
    ["Vision à 10 ans (patrimoine, lifestyle)",
     "Étapes 1, 3, 5, 7, 10 ans",
     "Allocation par étape",
     "Plans B et C",
     "Doc complet final"], PERF_LESSONS.mvpI),
  perfEp("Passive Income 1500€/Month", "1500€/mois de revenus passifs sur 6 mois consécutifs",
    ["Sources passives diversifiées",
     "Plan scaling depuis 500€",
     "1er mois 1500€",
     "3 mois consécutifs",
     "6 mois consécutifs"], PERF_LESSONS.mvpI),
  perfEp("Business 50K Revenue", "Business side générant 50K€ de revenus annuels",
    ["Plan business mise à l'échelle",
     "10K€ revenus annuels",
     "25K€ revenus annuels",
     "50K€ atteints sur 12 mois",
     "Doc business profitable"], PERF_LESSONS.mvpI),
  perfEp("The MVP Money Test", "Démontrer maîtrise : 250K net worth + 1500€ passif + business 50K + plan 10Y",
    ["Vérification net worth ≥ 250K",
     "Vérification passif ≥ 1500€/mois 6 mois",
     "Vérification business ≥ 50K/an",
     "Plan 10Y exécutable confirmé",
     "Doc complet MVP atteint"], PERF_LESSONS.mvpI),

  // ── HOF V (126-130) — Performances "défi de vie" ──
  perfEp("500K Net Worth", "Atteindre 500 000€ de net worth investissable",
    ["Plan 5-7 ans depuis 250K",
     "Optimisations maximales",
     "Bilans trimestriels",
     "Milestones 350K, 425K",
     "500K atteints documentés"], PERF_LESSONS.hofV),
  perfEp("Real Estate Portfolio", "5 biens locatifs avec cash flow positif total",
    ["2 biens (MVP)",
     "3ème bien acquis cash flow positif",
     "4ème bien acquis cash flow positif",
     "5ème bien acquis cash flow positif",
     "Portfolio 5 biens documenté"], PERF_LESSONS.hofV),
  perfEp("Passive Income 3K€/Month", "3000€/mois de revenus passifs sur 12 mois consécutifs",
    ["Plan scaling depuis 1500€",
     "1er mois à 3000€",
     "6 mois consécutifs",
     "12 mois consécutifs",
     "Doc sources diversifiées"], PERF_LESSONS.hofV),
  perfEp("Business 200K€/Year", "Business générant 200K€ de revenus annuels",
    ["Plan scaling depuis 50K",
     "100K atteints sur 12 mois",
     "150K atteints sur 12 mois",
     "200K atteints sur 12 mois",
     "Business mature documenté"], PERF_LESSONS.hofV),
  perfEp("Mentor Established", "Mentorer 5 personnes vers leur indépendance financière (suivi 1 an chacune)",
    ["Définir programme mentoring",
     "5 mentorés sélectionnés",
     "Sessions mensuelles avec chacun",
     "Suivi 12 mois complets",
     "Bilans transformations + témoignages"], PERF_LESSONS.hofV),

  // ── HOF IV (131-135) ──
  perfEp("Financial Independence 50%", "Atteindre 50% du chemin vers ton FI Number",
    ["FI Number recalculé",
     "% actuel mesuré",
     "Plan accélération",
     "Bilans trimestriels",
     "50% atteints"], PERF_LESSONS.hofIV),
  perfEp("Wealth Manager Personal", "Avoir un wealth manager / conseil patrimonial qui te suit (signe de patrimoine)",
    ["Recherche 5 conseillers patrimoniaux",
     "Entretiens avec 3",
     "Choix d'un partenaire",
     "Stratégie patrimoniale écrite ensemble",
     "Suivi 12 mois validé"], PERF_LESSONS.hofIV),
  perfEp("International Diversification", "Patrimoine diversifié internationalement (3 pays minimum, dont compte hors France)",
    ["Recherche juridique / fiscale",
     "Compte étranger ouvert (sérieux)",
     "Investissements internationaux",
     "Allocation 3 zones géo",
     "Doc complet sécurisé"], PERF_LESSONS.hofIV),
  perfEp("Generosity Major", "Donner 10% de tes revenus à des causes pendant 24 mois",
    ["3 causes alignées validées",
     "Plan donation mensuelle 10%",
     "12 mois validés",
     "24 mois validés",
     "Bilan impact + transformation perso"], PERF_LESSONS.hofIV),
  perfEp("Tax Heaven Optimized", "Structure fiscale optimale et légale (holding, SCI, etc.) en place",
    ["Conseil fiscal validé par expert",
     "Structure choisie selon situation",
     "Création / mise en place",
     "Optimisation chiffrée sur 12 mois",
     "Doc structure pérenne"], PERF_LESSONS.hofIV),

  // ── HOF III (136-140) ──
  perfEp("1M€ Net Worth", "Atteindre 1 000 000€ de net worth (le millionnaire)",
    ["Plan 5-10 ans depuis 500K",
     "Tous leviers maximisés",
     "Bilans trimestriels",
     "Milestones 750K, 900K",
     "1M€ atteint documenté"], PERF_LESSONS.hofIII),
  perfEp("Financial Independence Reached", "Atteindre ton FI Number — choisir de continuer ou s'arrêter",
    ["FI Number atteint validé",
     "Décision : retraite ou continuer ?",
     "Plan vie post-FI écrit",
     "Premier mois 'libre'",
     "Doc choix + raisons"], PERF_LESSONS.hofIII),
  perfEp("Business Sold or Scaled", "Vendre ton business avec plus-value OU le scaler à 1M€/an de revenus",
    ["Décision : vente ou scale",
     "Plan exécution",
     "Étapes intermédiaires",
     "Réalisation finale",
     "Doc complet processus"], PERF_LESSONS.hofIII),
  perfEp("10 Properties Portfolio", "10 biens locatifs avec cash flow positif total",
    ["5 biens validés (HoF V)",
     "6ème, 7ème, 8ème biens acquis",
     "9ème bien acquis",
     "10ème bien acquis",
     "Portfolio 10 biens documenté"], PERF_LESSONS.hofIII),
  perfEp("Passive Income 5K€/Month", "5000€/mois de revenus passifs sur 12 mois consécutifs",
    ["Plan scaling depuis 3K",
     "1er mois 5K",
     "6 mois consécutifs",
     "12 mois consécutifs",
     "Sources diversifiées documentées"], PERF_LESSONS.hofIII),

  // ── HOF II (141-145) — Maîtrise totale ──
  perfEp("Generational Wealth Plan", "Plan de transmission de patrimoine sur 3 générations écrit et activé",
    ["Vision 3 générations",
     "Structures juridiques (holding, SCI, donations)",
     "Documents notariés",
     "Discussions familiales",
     "Plan exécution démarrée"], PERF_LESSONS.hofII),
  perfEp("Multiple Businesses", "3 entreprises rentables simultanément actives",
    ["Business 1 rentable",
     "Business 2 lancé et rentable",
     "Business 3 lancé et rentable",
     "3 entreprises actives 12 mois",
     "Doc structure de holding"], PERF_LESSONS.hofII),
  perfEp("Charity Foundation", "Créer ou diriger une fondation / association d'aide",
    ["Cause identifiée",
     "Structure juridique créée",
     "Financement initial",
     "Premier projet réalisé",
     "Bilan impact 12 mois"], PERF_LESSONS.hofII),
  perfEp("Wealth Education", "Former 50 personnes à la liberté financière (cours, livre, vidéos)",
    ["Format choisi (cours, livre, YouTube...)",
     "10 premières personnes formées",
     "25 personnes formées",
     "50 personnes formées",
     "Témoignages + transformation"], PERF_LESSONS.hofII),
  perfEp("Asset Protection", "Patrimoine protégé juridiquement (holding, assurances, juridique international)",
    ["Audit risques patrimoniaux",
     "Mise en place protections juridiques",
     "Assurances optimisées",
     "Doc complet validé par avocat",
     "Plan révision annuelle"], PERF_LESSONS.hofII),

  // ── HOF I (146-150) — Apex absolu ──
  perfEp("2M€ Net Worth", "Atteindre 2 000 000€ de net worth (very wealthy zone)",
    ["Plan 5-10 ans depuis 1M",
     "Stratégies de croissance avancées",
     "Bilans semestriels",
     "Milestones 1.5M",
     "2M€ atteints"], PERF_LESSONS.hofI),
  perfEp("Family Office Setup", "Structure family office (gestion patrimoine famille, fiscalité, succession)",
    ["Conseillers réunis (avocat, fiscaliste, banquier)",
     "Stratégie patrimoniale écrite",
     "Structures juridiques en place",
     "Première année opérationnelle",
     "Doc complet familial"], PERF_LESSONS.hofI),
  perfEp("Philanthropy Major", "Donation majeure à une cause (>50K€ ou équivalent en temps/expertise)",
    ["Cause profondément alignée",
     "Engagement écrit",
     "Donation effectuée",
     "Suivi impact mesurable",
     "Bilan transformation + doc"], PERF_LESSONS.hofI),
  perfEp("Legacy Documented", "Livre / documentaire / formation complète sur ton parcours financier publié",
    ["Format choisi (livre, vidéo, formation)",
     "Plan de contenu détaillé",
     "Réalisation complète",
     "Publication / lancement",
     "1000 personnes touchées documenté"], PERF_LESSONS.hofI),
  perfEp("The Hustle Legacy", "Ton plan financier est devenu transmissible et inspirant pour 100+ personnes",
    ["Méthode codifiée écrite",
     "10 témoignages premiers utilisateurs",
     "50 témoignages",
     "100 personnes impactées documentées",
     "Doc final + transmission long terme"], PERF_LESSONS.hofI),
];
const HUSTLE_EPS = buildMambaRealmHybrid(HUSTLE_SESSIONS, HUSTLE_LESSONS, HUSTLE_PERF);

// ── Mind (Esprit) ──
const MIND_SESSIONS = [
  { name: "Reading Block",
    tasks: [
      { tpl: (v) => `Lire ${v} pages aujourd'hui`, base: 20 },
      { tpl: (v) => `Prendre ${v} notes sur la lecture`, base: 3 },
      { tpl: (v) => `Résumer le chapitre en ${v} phrases`, base: 3 },
      { tpl: (v) => `Lire pendant ${v} min sans interruption`, base: 30 },
    ] },
  { name: "Mind Reps",
    tasks: [
      { tpl: (v) => `Méditer ${v} minutes`, base: 10 },
      { tpl: (v) => `${v} min de respiration consciente`, base: 5 },
      { tpl: (v) => `Méditation marchée ${v} min`, base: 10 },
      { tpl: (v) => `Méditer ${v} jours d'affilée`, base: 3 },
    ] },
  { name: "Journal Pro",
    tasks: [
      { tpl: (v) => `Écrire ${v} pages morning pages`, base: 1 },
      { tpl: (v) => `Tenir journal ${v} jours d'affilée`, base: 3 },
      { tpl: (v) => `Noter ${v} gratitudes / jour`, base: 3 },
      { tpl: (v) => `Relire ${v} entrées passées et tirer leçon`, base: 5 },
    ] },
  { name: "Skill Acquisition",
    tasks: [
      { tpl: (v) => `${v} heures sur une nouvelle compétence`, base: 1 },
      { tpl: (v) => `${v} exercices pratiques de la compétence`, base: 5 },
      { tpl: (v) => `Enseigner la compétence à ${v} personnes`, base: 1 },
      { tpl: (v) => `Tester la compétence en réel ${v} fois`, base: 1 },
    ] },
  { name: "Deep Focus",
    tasks: [
      { tpl: (v) => `${v} session(s) de deep work 90 min`, base: 1 },
      { tpl: (v) => `Pomodoro x${v} sans interruption`, base: 4 },
      { tpl: (v) => `${v} jours sans réseaux sociaux`, base: 1 },
      { tpl: (v) => `${v} heures de focus pur (mode avion)`, base: 2 },
    ] },
];
const MIND_LESSONS = Array.from({ length: 30 }, (_, i) => {
  const intros = [
    "Le cerveau est un muscle. Entraîne-le ou il s'atrophie.",
    "Méditer n'est pas pour les hippies. C'est pour les performers.",
    "Lire 50 livres / an = top 1% mondial. Choisis ton camp.",
    "Le focus est rare. Donc précieux. Donc rentable.",
    "Tu te transformes par ce que tu lis, médites, écris. Choisis bien.",
  ];
  const pointsArr = [
    ["Lecture quotidienne sacrée", "Notes obligatoires sinon oubli", "Tu deviens ce que tu lis"],
    ["10 min / jour minimum", "Pas pour 'se détendre' — pour s'entraîner", "Mesurable par IRM en 8 semaines"],
    ["Écrire = penser clairement", "Journal de décisions = arme secrète", "Relire passé = voir patterns"],
    ["Skill > diplôme", "10 000h pour la maîtrise — commence aujourd'hui", "Enseigner = tester sa compréhension"],
    ["Deep work 2-4h / jour = différence entre médiocrité et excellence", "Pas de réseaux sociaux = -50% anxiété", "Mode avion = ton meilleur ami"],
  ];
  return L(intros[i % 5], pointsArr[i % 5], KQ(i));
});
// 75 PERFORMANCES — accomplissements intellectuels mesurables
const MIND_PERF = [
  // ── All-Star V (76-80) ──
  perfEp("First 10 Books", "Lire 10 livres dans un domaine choisi avec notes complètes",
    ["Choisir LE domaine (croissance perso, philo, métier...)",
     "Liste 10 livres référence du domaine",
     "5 livres finis avec notes",
     "8 livres finis avec notes",
     "10 livres + synthèse personnelle"], PERF_LESSONS.allstarV),
  perfEp("Meditation Streak 60", "60 jours consécutifs de méditation 20 min minimum",
    ["Choisir technique (Vipassana, MBSR, etc.)",
     "Heure fixe quotidienne",
     "30 jours validés",
     "60 jours validés",
     "Bilan changements"], PERF_LESSONS.allstarV),
  perfEp("Skill From Zero", "Apprendre une nouvelle compétence depuis zéro pendant 60 jours (1h/jour)",
    ["Choisir UNE compétence (langue, musique, code, dessin)",
     "Plan d'apprentissage structuré",
     "30 jours quotidiens validés",
     "60 jours quotidiens validés",
     "Démonstration de la compétence"], PERF_LESSONS.allstarV),
  perfEp("Morning Pages 60", "60 jours de morning pages (3 pages écrites au réveil)",
    ["Setup carnet dédié",
     "Heure fixe matinale",
     "30 jours validés",
     "60 jours validés",
     "Relire et extraire 10 insights"], PERF_LESSONS.allstarV),
  perfEp("Deep Work 100h", "100 heures cumulées de deep work (sessions 90+ min sans interruption)",
    ["Définir TON deep work (sujet/projet)",
     "Bloquer créneaux fixes",
     "25h cumulées",
     "50h cumulées",
     "100h cumulées documentées"], PERF_LESSONS.allstarV),

  // ── All-Star IV (81-85) ──
  perfEp("Public Talk First", "Donner une présentation publique de 20 min sur un sujet maîtrisé",
    ["Sujet choisi profondément maîtrisé",
     "Plan + slides + script",
     "10 répétitions filmées",
     "Audience trouvée (5+ personnes)",
     "Présentation donnée + feedback"], PERF_LESSONS.allstarIV),
  perfEp("Article Published", "Publier un article de 1500+ mots quelque part (blog, LinkedIn, médium)",
    ["Sujet choisi",
     "Recherche + plan détaillé",
     "Premier draft (1500+ mots)",
     "3 révisions",
     "Publication + partage"], PERF_LESSONS.allstarIV),
  perfEp("Language Conversation", "Tenir une conversation de 30 min dans une langue apprise (niveau B1 atteint)",
    ["Langue choisie + ressource méthode",
     "Vocabulaire base maîtrisé",
     "Compréhension orale 80%",
     "5 conversations 15 min réussies",
     "1 conversation 30 min réussie"], PERF_LESSONS.allstarIV),
  perfEp("Journal Reflection", "90 jours de journal quotidien + relecture mensuelle avec 10 insights extraits",
    ["Format journal défini (3 lignes minimum)",
     "30 jours validés",
     "60 jours validés",
     "90 jours validés",
     "10 insights extraits documentés"], PERF_LESSONS.allstarIV),
  perfEp("Course Completed", "Compléter une formation en ligne reconnue (Coursera, Udemy) avec certificat",
    ["Choisir formation alignée objectifs",
     "Engagement temps planifié",
     "50% complété",
     "100% complété",
     "Certificat obtenu + application pratique"], PERF_LESSONS.allstarIV),

  // ── All-Star III (86-90) ──
  perfEp("Skill Demonstrated", "Démontrer publiquement la compétence apprise (vidéo, performance, projet)",
    ["Compétence solidifiée",
     "Format de démonstration choisi",
     "Préparation + répétitions",
     "Réalisation finale enregistrée",
     "Publication + feedback recueilli"], PERF_LESSONS.allstarIII),
  perfEp("Mind Reading 20", "Lire 20 livres dans l'année sur 3 domaines différents",
    ["3 domaines choisis",
     "10 livres lus",
     "15 livres lus",
     "20 livres lus",
     "Synthèses par domaine"], PERF_LESSONS.allstarIII),
  perfEp("Daily Pages 100", "100 jours consécutifs d'écriture (3 pages min)",
    ["Routine matinale stricte",
     "30 jours validés",
     "60 jours validés",
     "100 jours validés",
     "100 jours de pages archivées"], PERF_LESSONS.allstarIII),
  perfEp("Memory Method", "Apprendre une méthode de mémoire (palais de mémoire) + mémoriser 50 éléments",
    ["Méthode étudiée (livre/cours)",
     "10 éléments mémorisés",
     "25 éléments mémorisés",
     "50 éléments mémorisés",
     "Test reproduction validée"], PERF_LESSONS.allstarIII),
  perfEp("Mentor Found", "Trouver un mentor + 5 sessions de mentorat sur 3 mois",
    ["Identifier 5 mentors potentiels",
     "1ère session obtenue",
     "3 sessions tenues",
     "5 sessions tenues",
     "Bilan + apprentissages documentés"], PERF_LESSONS.allstarIII),

  // ── All-Star II (91-95) ──
  perfEp("Course Created", "Créer un mini-cours sur ta compétence (5+ leçons enregistrées)",
    ["Plan du cours détaillé",
     "Script des 5 leçons",
     "Enregistrement leçons 1-2",
     "Toutes leçons enregistrées",
     "Cours publié quelque part"], PERF_LESSONS.allstarII),
  perfEp("Daily Read 90 Min", "90 jours consécutifs de lecture 90 min/jour",
    ["Créneau fixe bloqué",
     "30 jours validés",
     "60 jours validés",
     "90 jours validés",
     "Tracker pages cumulées"], PERF_LESSONS.allstarII),
  perfEp("Project Original", "Créer un projet original (article, vidéo, app, livre) qui dure 6 mois",
    ["Idée définie + plan",
     "Production en cours 2 mois",
     "Production en cours 4 mois",
     "Projet finalisé 6 mois",
     "Publication / partage"], PERF_LESSONS.allstarII),
  perfEp("Speak 3 Languages", "Tenir conversation B1 minimum dans 3 langues (dont 2 nouvelles)",
    ["Langue 1 (natale) maîtrisée",
     "Langue 2 niveau B1",
     "Langue 3 niveau B1",
     "Conversation 30 min dans chacune",
     "3 langues validées niveau B1+"], PERF_LESSONS.allstarII),
  perfEp("Knowledge Tree", "Construire ton 'arbre de connaissances' personnel (mind map d'expertise)",
    ["Sujets clés identifiés",
     "Branches principales définies",
     "Sous-branches détaillées",
     "Connections inter-domaines",
     "Mind map complète documentée"], PERF_LESSONS.allstarII),

  // ── All-Star I (96-100) ──
  perfEp("Master Skill 1Y", "1 an de pratique quotidienne d'une compétence — devenir intermédiaire avancé",
    ["Compétence choisie + niveau cible",
     "3 mois quotidiens validés",
     "6 mois quotidiens",
     "12 mois quotidiens validés",
     "Test final niveau B2/avancé"], PERF_LESSONS.allstarI),
  perfEp("Meditation 365", "365 jours consécutifs de méditation 15 min minimum",
    ["Engagement écrit",
     "100 jours validés",
     "200 jours validés",
     "300 jours validés",
     "365 jours validés"], PERF_LESSONS.allstarI),
  perfEp("Books 50", "Lire 50 livres en une année avec notes",
    ["Liste 50 livres équilibrée",
     "20 livres finis",
     "35 livres finis",
     "50 livres finis avec notes",
     "Bilan + 10 livres recommandés"], PERF_LESSONS.allstarI),
  perfEp("Knowledge Shared", "Enseigner ta compétence à 3 personnes différentes",
    ["3 apprenants identifiés",
     "Programme adapté à chacun",
     "Sessions régulières 3 mois",
     "Démonstration de leurs progrès",
     "Bilan transmission"], PERF_LESSONS.allstarI),
  perfEp("The All-Star Mind Test", "Démontrer maîtrise : 50 livres + méditation 365 + compétence intermédiaire + enseignement",
    ["Bilan 50 livres documenté",
     "Bilan méditation 365 jours",
     "Test compétence intermédiaire",
     "Témoignages élèves",
     "Doc complet All-Star Mind"], PERF_LESSONS.allstarI),

  // ── MVP V (101-105) ──
  perfEp("Master New Field", "Devenir compétent dans un domaine nouveau (60 livres + projets pratiques)",
    ["Domaine choisi + objectifs",
     "20 livres lus",
     "40 livres lus",
     "60 livres lus + projets",
     "Bilan compétence + démonstration"], PERF_LESSONS.mvpV),
  perfEp("Book Authored", "Écrire un livre / e-book de 100+ pages sur ton domaine",
    ["Plan du livre détaillé",
     "30 pages écrites",
     "70 pages écrites",
     "Livre complet 100+ pages",
     "Édité + publié quelque part"], PERF_LESSONS.mvpV),
  perfEp("Podcast Series", "Créer 20 épisodes de podcast / vidéo / articles dans une série cohérente",
    ["Concept et plan série",
     "5 épisodes publiés",
     "12 épisodes publiés",
     "20 épisodes publiés",
     "Bilan audience + impact"], PERF_LESSONS.mvpV),
  perfEp("Major Conference Talk", "Donner une conférence devant 50+ personnes (en présentiel)",
    ["Conférence/event identifié",
     "Proposition acceptée",
     "Préparation 30+ heures",
     "Conférence donnée",
     "Feedback + témoignages collectés"], PERF_LESSONS.mvpV),
  perfEp("Teach Group", "Former un groupe de 10+ personnes à ta compétence pendant 6 mois",
    ["Programme structuré 6 mois",
     "10 inscrits",
     "3 mois de sessions",
     "6 mois complétés",
     "Bilan transformation du groupe"], PERF_LESSONS.mvpV),

  // ── MVP IV (106-110) ──
  perfEp("Daily Practice 1000h", "1000 heures cumulées dans une compétence (sur plusieurs années)",
    ["Compétence choisie + tracking",
     "250h cumulées",
     "500h cumulées",
     "750h cumulées",
     "1000h documentées"], PERF_LESSONS.mvpIV),
  perfEp("Multi-Discipline", "Atteindre niveau intermédiaire dans 3 disciplines très différentes",
    ["3 disciplines choisies",
     "Discipline 1 intermédiaire",
     "Discipline 2 intermédiaire",
     "Discipline 3 intermédiaire",
     "Démonstrations dans chacune"], PERF_LESSONS.mvpIV),
  perfEp("Cross-Domain Insight", "Connecter 2 domaines maîtrisés et créer une innovation / méthode hybride",
    ["2 domaines identifiés",
     "Études croisées 3 mois",
     "Idée hybride formulée",
     "Méthode testée 3 mois",
     "Publication / partage de l'innovation"], PERF_LESSONS.mvpIV),
  perfEp("Year of Silence", "60 jours sans réseaux sociaux + 30 jours en retraite mentale",
    ["Plan désintox complet",
     "30 jours sans réseaux validés",
     "60 jours sans réseaux validés",
     "Retraite 7 jours (lieu calme)",
     "Bilan transformation mentale"], PERF_LESSONS.mvpIV),
  perfEp("Read 100 Books", "Lire 100 livres en 12 mois avec notes",
    ["Liste équilibrée par domaine",
     "30 livres finis",
     "60 livres finis",
     "100 livres finis avec notes",
     "Top 10 livres impact écrit"], PERF_LESSONS.mvpIV),

  // ── MVP III (111-115) ──
  perfEp("Online Course Sold", "Créer + vendre un cours en ligne (10+ ventes minimum)",
    ["Cours créé (Teachable, Podia...)",
     "Premiers 3 ventes",
     "10 ventes atteintes",
     "Témoignages élèves recueillis",
     "Bilan ROI + amélioration"], PERF_LESSONS.mvpIII),
  perfEp("Expert Status", "Reconnu comme expert dans ton domaine (invitations, demandes de conseil)",
    ["Contenu publié régulier 12 mois",
     "Première invitation reçue",
     "3 invitations / sollicitations",
     "10 demandes de conseil",
     "Statut documenté (témoignages, médias)"], PERF_LESSONS.mvpIII),
  perfEp("Workshop Hosted", "Organiser et animer 3 workshops / ateliers de 1 journée",
    ["Workshop 1 organisé + tenu",
     "Workshop 2 organisé + tenu",
     "Workshop 3 organisé + tenu",
     "Bilan feedback 3 workshops",
     "Format pérenne établi"], PERF_LESSONS.mvpIII),
  perfEp("Speaking Engagements", "Donner 10 conférences / talks dans l'année",
    ["Liste 10 opportunités",
     "3 talks donnés",
     "6 talks donnés",
     "10 talks donnés",
     "Bilan audience cumulée"], PERF_LESSONS.mvpIII),
  perfEp("Mentor 5 People", "Mentorer 5 personnes activement sur 6 mois (sessions régulières)",
    ["5 mentorés identifiés + engagés",
     "Programme adapté par personne",
     "Sessions mensuelles 3 mois",
     "Sessions mensuelles 6 mois",
     "Bilan transformations + témoignages"], PERF_LESSONS.mvpIII),

  // ── MVP II (116-120) ──
  perfEp("Original Research", "Mener une recherche / enquête originale et publier les résultats",
    ["Question de recherche définie",
     "Méthodologie écrite",
     "Données collectées",
     "Analyse + rapport rédigé",
     "Publication accessible"], PERF_LESSONS.mvpII),
  perfEp("Multilingual Master", "B2+ dans 3 langues étrangères (test officiel ou conversation pro)",
    ["Langue 1 B2 validée (test/conversation)",
     "Langue 2 B2 validée",
     "Langue 3 B2 validée",
     "Conversations professionnelles dans chacune",
     "3 langues B2+ documentées"], PERF_LESSONS.mvpII),
  perfEp("Community Built", "Bâtir une communauté de 100+ personnes autour de ton expertise",
    ["Plateforme choisie (Discord, newsletter, réseau)",
     "30 membres actifs",
     "60 membres actifs",
     "100 membres actifs",
     "Engagement mesuré + témoignages"], PERF_LESSONS.mvpII),
  perfEp("Habit Stacked 10", "10 habitudes mentales/intellectuelles tenues quotidiennement 90 jours",
    ["10 habitudes définies (lecture, médit, écriture...)",
     "Tracking quotidien strict",
     "30 jours validés",
     "60 jours validés",
     "90 jours validés"], PERF_LESSONS.mvpII),
  perfEp("Wisdom Distilled", "Distiller tes apprentissages en 100 maximes / principes écrits",
    ["50 maximes premières",
     "75 maximes",
     "100 maximes finales",
     "Catégorisation par thème",
     "Publication / partage de la sagesse"], PERF_LESSONS.mvpII),

  // ── MVP I (121-125) ──
  perfEp("Best-Selling Book", "Publier un livre vendu à 1000+ exemplaires",
    ["Livre publié (auto ou éditeur)",
     "100 exemplaires vendus",
     "500 exemplaires vendus",
     "1000 exemplaires vendus",
     "Bilan + témoignages lecteurs"], PERF_LESSONS.mvpI),
  perfEp("Trained 100", "Former 100 personnes via tes cours/programmes",
    ["Programmes structurés",
     "25 personnes formées",
     "50 personnes formées",
     "100 personnes formées",
     "Témoignages + impact mesuré"], PERF_LESSONS.mvpI),
  perfEp("Innovation Created", "Créer une innovation publiée (méthode, framework, outil) + adoptée par 50+ personnes",
    ["Innovation conçue + testée",
     "Documentation complète",
     "Publication",
     "10 premiers utilisateurs",
     "50 utilisateurs documentés"], PERF_LESSONS.mvpI),
  perfEp("Speaking 50+ Audience", "Conférences cumulées devant 5000+ personnes au total",
    ["Liste conférences tenues",
     "1000 personnes cumulées",
     "2500 personnes cumulées",
     "5000 personnes cumulées",
     "Bilan + témoignages audience"], PERF_LESSONS.mvpI),
  perfEp("The MVP Mind Test", "Démontrer : livre publié + 100 formés + innovation + multilingue + expertise",
    ["Livre vendu 1000+ exemplaires",
     "100 personnes formées validées",
     "Innovation adoptée 50+",
     "3 langues B2+ validées",
     "Doc complet MVP Mind"], PERF_LESSONS.mvpI),

  // ── HOF V (126-130) ──
  perfEp("Read 200 Books", "Lire 200 livres en une année avec notes (devient mode de vie)",
    ["Plan lecture 4 livres/semaine",
     "50 livres finis",
     "100 livres finis",
     "150 livres finis",
     "200 livres finis avec notes"], PERF_LESSONS.hofV),
  perfEp("Documentary Self", "Réaliser un documentaire / série d'1h sur ton parcours d'apprentissage",
    ["Script + plan complet",
     "Tournage 30%",
     "Tournage 100%",
     "Montage final",
     "Diffusion publique"], PERF_LESSONS.hofV),
  perfEp("Master Class", "Créer une master class complète vendue à 100+ élèves",
    ["Contenu complet créé",
     "Plateforme + marketing",
     "30 ventes",
     "100 ventes",
     "Témoignages + transformations"], PERF_LESSONS.hofV),
  perfEp("Foreign Country Lived", "Vivre 6 mois minimum dans un pays étranger en parlant la langue locale",
    ["Pays choisi + plan",
     "Installation effective",
     "3 mois vécus",
     "6 mois vécus",
     "Doc expérience + intégration"], PERF_LESSONS.hofV),
  perfEp("Wisdom Book", "Écrire 'tes leçons de vie' — livre / document complet pour transmission",
    ["Plan détaillé + thèmes",
     "30% écrit",
     "70% écrit",
     "Livre complet finalisé",
     "Publication / impression / partage"], PERF_LESSONS.hofV),

  // ── HOF IV (131-135) ──
  perfEp("PhD-Level Knowledge", "Atteindre niveau PhD-equivalent dans un domaine (sans le diplôme)",
    ["Domaine + plan d'étude défini",
     "Bibliographie académique maîtrisée",
     "Thèse personnelle rédigée",
     "Soutenance informelle (mentors)",
     "Reconnaissance pairs (publication, expertise)"], PERF_LESSONS.hofIV),
  perfEp("Trained 500", "Former 500 personnes via tes programmes (cumulé)",
    ["200 formés",
     "350 formés",
     "500 formés",
     "Système éducatif pérenne",
     "Impact mesuré + témoignages"], PERF_LESSONS.hofIV),
  perfEp("Knowledge Library", "Créer une bibliothèque / ressource publique (site, podcast, vidéothèque) de 100+ pièces",
    ["Plateforme créée",
     "30 pièces publiées",
     "60 pièces publiées",
     "100 pièces publiées",
     "Communauté autour > 1000 personnes"], PERF_LESSONS.hofIV),
  perfEp("Speak 4 Languages", "Maîtriser 4 langues à niveau C1+ (test ou validation pro)",
    ["Langue 1 maternelle",
     "Langue 2 C1",
     "Langue 3 C1",
     "Langue 4 C1",
     "4 langues C1 documentées"], PERF_LESSONS.hofIV),
  perfEp("Meditation Master", "1825 jours (5 ans) de méditation quotidienne sans interruption",
    ["1 an validé",
     "2 ans validés",
     "3 ans validés",
     "4 ans validés",
     "5 ans documentés"], PERF_LESSONS.hofIV),

  // ── HOF III (136-140) ──
  perfEp("Bestseller Author", "Publier un livre devenu bestseller (10K+ exemplaires)",
    ["Livre publié 1000+",
     "3K exemplaires",
     "5K exemplaires",
     "8K exemplaires",
     "10K+ exemplaires documentés"], PERF_LESSONS.hofIII),
  perfEp("Conference Founder", "Créer ta propre conférence / événement annuel récurrent (3 éditions)",
    ["1ère édition organisée",
     "2ème édition (50+ participants)",
     "3ème édition (100+ participants)",
     "Communauté pérenne",
     "Impact mesuré"], PERF_LESSONS.hofIII),
  perfEp("School Created", "Créer une école / programme formel reconnu (50+ diplômés)",
    ["Programme structuré + reconnu",
     "10 diplômés",
     "25 diplômés",
     "50 diplômés",
     "Témoignages + suivi carrière"], PERF_LESSONS.hofIII),
  perfEp("Foreign Mastery", "Vivre + travailler 5 ans dans un autre pays avec maîtrise totale",
    ["Pays + langue maîtrisée",
     "2 ans vécus + travail",
     "4 ans vécus",
     "5 ans vécus + intégration",
     "Doc expertise internationale"], PERF_LESSONS.hofIII),
  perfEp("Thought Leader", "Reconnu comme thought leader dans ton domaine (médias, invitations, citations)",
    ["Publications régulières 5 ans",
     "Premières mentions médias",
     "10+ apparitions médias",
     "Citations dans travaux d'autres",
     "Statut documenté"], PERF_LESSONS.hofIII),

  // ── HOF II (141-145) ──
  perfEp("Body of Work", "5 livres / créations majeures publiées sur ton parcours",
    ["1er livre publié",
     "2 livres publiés",
     "3 livres publiés",
     "4 livres publiés",
     "5 œuvres majeures dans le monde"], PERF_LESSONS.hofII),
  perfEp("School Director", "Diriger une école / institution éducative impactant 1000+ personnes",
    ["Position de direction obtenue",
     "1 an de direction",
     "Programmes développés",
     "1000 personnes formées (cumulé)",
     "Bilan impact + transmission"], PERF_LESSONS.hofII),
  perfEp("Lifetime Learner", "10 années consécutives d'apprentissage quotidien documenté",
    ["3 ans validés",
     "5 ans validés",
     "7 ans validés",
     "10 ans validés",
     "Archives d'apprentissages 10 ans"], PERF_LESSONS.hofII),
  perfEp("Patent Filed", "Déposer un brevet / méthode officiellement reconnue",
    ["Innovation identifiée",
     "Recherche d'antériorité",
     "Demande de brevet déposée",
     "Brevet accepté",
     "Application + impact"], PERF_LESSONS.hofII),
  perfEp("Wisdom Transmitted", "Tes idées sont citées / utilisées par 1000+ personnes documentées",
    ["Diffusion idées en cours",
     "100 utilisations documentées",
     "500 utilisations",
     "1000 utilisations",
     "Doc impact + témoignages"], PERF_LESSONS.hofII),

  // ── HOF I (146-150) — Apex absolu ──
  perfEp("Generation Impact", "Influencer une génération via tes œuvres / méthodes (10K+ personnes impactées)",
    ["Bilan impact actuel",
     "Plan diffusion massive",
     "5K personnes impactées documentées",
     "10K personnes impactées",
     "Doc impact générationnel"], PERF_LESSONS.hofI),
  perfEp("Academy Founded", "Créer une académie / institution éducative pérenne (succession assurée)",
    ["Institution officielle créée",
     "5 ans d'opération",
     "Successeurs formés",
     "Modèle économique pérenne",
     "Transmission assurée 20 ans+"], PERF_LESSONS.hofI),
  perfEp("Magnum Opus", "Créer ton œuvre maîtresse — celle dont tu es le plus fier (livre, méthode, projet)",
    ["Vision claire du magnum opus",
     "Travail multi-années dédié",
     "Œuvre finalisée à 100%",
     "Publication / lancement majeur",
     "Reconnaissance + transmission"], PERF_LESSONS.hofI),
  perfEp("Master 3 Domains", "Reconnu expert mondial dans 3 domaines différents",
    ["Domaine 1 expertise reconnue",
     "Domaine 2 expertise reconnue",
     "Domaine 3 expertise reconnue",
     "Pollination croisée des 3",
     "Doc polymathe accompli"], PERF_LESSONS.hofI),
  perfEp("The Mind Legacy", "Transmettre l'intégralité de tes apprentissages aux générations futures",
    ["Compilation 30+ ans d'apprentissage",
     "Format de transmission choisi",
     "Production complète",
     "Diffusion + accessibilité",
     "Continuité assurée après toi"], PERF_LESSONS.hofI),
];
const MIND_EPS = buildMambaRealmHybrid(MIND_SESSIONS, MIND_LESSONS, MIND_PERF);

// ── Game (Trading) ──
const GAME_SESSIONS = [
  { name: "Chart Study",
    tasks: [
      { tpl: (v) => `Analyser ${v} graphiques en profondeur`, base: 3 },
      { tpl: (v) => `Identifier ${v} setups potentiels`, base: 2 },
      { tpl: (v) => `Tracer ${v} niveaux S/R clés`, base: 5 },
      { tpl: (v) => `${v} pages d'observations dans le journal`, base: 1 },
    ] },
  { name: "Backtest Session",
    tasks: [
      { tpl: (v) => `Backtester ${v} occurrences de ton setup`, base: 10 },
      { tpl: (v) => `Calculer winrate, expectancy sur ${v} trades`, base: 10 },
      { tpl: (v) => `Identifier ${v} ajustements`, base: 2 },
      { tpl: (v) => `Documenter ${v} pages de findings`, base: 1 },
    ] },
  { name: "Paper Trading",
    tasks: [
      { tpl: (v) => `Exécuter ${v} paper trades stricts`, base: 5 },
      { tpl: (v) => `Respecter sizing sur ${v} trades`, base: 5 },
      { tpl: (v) => `Journaliser émotions sur ${v} trades`, base: 5 },
      { tpl: (v) => `${v} revues à froid des trades de la veille`, base: 1 },
    ] },
  { name: "Real Money",
    tasks: [
      { tpl: (v) => `Exécuter ${v} trade(s) réel(s) selon plan`, base: 1 },
      { tpl: (v) => `Respecter stop à 100% sur ${v} trades`, base: 1 },
      { tpl: (v) => `Documenter ${v} entrées psychologiques`, base: 1 },
      { tpl: (v) => `${v} revue post-trade détaillée`, base: 1 },
    ] },
  { name: "Strategy Review",
    tasks: [
      { tpl: (v) => `Calculer stats sur ${v} trades passés`, base: 30 },
      { tpl: (v) => `Identifier ${v} erreurs récurrentes`, base: 3 },
      { tpl: (v) => `Écrire ${v} pages de leçons clés`, base: 1 },
      { tpl: (v) => `Définir ${v} ajustements pour le mois`, base: 2 },
    ] },
];
const GAME_LESSONS = Array.from({ length: 30 }, (_, i) => {
  const intros = [
    "Le marché ne te doit rien. Tu lui dois discipline.",
    "Process > outcome. Toujours.",
    "Un trade perdant exécuté selon le plan = bon trade.",
    "Un trade gagnant exécuté hors plan = mauvais trade.",
    "Le journal est ton coach. Sans lui tu erres.",
  ];
  const pointsArr = [
    ["Apprends le marché avant d'y mettre 1€", "Lecture quotidienne des graphiques", "Setup connu > opinion"],
    ["1-2% max risqué par trade", "Sans plan = casino", "Stop non négociable"],
    ["Paper trading rigoureux avant réel", "Sizing comme si c'était réel", "Honnêteté brutale avec soi"],
    ["Le premier trade réel est mental, pas technique", "Journal psychologique obligatoire", "Stop respecté = discipline confirmée"],
    ["Métriques séparent l'opinion de la perf", "Une seule amélioration testée à la fois", "Compare 30 trades avant / après"],
  ];
  return L(intros[i % 5], pointsArr[i % 5], KQ(i));
});
// 75 PERFORMANCES — accomplissements trading mesurables
const GAME_PERF = [
  // ── All-Star V (76-80) — Méthodologie en place ──
  perfEp("Journal 100 Trades", "Tenir un journal de trading parfait sur 100 paper trades",
    ["Format journal défini (entry, exit, raisons, émotion)",
     "30 paper trades journalisés",
     "60 paper trades journalisés",
     "100 paper trades journalisés",
     "Bilan complet : patterns identifiés"], PERF_LESSONS.allstarV),
  perfEp("Setup Documented", "Documenter ton premier setup de trading avec règles strictes (entry/stop/target)",
    ["Setup identifié sur graphique",
     "Règles d'entry précises écrites",
     "Règles de stop précises",
     "Règles de target précises",
     "10 occurrences validées rétrospectivement"], PERF_LESSONS.allstarV),
  perfEp("Risk Management Locked", "Appliquer 1-2% de risque max par trade sur 100 paper trades sans exception",
    ["Calcul taille position automatisé",
     "30 trades à risque ≤ 2%",
     "60 trades à risque ≤ 2%",
     "100 trades à risque ≤ 2%",
     "Bilan : aucune entorse documentée"], PERF_LESSONS.allstarV),
  perfEp("Backtest 200", "Backtester 200 occurrences de ton setup avec stats complètes",
    ["Méthodologie backtest définie",
     "50 occurrences backtestées",
     "100 occurrences backtestées",
     "200 occurrences backtestées",
     "Stats : winrate, expectancy, RR, drawdown"], PERF_LESSONS.allstarV),
  perfEp("Trading Plan Written", "Plan de trading complet écrit (setup + risk + psychologie + routine)",
    ["Section setups détaillée",
     "Section gestion du risque",
     "Section psychologie & règles",
     "Section routine quotidienne",
     "Plan complet relu + validé"], PERF_LESSONS.allstarV),

  // ── All-Star IV (81-85) ──
  perfEp("First Real Trade", "Exécuter ton premier trade réel selon plan, stop respecté à 100%",
    ["Compte broker ouvert + financé prudemment",
     "Setup pré-validé sur 10 backtests",
     "Trade exécuté selon plan",
     "Stop respecté quoi qu'il arrive",
     "Bilan psychologique écrit"], PERF_LESSONS.allstarIV),
  perfEp("10 Real Trades", "10 trades réels exécutés strictement selon plan",
    ["Plan respecté trade 1-3",
     "Plan respecté trade 4-6",
     "Plan respecté trade 7-10",
     "Aucune violation de risque",
     "Bilan stats + ressentis"], PERF_LESSONS.allstarIV),
  perfEp("Trading Books 5", "Lire 5 livres référence trading + appliquer",
    ["Liste 5 livres validés (Douglas, Schwager, Murphy...)",
     "Livre 1 fini avec notes",
     "Livre 3 finis avec notes",
     "5 livres finis avec notes",
     "3 enseignements appliqués dans tes trades"], PERF_LESSONS.allstarIV),
  perfEp("Strategy Validated", "Validation statistique de ta stratégie (expectancy > 0 sur 100 trades réels OU backtests robustes)",
    ["100 trades documentés (réels ou backtest)",
     "Calcul expectancy précis",
     "Drawdown max identifié",
     "Période de validation 6+ mois",
     "Doc complet : stratégie validée"], PERF_LESSONS.allstarIV),
  perfEp("Psychology Audit", "30 jours de tracking psychologique : émotions avant/pendant/après chaque trade",
    ["Format de tracking psy défini",
     "10 trades tracés avec émotions",
     "20 trades tracés",
     "30 trades tracés",
     "Bilan : 3 biais identifiés en toi"], PERF_LESSONS.allstarIV),

  // ── All-Star III (86-90) ──
  perfEp("Position Sizing Mastered", "50 trades avec position sizing précis selon volatilité (ATR, %)",
    ["Méthode position sizing choisie",
     "10 trades avec calcul",
     "25 trades avec calcul",
     "50 trades avec calcul",
     "Bilan : drawdown maîtrisé"], PERF_LESSONS.allstarIII),
  perfEp("Multiple Setups", "2 setups différents documentés et tradés (chacun 30 occurrences)",
    ["Setup 2 identifié + documenté",
     "Setup 1 : 30 occurrences",
     "Setup 2 : 30 occurrences",
     "Conditions de chaque setup distinctes",
     "Bilan stats par setup"], PERF_LESSONS.allstarIII),
  perfEp("3-Month Streak", "3 mois consécutifs d'exécution selon plan sans entorse majeure",
    ["Mois 1 : plan respecté",
     "Mois 2 : plan respecté",
     "Mois 3 : plan respecté",
     "Aucune entorse majeure",
     "Bilan trimestriel complet"], PERF_LESSONS.allstarIII),
  perfEp("Risk Reward 2:1", "Démontrer R:R moyen ≥ 2:1 sur 50 trades fermés",
    ["Calcul R:R par trade automatisé",
     "10 trades avec R:R 2:1+ atteint",
     "30 trades avec R:R moyen 2:1+",
     "50 trades avec R:R moyen 2:1+",
     "Bilan : R:R moyen documenté"], PERF_LESSONS.allstarIII),
  perfEp("Mentor or Community", "Rejoindre une communauté trading sérieuse ou trouver un mentor",
    ["3 communautés identifiées + évaluées",
     "Engagement actif dans 1",
     "1 échange substantiel par semaine",
     "Suivi 3 mois minimum",
     "Apprentissages documentés"], PERF_LESSONS.allstarIII),

  // ── All-Star II (91-95) ──
  perfEp("Drawdown Survived", "Survivre à 5 pertes consécutives sans modifier ton plan",
    ["5 pertes consécutives encaissées",
     "Aucune modification du sizing",
     "Aucune modification du setup",
     "Aucun trade émotionnel",
     "Retour à équilibre + bilan psy"], PERF_LESSONS.allstarII),
  perfEp("3-Month Profitable", "3 mois consécutifs avec P&L positif (même modeste)",
    ["Mois 1 positif",
     "Mois 2 positif",
     "Mois 3 positif",
     "Stats stables",
     "Bilan reproductible documenté"], PERF_LESSONS.allstarII),
  perfEp("System Audit", "Audit complet de ton système (entry/exit/risk/psy) + 3 améliorations testées",
    ["Audit chaque composant",
     "3 axes d'amélioration identifiés",
     "Amélioration 1 testée 30 trades",
     "Amélioration 2 testée 30 trades",
     "Amélioration 3 testée 30 trades"], PERF_LESSONS.allstarII),
  perfEp("Backtest 500", "Backtester 500 occurrences cumulées sur tes setups",
    ["200 occurrences (passé)",
     "300 occurrences cumulées",
     "400 occurrences cumulées",
     "500 occurrences cumulées",
     "Confiance statistique solide"], PERF_LESSONS.allstarII),
  perfEp("Tax & Admin Pro", "Optimiser ton statut fiscal trading + tenue de comptabilité",
    ["Statut fiscal choisi (RNI, BIC, etc.)",
     "Comptabilité mise en place",
     "1 trimestre tenu propre",
     "Optimisation fiscale validée",
     "Doc administratif complet"], PERF_LESSONS.allstarII),

  // ── All-Star I (96-100) — Trader confirmé ──
  perfEp("6-Month Positive", "6 mois consécutifs de P&L positif",
    ["3 mois validés (précédent)",
     "Mois 4 positif",
     "Mois 5 positif",
     "Mois 6 positif",
     "Bilan semestriel + stats"], PERF_LESSONS.allstarI),
  perfEp("100 Real Trades", "100 trades réels exécutés avec discipline (stop respecté 100%)",
    ["25 trades réels",
     "50 trades réels",
     "75 trades réels",
     "100 trades réels",
     "Bilan : winrate, expectancy, drawdown"], PERF_LESSONS.allstarI),
  perfEp("Account 2× Grown", "Faire doubler ton capital de trading initial",
    ["Capital initial documenté",
     "+25% du capital",
     "+50% du capital",
     "+75% du capital",
     "+100% du capital atteint"], PERF_LESSONS.allstarI),
  perfEp("Stress Test Live", "Trader pendant un crash / news majeure sans dévier du plan",
    ["Plan crash préparé à l'avance",
     "Identifier événement à haut risque",
     "Trader pendant l'événement",
     "Aucune entorse au plan",
     "Bilan psychologique post-event"], PERF_LESSONS.allstarI),
  perfEp("The All-Star Trade Test", "Reproduire tes 3 meilleurs mois de trading consécutivement",
    ["Identifier tes 3 meilleurs mois",
     "Identifier les conditions communes",
     "Plan reproduction écrit",
     "3 mois consécutifs reproduits",
     "Bilan : reproductibilité validée"], PERF_LESSONS.allstarI),

  // ── MVP V (101-105) ──
  perfEp("12-Month Track Record", "12 mois de track record continu avec expectancy positive",
    ["6 mois validés (All-Star)",
     "Mois 7-9 positif",
     "Mois 10-12 positif",
     "Drawdown max maîtrisé",
     "Bilan annuel complet"], PERF_LESSONS.mvpV),
  perfEp("AMF Certification", "Obtenir une certification financière reconnue (AMF, CIIA, équivalent)",
    ["Formation choisie",
     "30% complétée",
     "70% complétée",
     "Examen présenté",
     "Certification obtenue"], PERF_LESSONS.mvpV),
  perfEp("Algo Automated", "Automatiser un setup en code (script Python, Pine Script TradingView)",
    ["Setup choisi pour automatisation",
     "Premier code écrit + testé",
     "Backtest automatisé robuste",
     "Forward testing 1 mois",
     "Algo opérationnel + monitoring"], PERF_LESSONS.mvpV),
  perfEp("Account 5× Grown", "Faire ×5 ton capital de trading initial",
    ["Capital de référence",
     "×2 atteint (All-Star)",
     "×3 atteint",
     "×4 atteint",
     "×5 atteint documenté"], PERF_LESSONS.mvpV),
  perfEp("Playbook Public", "Publier ta méthode (article complet, vidéo détaillée, ou e-book gratuit)",
    ["Méthode complète documentée",
     "Format de publication choisi",
     "Premier draft publié",
     "Révisions selon feedback",
     "Publication finale + diffusion"], PERF_LESSONS.mvpV),

  // ── MVP IV (106-110) ──
  perfEp("Multi-Market Trader", "Trader rentablement 2 marchés différents (actions + crypto/forex/options)",
    ["Marché 2 étudié à fond",
     "10 trades sur marché 2",
     "30 trades sur marché 2",
     "Rentable sur 2 marchés 3 mois",
     "Diversification opérationnelle"], PERF_LESSONS.mvpIV),
  perfEp("Drawdown Recovery", "Récupérer un drawdown majeur (>15%) sans dévier du plan",
    ["Drawdown subi documenté",
     "Plan recovery sans modifier sizing",
     "Premier 5% récupéré",
     "Drawdown intégralement récupéré",
     "Bilan psychologique + leçons"], PERF_LESSONS.mvpIV),
  perfEp("Mentor Junior", "Mentorer 1 trader débutant sur 3 mois",
    ["Apprenti identifié + accord",
     "Programme défini",
     "1 mois de mentoring tenu",
     "3 mois de mentoring tenu",
     "Bilan progrès apprenti"], PERF_LESSONS.mvpIV),
  perfEp("Risk Lab", "Tester 3 méthodes de gestion du risque avancées (Kelly, fixed fractional, vol-based)",
    ["Méthode 1 backtestée 100 trades",
     "Méthode 2 backtestée 100 trades",
     "Méthode 3 backtestée 100 trades",
     "Comparaison stats robuste",
     "Méthode optimale adoptée"], PERF_LESSONS.mvpIV),
  perfEp("Trade Live Stream", "Faire 10 sessions de trading live (stream YouTube ou commenté en groupe)",
    ["Setup live opérationnel",
     "3 sessions livestreamées",
     "6 sessions livestreamées",
     "10 sessions livestreamées",
     "Bilan + audience"], PERF_LESSONS.mvpIV),

  // ── MVP III (111-115) ──
  perfEp("24-Month Track Record", "24 mois de track record positif et continu",
    ["12 mois validés",
     "Mois 13-18 positif",
     "Mois 19-21 positif",
     "Mois 22-24 positif",
     "Bilan 2 ans complet"], PERF_LESSONS.mvpIII),
  perfEp("Account 10× Grown", "Faire ×10 ton capital initial",
    ["×5 atteint",
     "×6 atteint",
     "×8 atteint",
     "×9 atteint",
     "×10 atteint documenté"], PERF_LESSONS.mvpIII),
  perfEp("Strategy Robust", "Stratégie validée sur 3 régimes de marché (bull, bear, sideways)",
    ["Phase bull tradée + bilan",
     "Phase bear tradée + bilan",
     "Phase sideways tradée + bilan",
     "Adaptations par régime documentées",
     "Stratégie robuste validée"], PERF_LESSONS.mvpIII),
  perfEp("Course Created", "Créer un cours / formation trading vendu à 10+ élèves",
    ["Contenu complet structuré",
     "Plateforme + marketing",
     "Premiers 3 élèves",
     "10 élèves",
     "Témoignages + bilan"], PERF_LESSONS.mvpIII),
  perfEp("Trade Plan Refined", "Plan de trading complet refait (V2 ou V3) après expérience",
    ["Audit V1 du plan",
     "Identifier 5 améliorations",
     "Écrire V2 complet",
     "Forward test V2 sur 30 trades",
     "V2 validé et adopté"], PERF_LESSONS.mvpIII),

  // ── MVP II (116-120) ──
  perfEp("Hedge Fund Quality", "Trader avec discipline et stats comparables à un fonds pro",
    ["Sharpe ratio mesuré",
     "Sharpe > 1.5 sur 12 mois",
     "Drawdown < 15%",
     "Stats comparées à hedge funds publics",
     "Niveau pro documenté"], PERF_LESSONS.mvpII),
  perfEp("Capital Raised", "Gérer du capital extérieur (famille, amis, club d'investissement)",
    ["Structure légale validée",
     "Premier capital extérieur géré",
     "Reporting mensuel transparent",
     "6 mois de gestion validée",
     "Bilan : performance vs benchmark"], PERF_LESSONS.mvpII),
  perfEp("Algo Profitable Live", "Algo en production rentable pendant 6 mois",
    ["Algo développé (MVP V)",
     "Live 1 mois rentable",
     "Live 3 mois rentables",
     "Live 6 mois rentables",
     "Bilan : indépendance du discrétionnaire"], PERF_LESSONS.mvpII),
  perfEp("Quant Skills", "Maîtriser Python pour le trading (data science, backtesting, ML basic)",
    ["Python basics validés",
     "Pandas + visualisation maîtrisés",
     "Backtest custom codé from scratch",
     "Un projet ML appliqué (régression, classification)",
     "Code partagé sur GitHub"], PERF_LESSONS.mvpII),
  perfEp("Trading Community", "Bâtir une communauté de 100+ traders autour de ta méthode",
    ["Plateforme choisie",
     "30 membres actifs",
     "60 membres actifs",
     "100 membres actifs",
     "Engagement mesuré + témoignages"], PERF_LESSONS.mvpII),

  // ── MVP I (121-125) ──
  perfEp("Account 25× Grown", "Faire ×25 ton capital initial",
    ["×10 atteint",
     "×15 atteint",
     "×20 atteint",
     "×22 atteint",
     "×25 atteint documenté"], PERF_LESSONS.mvpI),
  perfEp("3-Year Track Record", "3 ans de track record positif, validé, transparent",
    ["24 mois validés",
     "Mois 25-30 positif",
     "Mois 31-33 positif",
     "Mois 34-36 positif",
     "Bilan 3 ans avec audit"], PERF_LESSONS.mvpI),
  perfEp("Profitable Hedge", "Stratégie de hedge testée et profitable (gagner en bull ET en bear)",
    ["Stratégie long-short développée",
     "Backtest sur 5+ ans de data",
     "Live testing 6 mois",
     "Profitable en 2 régimes opposés",
     "Méthode publiable"], PERF_LESSONS.mvpI),
  perfEp("Trading Income Primary", "Trading devient ta principale source de revenus (>50% du salaire)",
    ["Trading > 25% du salaire 3 mois",
     "Trading > 35% du salaire 3 mois",
     "Trading > 50% du salaire 3 mois",
     "Maintien 6 mois consécutifs",
     "Sécurité de la transition validée"], PERF_LESSONS.mvpI),
  perfEp("The MVP Trade Test", "Démontrer : 3 ans track record + ×25 + algo + hedge + revenu principal",
    ["Track record 3 ans documenté",
     "×25 atteint",
     "Algo profitable validé",
     "Hedge profitable validé",
     "Revenu principal validé 6 mois"], PERF_LESSONS.mvpI),

  // ── HOF V (126-130) ──
  perfEp("5-Year Track Record", "5 ans de track record positif, audité, transparent",
    ["3 ans validés (MVP)",
     "4 ans validés",
     "4.5 ans validés",
     "5 ans validés",
     "Audit complet par tiers indépendant"], PERF_LESSONS.hofV),
  perfEp("Account 50× Grown", "Faire ×50 ton capital initial",
    ["×25 atteint",
     "×30 atteint",
     "×40 atteint",
     "×45 atteint",
     "×50 atteint documenté"], PERF_LESSONS.hofV),
  perfEp("Fund Manager", "Gérer un fonds de capital extérieur > 100K€",
    ["Structure réglementaire validée",
     "Premier capital extérieur 25K€",
     "Capital 50K€",
     "Capital 100K€",
     "12 mois de gestion + reporting"], PERF_LESSONS.hofV),
  perfEp("Quant Lab", "Créer 3 algos profitables en production simultanément",
    ["Algo 1 profitable 6 mois",
     "Algo 2 développé et live",
     "Algo 3 développé et live",
     "Les 3 profitables simultanément 6 mois",
     "Système diversifié opérationnel"], PERF_LESSONS.hofV),
  perfEp("Method Famous", "Ta méthode est publiquement reconnue (article majeur, interview, livre)",
    ["Méthode unique identifiée",
     "Premier article publié grand média",
     "Interview podcast / vidéo",
     "Livre / cours publié",
     "Reconnaissance documentée"], PERF_LESSONS.hofV),

  // ── HOF IV (131-135) — Synthèses ──
  perfEp("Full Year Living Off", "1 an complet de revenus de trading exclusivement",
    ["Préparation 6 mois (matelas sécurité)",
     "1er trimestre off salaire",
     "Semestre 1 off salaire",
     "9 mois off salaire",
     "12 mois off salaire validés"], PERF_LESSONS.hofIV),
  perfEp("Risk Engine Master", "Maîtrise totale du risk management (corrélation, position sizing, kelly)",
    ["Toutes méthodes maîtrisées",
     "Système de risque maison",
     "Backtests robustes",
     "Live testing 6 mois",
     "Drawdown max < 10% sur 12 mois"], PERF_LESSONS.hofIV),
  perfEp("Capital 500K€", "Gérer >500 000€ (perso + extérieur) avec discipline",
    ["Capital cumulé 200K€",
     "Capital cumulé 350K€",
     "Capital cumulé 500K€",
     "Performance maintenue",
     "Audit + transparence complète"], PERF_LESSONS.hofIV),
  perfEp("Strategy Library", "Bibliothèque de 5+ stratégies profitables documentées",
    ["3 stratégies validées",
     "4ème stratégie ajoutée",
     "5ème stratégie ajoutée",
     "Documentation complète",
     "Library publique / privée selon choix"], PERF_LESSONS.hofIV),
  perfEp("Coach 10 Traders", "Coacher 10 traders vers profitabilité sur 12 mois",
    ["10 apprentis sélectionnés",
     "Programme structuré 12 mois",
     "5 apprentis rentables à 6 mois",
     "8 apprentis rentables à 12 mois",
     "Bilan transformations + témoignages"], PERF_LESSONS.hofIV),

  // ── HOF III (136-140) — Records absolus ──
  perfEp("Account 100× Grown", "Faire ×100 ton capital initial",
    ["×50 atteint",
     "×60 atteint",
     "×75 atteint",
     "×90 atteint",
     "×100 atteint documenté"], PERF_LESSONS.hofIII),
  perfEp("Trading Income 500K€/Year", "Générer 500K€/an de revenus trading nets",
    ["100K€/an atteint",
     "250K€/an atteint",
     "350K€/an atteint",
     "450K€/an atteint",
     "500K€/an validé 12 mois"], PERF_LESSONS.hofIII),
  perfEp("Fund 1M€", "Gérer >1 000 000€ avec succès continu",
    ["Capital 750K€ atteint",
     "Capital 1M€ atteint",
     "Performance maintenue 6 mois",
     "Performance maintenue 12 mois",
     "Audit indépendant + reporting"], PERF_LESSONS.hofIII),
  perfEp("Algorithm Famous", "Un de tes algos devenu référence publique (open source ou article cité)",
    ["Algo solide identifié",
     "Documentation académique",
     "Publication ouverte",
     "100 utilisateurs",
     "Référence dans la communauté"], PERF_LESSONS.hofIII),
  perfEp("Sharpe 2+", "Sharpe ratio > 2.0 sur 12 mois (niveau institutionnel)",
    ["Sharpe 1.5+ atteint",
     "Sharpe 1.8+ atteint",
     "Sharpe 1.9+ 6 mois",
     "Sharpe 2.0+ 12 mois",
     "Stats comparables aux meilleurs HF"], PERF_LESSONS.hofIII),

  // ── HOF II (141-145) — Maîtrise totale ──
  perfEp("7-Year Pro Trader", "7 ans de trading professionnel rentable continu",
    ["5 ans validés (HoF V)",
     "6 ans validés",
     "6.5 ans validés",
     "7 ans validés",
     "Bilan septennal complet"], PERF_LESSONS.hofII),
  perfEp("Multi-Strategy Pro", "10+ stratégies profitables documentées et en rotation",
    ["5 stratégies validées",
     "7 stratégies",
     "9 stratégies",
     "10 stratégies",
     "Rotation système opérationnel"], PERF_LESSONS.hofII),
  perfEp("Black Swan Survived", "Survivre + profiter d'un événement marché majeur (crash, bulle)",
    ["Plan crash sophistiqué prêt",
     "Événement majeur identifié en cours",
     "Stratégie crash activée",
     "Profitable pendant l'événement",
     "Bilan + leçons publiées"], PERF_LESSONS.hofII),
  perfEp("Book Trading Pro", "Publier un livre de trading reconnu dans le milieu",
    ["Plan livre détaillé",
     "30% écrit",
     "70% écrit",
     "Livre complet publié",
     "Reconnu par autres pros"], PERF_LESSONS.hofII),
  perfEp("Trained 100 Traders", "Former 100 traders à la profitabilité (au moins 50 deviennent profitables)",
    ["Programme scalable",
     "30 traders formés (10 profitables)",
     "60 traders formés (30 profitables)",
     "100 traders formés",
     "50+ profitables documentés"], PERF_LESSONS.hofII),

  // ── HOF I (146-150) — Apex absolu ──
  perfEp("10-Year Track Record", "10 ans de trading rentable continu, audité",
    ["7 ans validés",
     "8 ans validés",
     "9 ans validés",
     "9.5 ans validés",
     "10 ans validés + audit indépendant"], PERF_LESSONS.hofI),
  perfEp("Fund 10M€", "Gérer >10 000 000€ (perso + extérieur) avec succès",
    ["3M€ atteint",
     "5M€ atteint",
     "7M€ atteint",
     "9M€ atteint",
     "10M€ atteint + performance maintenue"], PERF_LESSONS.hofI),
  perfEp("Trading Legend", "Reconnu publiquement comme top trader de ton domaine (interviews, livre référence)",
    ["Reconnaissance régionale",
     "Interview médias spécialisés",
     "Référence dans la communauté",
     "Livre référence publié",
     "Statut de référence documenté"], PERF_LESSONS.hofI),
  perfEp("Method Adopted Wide", "Ta méthode est utilisée par 1000+ traders à travers le monde",
    ["Méthode codifiée complète",
     "100 utilisateurs documentés",
     "500 utilisateurs",
     "1000 utilisateurs",
     "Communauté pérenne fondée"], PERF_LESSONS.hofI),
  perfEp("The Game Legacy", "Tu as transformé ton parcours en méthode transmissible aux générations suivantes",
    ["Compilation 10+ ans expérience",
     "Méthode codifiée + ouvrage complet",
     "Successeurs / disciples formés",
     "Institution / fonds pérenne",
     "Transmission assurée long terme"], PERF_LESSONS.hofI),
];
const GAME_EPS = buildMambaRealmHybrid(GAME_SESSIONS, GAME_LESSONS, GAME_PERF);

/* ============================================================================
   ROYAUMES Mamba
============================================================================ */

/* ============================================================================
   CONTENU — "The Court" (Basketball) — la voie du parquet
   Le royaume Mamba par excellence. Kobe vit ici.
============================================================================ */

const COURT_SESSIONS = [
  { name: "Shooting Session",
    tasks: [
      { tpl: (v) => `${v} shoots mi-distance (5m)`, base: 50 },
      { tpl: (v) => `${v} lay-ups (alternés main forte/faible)`, base: 30 },
      { tpl: (v) => `${v} lancers francs`, base: 20 },
      { tpl: (v) => `${v} shoots 3 points`, base: 15 },
    ] },
  { name: "Ball Handling",
    tasks: [
      { tpl: (v) => `${v} dribbles stationnaires (chaque main)`, base: 50 },
      { tpl: (v) => `${v} crossovers en mouvement`, base: 25 },
      { tpl: (v) => `${v} dribbles entre les jambes`, base: 20 },
      { tpl: (v) => `${v} min de dribble en zigzag`, base: 5 },
    ] },
  { name: "Footwork & Defense",
    tasks: [
      { tpl: (v) => `${v} défensive slides (latéraux)`, base: 20 },
      { tpl: (v) => `${v} closeouts (sprint + frein)`, base: 15 },
      { tpl: (v) => `${v} pivots offensifs`, base: 20 },
      { tpl: (v) => `${v} min de défense miroir`, base: 5 },
    ] },
  { name: "Conditioning Game",
    tasks: [
      { tpl: (v) => `${v} suicides (lignes terrain)`, base: 5 },
      { tpl: (v) => `${v} sprints longueur terrain`, base: 10 },
      { tpl: (v) => `${v} sauts verticaux explosifs`, base: 30 },
      { tpl: (v) => `${v} min de jump rope basket`, base: 5 },
    ] },
  { name: "Full Game IQ",
    tasks: [
      { tpl: (v) => `${v} séquences pick & roll`, base: 10 },
      { tpl: (v) => `${v} 1-vs-1 attaque + défense`, base: 5 },
      { tpl: (v) => `${v} catch & shoot après cut`, base: 15 },
      { tpl: (v) => `${v} min de vidéo analyse matchs`, base: 10 },
      { tpl: (v) => `${v} drives au panier avec finitions`, base: 15 },
    ] },
];

// Leçons Court — chacune avec mentalité Mamba pure
const COURT_LESSONS = [
  // Rookie tier
  L("Le ballon te parle quand tu lui parles tous les jours.",
    ["Touche le ballon chaque jour", "Le contact ballon = la base", "Sans dribble, pas de jeu"],
    "I have nothing in common with lazy people."),
  L("Apprends à tirer avant d'apprendre à dunker.",
    ["Forme parfaite > spectacle", "5m maîtrisé avant le 3pts", "La répétition fait le shooter"],
    "Be obsessed with the process."),
  L("Le footwork est invisible. C'est pour ça qu'il gagne.",
    ["Pivot maîtrisé = options multiples", "Les pieds avant les mains", "La défense vit dans les pieds"],
    "Pain doesn't tell you when you ought to stop."),
  L("Tu cours, tu sautes, tu transpires. C'est ça, le basket.",
    ["Conditioning = fondation du jeu", "5 min restantes = ta vraie identité", "Les jambes lâchent avant la tête"],
    "Rest at the end, not in the middle."),
  L("Le QI basket s'apprend en regardant et en jouant.",
    ["10 matchs analysés > 10 vidéos drill", "Le pick & roll est l'arme universelle", "L'instinct se travaille"],
    "What if you could be greater?"),
  // Starter tier
  L("La routine ne se discute pas. Elle s'exécute. Tous les jours.",
    ["Heure fixe gym", "Même séquence d'échauffement", "Le rituel fait le pro"],
    "There's no easy way out."),
  L("100 shoots par jour. Pas 99. Pas 101.",
    ["La constance bat le talent", "Tracker chaque shoot", "% de réussite mesuré"],
    "Great things come from hard work and perseverance."),
  L("Ton dribble est ta protection. Sans lui tu es vu.",
    ["Crossover des deux mains", "Hésitation maîtrisée", "Vitesse contrôlée"],
    "Dedication makes dreams come true."),
  L("Le tir mi-distance est mort. Sois celui qui le ressuscite.",
    ["Pull-up jumper = arme secrète", "Stop on a dime = signature Kobe", "Pas tout le monde shoote le 3"],
    "Heroes come and go, but legends are forever."),
  L("Visualise le shoot avant de le faire. Toujours.",
    ["Voir la rotation du ballon", "Sentir le release", "Le shoot est mental avant physique"],
    "Mamba mentality is all about focusing on the process."),
  // Veteran tier
  L("Vétéran. Tu n'apprends plus, tu affines.",
    ["Détails > volume", "Chaque rep avec intention", "Le geste se cisèle"],
    "Once you know what it is in life that you want to do, the world becomes that playground."),
  L("Le shoot pur. La rotation parfaite. Le filet qui chante.",
    ["Élévation constante", "Release haut", "Suivi du poignet maintenu"],
    "Friends can come and go, but banners hang forever."),
  L("Tu dois être un cauchemar défensif. Bruyant, rapide, dur.",
    ["Pression constante 94 pieds", "Anticipation > réaction", "On & ball defense ≠ optionnel"],
    "Everything negative is an opportunity to rise."),
  L("Le clutch se construit à l'entraînement. Pas en match.",
    ["End-of-clock practiced", "Pression simulée", "Le shoot impossible devient routine"],
    "I'll do whatever it takes to win."),
  L("Lis le jeu. Vois 2 actions à l'avance. C'est ça l'élite.",
    ["Anticipation des passes", "Lecture des mismatchs", "Pre-game tactique étudié"],
    "Use your success to give back."),
  // All-Star tier (jamais utilisé directement, les leçons viennent de PERF_LESSONS)
];

// 75 PERFORMANCES Court — accomplissements basket réels
const COURT_PERF = [
  // ── All-Star V (76-80) — Tu rentres dans les chiffres réels ──
  perfEp("First 20-Point Game", "Marquer 20+ points dans un match officiel ou de ligue",
    ["10 matchs joués pour mesurer base",
     "Atteindre 15 points dans un match",
     "Atteindre 18 points",
     "Plan offensif spécifique",
     "Match 20+ points documenté"], PERF_LESSONS.allstarV),
  perfEp("Free Throw 80%", "Atteindre 80%+ aux lancers francs sur 100 tentatives chrono",
    ["10 sessions de 100 LF chronométrés",
     "Atteindre 70% moyenne",
     "Atteindre 75% moyenne",
     "Routine pré-shoot codifiée",
     "100 LF à 80%+ documentés"], PERF_LESSONS.allstarV),
  perfEp("3-Point Shooter", "Marquer 10 3-points dans 1 session shooting",
    ["50 3-points par session × 10 sessions",
     "Plus de 5 réussis / 50 atteint",
     "Plus de 8 / 50 atteint",
     "Travail du release release du 3",
     "10 réussis dans 1 session"], PERF_LESSONS.allstarV),
  perfEp("Court Vision", "Faire 10+ passes décisives dans un match",
    ["Visionnage de 5 matchs avec focus passes",
     "Drills de passes spécifiques 10 sessions",
     "Match avec 5 passes décisives",
     "Match avec 7 passes",
     "Match avec 10+ passes documenté"], PERF_LESSONS.allstarV),
  perfEp("Defensive Stopper", "Tenir une moyenne défensive (ton vis-à-vis sous 10pts) sur 5 matchs",
    ["Drills défense miroir 10 sessions",
     "Match 1 avec stat défensive",
     "3 matchs avec opponent sous 10pts",
     "5 matchs avec opponent sous 10pts",
     "Bilan vidéo défensif complet"], PERF_LESSONS.allstarV),

  // ── All-Star IV (81-85) ──
  perfEp("Double-Double", "Réaliser ton premier double-double (10+ pts + 10+ rebonds ou passes)",
    ["Visionnage tutoriels rebond",
     "Travail boxing out 10 sessions",
     "Premier 8/8 atteint",
     "Premier 10/8 atteint",
     "Double-double documenté"], PERF_LESSONS.allstarIV),
  perfEp("Crossover Master", "Beat ton défenseur via dribble 5+ fois dans un match",
    ["Crossover drills 15 sessions",
     "Hesitation move maîtrisé",
     "Between legs en mouvement maîtrisé",
     "Match avec 3 breakdowns",
     "Match avec 5+ breakdowns"], PERF_LESSONS.allstarIV),
  perfEp("Game-Winner", "Marquer un panier décisif dans les 30 dernières secondes d'un match",
    ["End-of-game scenarios drillés 20 fois",
     "Pull-up jumper sous pression maîtrisé",
     "Mid-range catch & shoot maîtrisé",
     "Premier game-winner tenté",
     "Game-winner réussi documenté"], PERF_LESSONS.allstarIV),
  perfEp("Hustle Stats", "Match avec 5+ steals OU 3+ blocks",
    ["Drills défensifs 15 sessions",
     "Anticipation passes drillée",
     "Timing du block travaillé",
     "Match 3 steals atteint",
     "Match 5+ steals OU 3+ blocks"], PERF_LESSONS.allstarIV),
  perfEp("Stamina Test", "Jouer 30+ minutes d'un match avec performance maintenue",
    ["Conditioning intense 4 semaines",
     "Match 20 min atteint à 90%",
     "Match 25 min à 90%",
     "Match 28 min à 85%",
     "30+ minutes à intensité"], PERF_LESSONS.allstarIV),

  // ── All-Star III (86-90) ──
  perfEp("Triple-Double", "Triple-double dans un match (10+ pts, 10+ rebonds, 10+ passes)",
    ["Stats individuelles trackées 10 matchs",
     "Triple-9 atteint",
     "Vision périphérique drillée",
     "Plan pour atteindre les 3 stats",
     "Triple-double documenté"], PERF_LESSONS.allstarIII),
  perfEp("30-Point Game", "Marquer 30+ points dans un match",
    ["Match 22 points atteint",
     "Match 25 points",
     "Match 28 points",
     "Plan offensif pour 30",
     "30+ points documenté"], PERF_LESSONS.allstarIII),
  perfEp("Free Throw 90%", "Atteindre 90%+ aux lancers francs sur 100 tentatives",
    ["80% atteint",
     "85% atteint",
     "88% atteint",
     "Routine perfectionnée",
     "90%+ sur 100 LF"], PERF_LESSONS.allstarIII),
  perfEp("Pick & Roll Pro", "Maîtriser le pick & roll : 10+ exécutions parfaites dans un match",
    ["Drills P&R 20 sessions",
     "Lecture des défenseurs",
     "Match avec 5 P&R réussis",
     "Match avec 8 P&R réussis",
     "Match avec 10+ P&R parfaits"], PERF_LESSONS.allstarIII),
  perfEp("Off-Ball IQ", "Inscrire 15+ pts en majeur catch & shoot ou cut to basket (sans dribble)",
    ["Cuts drillés 15 sessions",
     "Spot-up shooting drillé",
     "Match 10 pts off-ball",
     "Match 12 pts off-ball",
     "Match 15+ pts off-ball"], PERF_LESSONS.allstarIII),

  // ── All-Star II (91-95) ──
  perfEp("40-Point Game", "Marquer 40+ points dans un match",
    ["Match 32 points atteint",
     "Match 35 points",
     "Match 38 points",
     "Game plan offensif explosif",
     "40+ points documenté"], PERF_LESSONS.allstarII),
  perfEp("3-Point Reign", "Marquer 7+ 3-points dans un match",
    ["50% à 3pts en session atteint",
     "Match 4 3-points",
     "Match 5 3-points",
     "Match 6 3-points",
     "Match 7+ 3-points documenté"], PERF_LESSONS.allstarII),
  perfEp("Lockdown D", "5 matchs consécutifs avec opponent sous 8pts",
    ["Match 1 sous 8pts",
     "2 matchs consécutifs",
     "3 matchs consécutifs",
     "4 matchs consécutifs",
     "5 matchs consécutifs documentés"], PERF_LESSONS.allstarII),
  perfEp("Mid-Range Mamba", "Match avec 6+ pull-up jumpers mi-distance réussis",
    ["Pull-up jumper drillé 20 sessions",
     "Match 3 pull-up réussis",
     "Match 4 pull-up",
     "Match 5 pull-up",
     "Match 6+ pull-up Mamba-style"], PERF_LESSONS.allstarII),
  perfEp("Crunch Time King", "Inscrire 8+ pts dans le dernier quart-temps d'un match",
    ["Quart-temps drillé séparément",
     "Quart 4 pts atteint",
     "Quart 6 pts",
     "Quart 7 pts",
     "Quart 8+ pts documenté"], PERF_LESSONS.allstarII),

  // ── All-Star I (96-100) — Joueur élite club ──
  perfEp("50-Point Game", "Marquer 50+ points dans un match (le seuil Kobe)",
    ["Match 42 points",
     "Match 45 points",
     "Match 47 points",
     "Game plan explosif validé",
     "50+ points documenté"], PERF_LESSONS.allstarI),
  perfEp("MVP of Game", "Reconnu MVP d'un match officiel (par coach, capitaine, ou stats objectives)",
    ["3 matchs avec stats élite",
     "5 matchs avec impact mesurable",
     "Match avec stats MVP-tier",
     "Match avec impact ressenti",
     "MVP du match officialisé"], PERF_LESSONS.allstarI),
  perfEp("Streak 10 Wins", "Équipe gagne 10 matchs consécutifs avec ton apport mesurable",
    ["3 victoires consécutives",
     "5 victoires consécutives",
     "7 victoires consécutives",
     "9 victoires consécutives",
     "10 victoires consécutives documentées"], PERF_LESSONS.allstarI),
  perfEp("Defensive POY", "Stats défensives top de ta ligue / club sur une saison",
    ["Tracking défensif systématique",
     "Top 10 défensifs",
     "Top 5 défensifs",
     "Top 3 défensifs",
     "Défenseur de l'année / saison"], PERF_LESSONS.allstarI),
  perfEp("The All-Star Court Test", "Reproduire tes 3 meilleures perfs (points, défense, leadership) dans 3 matchs consécutifs",
    ["Identifier tes 3 records",
     "Plan pour chacun",
     "Match 1 : record points reproduit",
     "Match 2 : record défense reproduit",
     "Match 3 : record leadership"], PERF_LESSONS.allstarI),

  // ── MVP V (101-105) ──
  perfEp("60-Point Game", "Marquer 60+ points dans un match (territoire All-Time)",
    ["Match 52 points",
     "Match 55 points",
     "Match 57 points",
     "Game plan explosif maximal",
     "60+ points documenté"], PERF_LESSONS.mvpV),
  perfEp("Free Throw 95%", "95%+ aux lancers francs sur 200 tentatives chrono",
    ["90% sur 100 atteint",
     "92% sur 150 atteint",
     "93% sur 200 atteint",
     "Routine perfectionnée",
     "95%+ sur 200 LF"], PERF_LESSONS.mvpV),
  perfEp("League MVP", "Reconnu MVP de ta ligue / championnat / tournoi",
    ["Saison à stats élite",
     "Reconnaissance coachs",
     "Reconnaissance pairs",
     "Vote / annonce officielle",
     "Trophée MVP obtenu"], PERF_LESSONS.mvpV),
  perfEp("Triple-Double × 5", "5 triple-doubles dans une saison",
    ["1 triple-double",
     "2 triple-doubles",
     "3 triple-doubles",
     "4 triple-doubles",
     "5 triple-doubles documentés"], PERF_LESSONS.mvpV),
  perfEp("Championship Run", "Aller en finale de ta ligue / championnat avec ton équipe",
    ["Phase régulière dominée",
     "Quart de finale gagné",
     "Demi-finale gagnée",
     "Finale jouée",
     "Run documenté (peu importe l'issue)"], PERF_LESSONS.mvpV),

  // ── MVP IV (106-110) ──
  perfEp("Championship Won", "Gagner un championnat / titre avec ton équipe",
    ["Saison dominée",
     "Quart, demi gagnés",
     "Finale gagnée",
     "Trophée soulevé",
     "Saison documentée + médias"], PERF_LESSONS.mvpIV),
  perfEp("All-Tournament Team", "Sélection dans le 5 majeur d'un tournoi important",
    ["Tournoi identifié",
     "Matchs dominants joués",
     "Stats top 5 du tournoi",
     "Reconnaissance officielle",
     "Sélection documentée"], PERF_LESSONS.mvpIV),
  perfEp("Highlight Reel", "Compilation officielle de 20+ highlights de ta carrière",
    ["Tournage / récupération highlights",
     "10 highlights compilés",
     "15 highlights compilés",
     "20+ highlights compilés",
     "Reel publié (YouTube/Instagram)"], PERF_LESSONS.mvpIV),
  perfEp("Mentor Junior", "Mentorer un joueur junior sur une saison",
    ["Junior identifié + accord",
     "Sessions hebdomadaires",
     "Progression mesurée 3 mois",
     "Progression mesurée 6 mois",
     "Bilan saison + transformation"], PERF_LESSONS.mvpIV),
  perfEp("Tournament Champion", "Gagner un tournoi prestigieux avec ton équipe",
    ["Tournoi de niveau identifié",
     "Phase de poules dominée",
     "Quart / demi gagnés",
     "Finale gagnée",
     "Tournoi gagné documenté"], PERF_LESSONS.mvpIV),

  // ── MVP III (111-115) ──
  perfEp("Multi-Champ Run", "2 championnats / titres gagnés dans la même saison",
    ["Titre 1 gagné",
     "Préparation titre 2",
     "Phase régulière titre 2 dominée",
     "Finale titre 2 atteinte",
     "Titre 2 gagné"], PERF_LESSONS.mvpIII),
  perfEp("Captain Status", "Élu capitaine de ton équipe officielle",
    ["Leadership ressenti dans le vestiaire",
     "Reconnaissance des coéquipiers",
     "Reconnaissance du coach",
     "Élection officielle",
     "Brassard porté 1 saison complète"], PERF_LESSONS.mvpIII),
  perfEp("Statline Elite", "Saison avec 20+ pts / 8+ reb / 5+ ast moyenne",
    ["Tracking systématique",
     "5 matchs avec ces stats",
     "10 matchs avec ces stats",
     "20 matchs avec ces stats",
     "Saison complète à 20/8/5+"], PERF_LESSONS.mvpIII),
  perfEp("100-Point Quarter Class", "Equipe inscrit 30+ pts dans un quart avec toi sur le terrain",
    ["Quarter 22 pts collectifs",
     "Quarter 25 pts collectifs",
     "Quarter 28 pts collectifs",
     "Quarter 30 pts collectifs",
     "Documenté + analyse vidéo"], PERF_LESSONS.mvpIII),
  perfEp("Multi-Position Player", "Capable de jouer 3+ positions efficacement (PG/SG/SF par ex)",
    ["Position 1 maîtrisée",
     "Position 2 entraînée 10 matchs",
     "Position 2 maîtrisée",
     "Position 3 entraînée 10 matchs",
     "3 positions efficaces validées"], PERF_LESSONS.mvpIII),

  // ── MVP II (116-120) ──
  perfEp("Killer Instinct", "Inscrire le shoot décisif (clutch) dans 5 matchs serrés sur une saison",
    ["Match clutch 1 réussi",
     "Match clutch 2",
     "Match clutch 3",
     "Match clutch 4",
     "Match clutch 5 documenté"], PERF_LESSONS.mvpII),
  perfEp("70-Point Game", "Marquer 70+ points dans un match (territoire historique)",
    ["Match 62 points",
     "Match 65 points",
     "Match 68 points",
     "Conditions favorables identifiées",
     "70+ points documenté"], PERF_LESSONS.mvpII),
  perfEp("Coach Endorsed", "Coach professionnel ou ancien pro te valide comme talent / niveau",
    ["10 coachs / pros approchés",
     "3 validations obtenues",
     "1 mentor pro engagé",
     "Validation publique (lettre, vidéo)",
     "Crédibilité documentée"], PERF_LESSONS.mvpII),
  perfEp("League Top Scorer", "Meilleur scoreur de ta ligue sur une saison complète",
    ["Top 10 scoreurs",
     "Top 5 scoreurs",
     "Top 3 scoreurs",
     "Top 2 scoreurs",
     "Meilleur scoreur de la saison"], PERF_LESSONS.mvpII),
  perfEp("All-Star Game", "Sélectionné pour un All-Star Game / match des étoiles de ta ligue",
    ["Stats All-Star tier",
     "Reconnaissance régionale",
     "Nomination",
     "Sélection officielle",
     "Match joué + documenté"], PERF_LESSONS.mvpII),

  // ── MVP I (121-125) — Pro confirmé ──
  perfEp("Pro Contract", "Signer un contrat semi-pro ou pro (ligue rémunérée)",
    ["Niveau pro identifié",
     "Tryouts effectués",
     "Premières offres",
     "Négociation contrat",
     "Contrat signé"], PERF_LESSONS.mvpI),
  perfEp("National Recognition", "Sélectionné en équipe nationale (catégorie d'âge ou amateur)",
    ["Niveau régional confirmé",
     "Sélection inter-régionale",
     "Stage national",
     "Sélection officielle",
     "Match national joué"], PERF_LESSONS.mvpI),
  perfEp("Career Longevity", "5 ans de basket compétitif continu avec amélioration mesurable",
    ["2 ans validés",
     "3 ans validés",
     "4 ans validés",
     "5 ans validés",
     "Progression mesurable documentée"], PERF_LESSONS.mvpI),
  perfEp("Statline Mythic", "Saison avec 25+ pts / 10+ reb / 6+ ast moyenne",
    ["Tracking systématique",
     "10 matchs à ce niveau",
     "20 matchs à ce niveau",
     "30 matchs à ce niveau",
     "Saison complète à 25/10/6"], PERF_LESSONS.mvpI),
  perfEp("The MVP Court Test", "Démontrer maîtrise : titre + sélection + 70pts + 25/10/6 + clutch confirmé",
    ["Titre championnat gagné",
     "Sélection All-Star validée",
     "70 points en match accompli",
     "Stats 25/10/6 atteintes",
     "5 clutchs documentés"], PERF_LESSONS.mvpI),

  // ── HOF V (126-130) — Le territoire Kobe ──
  perfEp("81-Point Game", "Marquer 81+ points dans un match (Kobe vs Toronto, 2006)",
    ["70+ points déjà atteint",
     "Match 73 points",
     "Match 76 points",
     "Match 79 points",
     "81+ points documenté"], PERF_LESSONS.hofV),
  perfEp("Mamba Marathon", "Marathon de shoots : 1000 shoots en 1 journée",
    ["200 shoots cumulés",
     "500 shoots cumulés",
     "750 shoots cumulés",
     "900 shoots cumulés",
     "1000 shoots documenté + précision >50%"], PERF_LESSONS.hofV),
  perfEp("Career 1000 Games", "Jouer 1000 matchs basket compétitifs (toutes catégories)",
    ["500 matchs joués",
     "700 matchs joués",
     "850 matchs joués",
     "950 matchs joués",
     "1000 matchs documentés"], PERF_LESSONS.hofV),
  perfEp("Coaching Started", "Coacher une équipe sur une saison complète",
    ["Niveau coaching choisi",
     "Équipe constituée",
     "Premier match coaché",
     "Mi-saison coachée",
     "Saison complète + bilan"], PERF_LESSONS.hofV),
  perfEp("Documentary Career", "Documentaire / film de 30+ min sur ta carrière basket",
    ["Concept et plan défini",
     "Footage archive compilée",
     "Interviews avec coéquipiers/coachs",
     "Montage final",
     "Diffusion publique"], PERF_LESSONS.hofV),

  // ── HOF IV (131-135) ──
  perfEp("Multi-Title Year", "3+ titres gagnés dans la même saison (clubs, tournois, sélections)",
    ["Titre 1 gagné",
     "Titre 2 gagné",
     "Titre 3 gagné",
     "Saison documentée",
     "Bilan : transformation de l'année"], PERF_LESSONS.hofIV),
  perfEp("Camp Founder", "Créer un camp basket annuel (50+ participants)",
    ["Concept du camp défini",
     "1ère édition organisée (20 jeunes)",
     "2ème édition (35 jeunes)",
     "3ème édition (50+ jeunes)",
     "Camp pérenne établi"], PERF_LESSONS.hofIV),
  perfEp("Sponsorship", "Obtenir un sponsoring marque / équipementier",
    ["Identité publique construite (réseaux)",
     "Premier sponsor approché",
     "Négociations",
     "Contrat signé",
     "Première saison sponsorisée"], PERF_LESSONS.hofIV),
  perfEp("International Game", "Jouer un match international (autre pays, tournoi étranger)",
    ["Tournoi international identifié",
     "Sélection / qualification",
     "Voyage organisé",
     "Match joué à l'étranger",
     "Documenté + expérience"], PERF_LESSONS.hofIV),
  perfEp("Trained 50 Players", "Former 50 joueurs (camps, sessions individuelles, équipe coaché)",
    ["20 joueurs formés",
     "30 joueurs formés",
     "40 joueurs formés",
     "50 joueurs formés",
     "Témoignages + suivi progrès"], PERF_LESSONS.hofIV),

  // ── HOF III (136-140) ──
  perfEp("100-Point Game", "Marquer 100+ points dans un match (territoire Wilt Chamberlain)",
    ["81 points atteint",
     "Match 85 points",
     "Match 90 points",
     "Match 95 points",
     "100+ points documenté"], PERF_LESSONS.hofIII),
  perfEp("Half-Court Logo Shot", "Marquer un shoot depuis le rond central en match officiel",
    ["Logo shots drillés 100 fois",
     "Match avec attempt manqué",
     "Match avec attempt proche",
     "Premier logo shot réussi",
     "5 logo shots réussis carrière"], PERF_LESSONS.hofIII),
  perfEp("Career All-Time Top", "Top 10 all-time de ta ligue / club (points cumulés ou récord)",
    ["Top 100 all-time atteint",
     "Top 50 all-time",
     "Top 25 all-time",
     "Top 15 all-time",
     "Top 10 all-time documenté"], PERF_LESSONS.hofIII),
  perfEp("Buzzer Beater Master", "Faire 10 buzzer beaters (game-winners au son de la sirène) dans ta carrière",
    ["3 buzzer beaters validés",
     "5 buzzer beaters",
     "7 buzzer beaters",
     "9 buzzer beaters",
     "10 buzzer beaters documentés"], PERF_LESSONS.hofIII),
  perfEp("Hall of Fame Vote", "Nommé / voté pour un Hall of Fame régional ou club",
    ["Reconnaissance acquise",
     "Nomination effectuée",
     "Vote en cours",
     "Cérémonie d'intronisation",
     "Hall of Fame documenté"], PERF_LESSONS.hofIII),

  // ── HOF II (141-145) — Maîtrise totale ──
  perfEp("Player to Coach Pro", "Transition réussie de joueur à coach pro (head coach ou assistant)",
    ["Diplôme coaching obtenu",
     "Assistant coach engagé",
     "1 an d'assistanat",
     "Head coach (junior, équipe, club)",
     "Saison complète comme head coach"], PERF_LESSONS.hofII),
  perfEp("Academy Founded", "Fonder ta propre académie / club basket",
    ["Structure juridique créée",
     "Premier lieu / gymnase",
     "Premières inscriptions",
     "1 an d'activité",
     "Académie pérenne (3+ ans)"], PERF_LESSONS.hofII),
  perfEp("Olympic Path", "Participer à un événement de niveau olympique (qualification, tournoi)",
    ["Sélection régionale",
     "Sélection nationale",
     "Qualifications tournoi",
     "Participation événement majeur",
     "Documenté à vie"], PERF_LESSONS.hofII),
  perfEp("Brand Created", "Créer ta marque / ligne signature (chaussures, vêtements, équipement)",
    ["Concept marque défini",
     "Premiers prototypes",
     "Lancement officiel",
     "100 premières ventes",
     "Marque établie"], PERF_LESSONS.hofII),
  perfEp("Career Stats Legend", "Statistiques carrière dans les légendes (10 000+ pts cumulés)",
    ["5000 pts carrière",
     "7500 pts carrière",
     "8500 pts carrière",
     "9500 pts carrière",
     "10 000+ pts documentés"], PERF_LESSONS.hofII),

  // ── HOF I (146-150) — Apex absolu, la légende Kobe ──
  perfEp("The Mamba Shot", "Reproduire 'The Mamba Shot' — game-winner impossible sous double-team",
    ["Drills sous pression maxi",
     "10 game-winners sous pression",
     "20 game-winners sous double-team simulé",
     "Match avec attempt sous double-team",
     "Game-winner sous double-team réussi"], PERF_LESSONS.hofI),
  perfEp("Career Champion Multi", "5+ titres / championnats gagnés au cours de ta carrière",
    ["3 titres gagnés",
     "4 titres gagnés",
     "5 titres gagnés",
     "Stats légendaires",
     "Reconnaissance HOF possible"], PERF_LESSONS.hofI),
  perfEp("Hall of Fame Official", "Intronisé dans un Hall of Fame officiel (national, ligue majeure)",
    ["Career validée par les stats",
     "Nomination officielle",
     "Vote / élection",
     "Cérémonie d'intronisation",
     "HOF officiel à vie"], PERF_LESSONS.hofI),
  perfEp("Legacy 1000 Players", "Influencer / former 1000+ joueurs au cours de ta vie",
    ["100 joueurs formés",
     "300 joueurs formés",
     "500 joueurs formés",
     "750 joueurs formés",
     "1000+ joueurs documentés"], PERF_LESSONS.hofI),
  perfEp("The Court Legacy", "Devenir une référence basket de ta région — méthode + transmission + impact",
    ["Carrière joueur accomplie",
     "Transition coach / mentor réussie",
     "Académie / structure pérenne",
     "Méthode codifiée publiée",
     "1000+ vies impactées documenté"], PERF_LESSONS.hofI),
];
const COURT_EPS = buildMambaRealmHybrid(COURT_SESSIONS, COURT_LESSONS, COURT_PERF);

/* ============================================================================
   ROYAUMES Mamba
============================================================================ */

const REALMS = [
  { id: "body",    name: "The Body",    sub: "la voie du fer",         glyph: "Dumbbell",    aura: "#e8485f", deep: "#3a0e1a", eps: BODY_EPS },
  { id: "engine",  name: "The Engine",  sub: "la voie du carburant",   glyph: "HeartPulse",  aura: "#3ab87a", deep: "#0e2a18", eps: ENGINE_EPS },
  { id: "hustle",  name: "The Hustle",  sub: "la voie du long jeu",    glyph: "Wallet",      aura: "#FDB927", deep: "#3a2a08", eps: HUSTLE_EPS },
  { id: "mind",    name: "The Mind",    sub: "la voie du focus",       glyph: "Brain",       aura: "#7a5ae0", deep: "#1f1438", eps: MIND_EPS },
  { id: "game",    name: "The Game",    sub: "la voie des marchés",    glyph: "TrendingUp",  aura: "#3aa8b8", deep: "#0e2a30", eps: GAME_EPS },
  { id: "court",   name: "The Court",   sub: "la voie du parquet",     glyph: "Target",      aura: "#FDB927", deep: "#3a1a08", eps: COURT_EPS },
];
const ICONS = { Dumbbell, HeartPulse, Wallet, Brain, TrendingUp, Target };

/* ============================================================================
   BOSS TESTS — 5 par royaume
============================================================================ */

const BOSS_TESTS_BY_REALM = {
  body: [
    { name: "The 4 AM Test", lore: "Lève-toi à 4h. Fais ta session. Recouche-toi. Personne ne verra. Toi tu sauras." },
    { name: "The Pain Cave", lore: "Une session double : matin + soir. Mêmes exercices, dose entière." },
    { name: "The Closer", lore: "Ta dernière séance de la semaine. Quand tu es à plat. C'est là que ça compte." },
    { name: "The Last Shot", lore: "Test PR sur 3 exercices clés. Un seul essai. Pas de deuxième chance." },
    { name: "Hall of Fame Entry", lore: "Une session complète. 4h. Filmée. C'est ton héritage." },
  ],
  engine: [
    { name: "The 30-Day Reset", lore: "30 jours sans une seule entorse. Sommeil, eau, mouvement, nourriture. Tout." },
    { name: "The Discipline Test", lore: "Routine matinale parfaite — 21 jours sans rater une fois." },
    { name: "The Detox", lore: "60 jours sans alcool, sans sucre ajouté, sans junk." },
    { name: "The Athlete Protocol", lore: "1 semaine en mode pro : 8h sommeil, 3L eau, 0 alcool, 10k pas. Chaque jour." },
    { name: "Hall of Fame Entry", lore: "90 jours d'habitudes parfaites. Documentés. Mesurés." },
  ],
  hustle: [
    { name: "The Audit", lore: "30 jours de tracking parfait. Chaque euro. Sans exception." },
    { name: "The Save", lore: "Mettre de côté 20% des revenus du mois. Sans toucher. Sans dépenser." },
    { name: "The Invest", lore: "DCA mensuel ETF lancé et tenu pendant 6 mois. Sans paniquer." },
    { name: "The Plan", lore: "Plan financier écrit, complet, exécutable. Sur 10 ans." },
    { name: "Hall of Fame Entry", lore: "1 an de discipline. Net worth en hausse. Plan exécuté." },
  ],
  mind: [
    { name: "The Read", lore: "12 livres en 90 jours. Notes prises. Idées appliquées." },
    { name: "The Sit", lore: "30 jours de méditation 20 min/jour. Sans skip." },
    { name: "The Write", lore: "100 jours de morning pages consécutives. 3 pages chaque matin." },
    { name: "The Craft", lore: "Maîtriser une compétence à partir de zéro. 6 mois. Test final public." },
    { name: "Hall of Fame Entry", lore: "1 livre fini, 1 compétence maîtrisée, 1 transmission. C'est l'esprit." },
  ],
  game: [
    { name: "The Backtest", lore: "200 occurrences backtestées. Stats calculées. Stratégie validée." },
    { name: "The Paper Run", lore: "30 jours de paper trading parfait. Aucune entorse." },
    { name: "The First Real", lore: "10 trades réels. Stop respecté à 100%. Journal complet." },
    { name: "The Drawdown", lore: "Survivre à 5 pertes consécutives sans dévier. Sizing intact." },
    { name: "Hall of Fame Entry", lore: "1 an de track record. Expectancy positive. Stratégie pérenne." },
  ],
  court: [
    { name: "The 1000 Shots", lore: "1000 shoots dans une journée. Comme Kobe. Pas une excuse, pas une pause." },
    { name: "The Closer", lore: "Game-winner réussi. Pression maximale. Le shoot que tout le monde refuse, toi tu le prends." },
    { name: "The 50-Burger", lore: "50 points dans un match officiel. Score pour le score. Pour prouver." },
    { name: "The Championship", lore: "Titre gagné avec ton équipe. Trophée soulevé. Bannière accrochée." },
    { name: "Hall of Fame Entry", lore: "Ton 81 points game. Ton legacy game. Le match dont on parlera dans 30 ans." },
  ],
};

/* ============================================================================
   ÉTAT & HELPERS
============================================================================ */

const todayStr = () => new Date().toISOString().slice(0, 10);
const yesterdayStr = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); };
const currentHour = () => new Date().getHours();
const isMambaHour = () => currentHour() < 7;
let _id = 0; const uid = (p = "c") => `${p}${Date.now()}_${_id++}`;

const getRealm = (id) => REALMS.find((r) => r.id === id) || REALMS[0];
const realmProg = (s, id) => s.prog[id] || 0;
const realmDefeated = (s, id) => (s.bosses && s.bosses[id]) || 0;
const realmRank = (s, id) => rankFor(realmProg(s, id));
const realmBoss = (s, id) => bossPendingFor(realmProg(s, id), realmDefeated(s, id));
const gameNotesCount = (s) => Object.values(s.notes || {}).reduce((a, m) => a + Object.values(m).filter((t) => t && t.trim()).length, 0);

const DEFAULT_STATE = {
  prog: {}, partial: {}, notes: {}, bosses: {}, mambaPoints: 0,
  meta: { streak: 0, lastDay: null, dailyXP: 0, dailyDay: null, goal: 100, active: "body" },
};

/* ============================================================================
   TROPHIES (récompenses Mamba)
============================================================================ */

const TROPHIES = [
  { id: "t1",  name: "Day One",          desc: "1 épreuve",               t: (c) => c.total >= 1 },
  { id: "t2",  name: "Locked In",        desc: "Streak 7 jours",          t: (c) => c.streak >= 7 },
  { id: "t3",  name: "30-Day Mamba",     desc: "Streak 30 jours",         t: (c) => c.streak >= 30 },
  { id: "t4",  name: "Marathon",         desc: "Streak 90 jours",         t: (c) => c.streak >= 90 },
  { id: "t5",  name: "Year One",         desc: "Streak 365 jours",        t: (c) => c.streak >= 365 },
  { id: "t6",  name: "Veteran",          desc: "25 épreuves",             t: (c) => c.total >= 25 },
  { id: "t7",  name: "All-Star Caliber", desc: "100 épreuves",            t: (c) => c.total >= 100 },
  { id: "t8",  name: "4 AM Club",        desc: "10 épreuves avant 7h",   t: (c) => c.mamba >= 10 },
  { id: "t9",  name: "First Boss Down",  desc: "1 Boss Test vaincu",      t: (c) => c.bosses >= 1 },
  { id: "t10", name: "Five-Time Killer", desc: "5 Boss Tests vaincus",    t: (c) => c.bosses >= 5 },
  { id: "t11", name: "All-Star Tier",    desc: "Atteindre All-Star",      t: (c) => c.bestTier >= 3 },
  { id: "t12", name: "MVP Tier",         desc: "Atteindre MVP",           t: (c) => c.bestTier >= 4 },
  { id: "t13", name: "Hall of Fame",     desc: "Atteindre Hall of Fame",  t: (c) => c.bestTier >= 5 },
  { id: "t14", name: "Polymath",         desc: "Toucher aux 5 royaumes",  t: (c) => c.touched >= 5 },
  { id: "t15", name: "Game Notes",       desc: "50 entrées Game Notes",   t: (c) => c.notes >= 50 },
  { id: "t16", name: "Mamba Out",        desc: "Finir 1 royaume",         t: (c) => c.finished >= 1 },
];
function trophyCtx(s) {
  const total = REALMS.reduce((a, r) => a + realmProg(s, r.id), 0);
  const bestTier = Math.max(0, ...REALMS.map((r) => realmRank(s, r.id).tierIdx));
  const bosses = Object.values(s.bosses || {}).reduce((a, b) => a + b, 0);
  const touched = REALMS.filter((r) => realmProg(s, r.id) > 0).length;
  const finished = REALMS.filter((r) => realmProg(s, r.id) >= TOTAL_EPS).length;
  return { total, streak: s.meta.streak, bestTier, bosses, touched, finished,
    notes: gameNotesCount(s), mamba: s.mambaPoints || 0 };
}

/* ============================================================================
   IDENTITÉ VISUELLE MAMBA
============================================================================ */

const C = {
  bg: "#0a0a0a", ink: "#f0f0f0", mute: "#888", faint: "#555",
  gold: "#FDB927",     // Lakers gold
  purple: "#552583",   // Lakers purple
  panel: "rgba(255,255,255,0.04)", line: "rgba(255,255,255,0.08)",
  red: "#e8485f",
};

/* ── Star (remplace Sigil hexagonal) ─────────────────────────────────────── */

function Star({ size, aura, state }) {
  // Étoile à 5 branches façon basketball — moderne, sportif
  const fill = state === "done" ? aura : "transparent";
  const stroke = state === "locked" ? "rgba(255,255,255,0.15)" : state === "current" ? C.gold : aura;
  const points = "50,5 61,38 96,38 67,59 78,93 50,72 22,93 33,59 4,38 39,38";
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {state === "current" && (
        <polygon points={points} fill="none" stroke={C.gold} strokeWidth="2.5"
          style={{ filter: `drop-shadow(0 0 12px ${C.gold})`, opacity: 0.95 }} />
      )}
      <polygon points={points} fill={fill} fillOpacity={state === "done" ? 0.92 : 1}
        stroke={stroke} strokeWidth="2.5" strokeLinejoin="round"
        style={state === "done" ? { filter: `drop-shadow(0 0 12px ${aura}aa)` } : {}} />
    </svg>
  );
}

function MambaSnake({ aura, size = 80 }) {
  // Logo Black Mamba stylisé
  return (
    <div style={{ width: size, height: size, position: "relative" }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <defs>
          <linearGradient id={`snake-${aura.replace('#','')}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="50%" stopColor={aura} />
            <stop offset="100%" stopColor={aura} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {/* Serpent stylisé */}
        <path d="M 20 80 Q 30 60 50 65 Q 70 70 65 50 Q 60 30 45 35 Q 30 40 35 25 Q 40 15 55 18"
          stroke={`url(#snake-${aura.replace('#','')})`} strokeWidth="6" fill="none" strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${aura}aa)` }} />
        <circle cx="55" cy="18" r="3" fill="#fff" />
        <circle cx="56" cy="18" r="1.2" fill={C.bg} />
        {/* Langue */}
        <path d="M 58 16 L 64 13 M 58 16 L 64 19" stroke={aura} strokeWidth="1.2" fill="none" />
      </svg>
    </div>
  );
}

function MambaButton({ aura, children, onClick, disabled }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button onClick={onClick} disabled={disabled}
      onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      style={{ width: "100%", border: "none", padding: 0, background: "none",
        cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.4 : 1 }}>
      <div style={{
        padding: "16px 18px", borderRadius: 4,
        background: `linear-gradient(180deg, ${aura}, ${aura}cc)`,
        color: "#0a0a0a", fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif",
        fontWeight: 700, fontSize: 17, letterSpacing: 3, textTransform: "uppercase", textAlign: "center",
        boxShadow: pressed ? `inset 0 0 14px rgba(0,0,0,0.4)` : `0 0 24px ${aura}66, inset 0 1px 0 rgba(255,255,255,0.3)`,
        transform: pressed ? "translateY(2px)" : "none", transition: "all .1s",
      }}>{children}</div>
    </button>
  );
}

function Burst({ aura }) {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 80, display: "grid", placeItems: "center" }}>
      <div style={{ position: "absolute", width: 80, height: 80, borderRadius: "50%",
        border: `2px solid ${aura}`, animation: "ring 1s ease-out forwards" }} />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return (
          <span key={i} style={{
            position: "absolute", width: 8, height: 8, background: C.gold,
            ["--tx"]: `${Math.cos(a) * (100 + Math.random() * 60)}px`,
            ["--ty"]: `${Math.sin(a) * (100 + Math.random() * 60)}px`,
            animation: `shard .9s ${Math.random() * 0.15}s ease-out forwards`,
          }} />
        );
      })}
    </div>
  );
}

function LessonPanel({ lesson, aura, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  if (!lesson) return null;
  return (
    <div style={{ marginTop: 20, padding: "16px 18px", borderRadius: 6,
      background: `linear-gradient(180deg, ${C.gold}0c, transparent)`,
      borderLeft: `3px solid ${C.gold}`, border: `1px solid ${C.gold}33`, borderLeftWidth: 3 }}>
      <button onClick={() => setOpen((o) => !o)}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 8,
          background: "none", border: "none", padding: 0, cursor: "pointer", color: C.gold }}>
        <Target size={15} />
        <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
          fontSize: 14, letterSpacing: 3, flex: 1, textAlign: "left" }}>THE LESSON</span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && (
        <div style={{ marginTop: 14 }}>
          <p style={{ fontSize: 14, lineHeight: 1.55, color: C.ink, margin: 0, fontWeight: 500 }}>
            {lesson.intro}
          </p>
          {lesson.points && (
            <ul style={{ margin: "14px 0 0", padding: 0, listStyle: "none",
              display: "flex", flexDirection: "column", gap: 8 }}>
              {lesson.points.map((p, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 13.5, lineHeight: 1.5, color: C.ink }}>
                  <span style={{ color: aura, marginTop: 1, flexShrink: 0, fontWeight: 700 }}>▸</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
          {lesson.kobe && (
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px dashed ${C.gold}33`,
              display: "flex", gap: 9, alignItems: "flex-start" }}>
              <Quote size={14} color={C.gold} style={{ marginTop: 3, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: 13, fontStyle: "italic", color: C.gold, lineHeight: 1.55, margin: 0, fontWeight: 500 }}>
                  "{lesson.kobe}"
                </p>
                <p style={{ fontSize: 10, color: C.mute, marginTop: 4, letterSpacing: 1, textTransform: "uppercase" }}>
                  — Kobe Bryant
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ── Top HUD ─────────────────────────────────────────────────────────────── */

function HUD({ meta, rank, realm, boss, mambaPoints }) {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 30, maxWidth: 460, margin: "0 auto",
      background: "rgba(10,10,10,0.92)", backdropFilter: "blur(10px)",
      borderBottom: `1px solid ${C.line}`, padding: "12px 18px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Flame size={16} color="#ff5a3a" />
          <span style={{ ...stat, color: "#ff5a3a" }}>{meta.streak}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Zap size={15} color={C.gold} />
          <span style={{ ...stat, color: C.gold }}>{mambaPoints || 0}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ color: realm.aura, fontSize: 13, fontWeight: 700 }}>●</span>
          <span style={{ ...stat, color: realm.aura, fontSize: 13 }}>{realm.name}</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
            fontSize: 13, color: rank.color, letterSpacing: 2 }}>
            {rank.label.toUpperCase()}
          </div>
          <div style={{ fontSize: 10, color: C.faint, marginTop: 1 }}>{meta.dailyXP}/{meta.goal} today</div>
        </div>
      </div>
      {boss && (
        <div style={{ marginTop: 9, padding: "5px 10px", borderRadius: 3,
          background: `${TIERS[boss.tierIdx + 1].color}1f`,
          borderLeft: `3px solid ${TIERS[boss.tierIdx + 1].color}`,
          display: "flex", alignItems: "center", gap: 7, fontSize: 11,
          color: TIERS[boss.tierIdx + 1].color,
          fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, letterSpacing: 2 }}>
          <Trophy size={13} /> BOSS TEST AWAITS
        </div>
      )}
      {isMambaHour() && (
        <div style={{ marginTop: 7, padding: "4px 9px", borderRadius: 3,
          background: `${C.gold}15`, borderLeft: `3px solid ${C.gold}`,
          display: "flex", alignItems: "center", gap: 6, fontSize: 10,
          color: C.gold, fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", letterSpacing: 1.5 }}>
          <Sunrise size={12} /> 4 AM CLUB — BONUS +50% XP
        </div>
      )}
    </div>
  );
}

/* ── Le parcours ─────────────────────────────────────────────────────────── */

function Path({ realm, state, onOpen, onPickRealm, onFightBoss }) {
  const Glyph = ICONS[realm.glyph] || Dumbbell;
  const prog = realmProg(state, realm.id);
  const rank = realmRank(state, realm.id);
  const boss = realmBoss(state, realm.id);
  const partialMap = (state.partial && state.partial[realm.id]) || {};
  const WINDOW = 6;

  const rows = [];
  const start = Math.max(0, prog - 1);
  const end = Math.min(realm.eps.length, prog + WINDOW);
  for (let n = start; n < end; n++) {
    const ep = realm.eps[n];
    const loc = locate(n);
    rows.push({
      n, ep, ...loc,
      st: n < prog ? "done" : n === prog ? "current" : "locked",
    });
  }

  let lastDiv = -1;
  let lastTier = -1;
  const els = [];

  rows.forEach((r, k) => {
    if (r.tierIdx !== lastTier) {
      lastTier = r.tierIdx;
      els.push(
        <div key={`t${r.tierIdx}`} style={{ textAlign: "center", margin: "32px 0 6px" }}>
          <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
            fontSize: 22, letterSpacing: 6, color: TIERS[r.tierIdx].color }}>
            {TIERS[r.tierIdx].name.toUpperCase()}
          </div>
          <div style={{ width: 40, height: 2, background: TIERS[r.tierIdx].color, margin: "6px auto" }} />
        </div>
      );
    }
    if (r.divIdx !== lastDiv) {
      lastDiv = r.divIdx;
      els.push(
        <div key={`d${r.tierIdx}-${r.divIdx}`} style={{ display: "flex", alignItems: "center",
          gap: 12, margin: "20px 0 14px" }}>
          <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${C.gold}55)` }} />
          <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
            fontSize: 13, letterSpacing: 3, color: C.gold }}>
            DIV {ROMAN[r.divIdx]}
          </span>
          <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${C.gold}55, transparent)` }} />
        </div>
      );
    }

    const totalSub = r.ep.tasks ? r.ep.tasks.length : 0;
    const subDone = (partialMap[r.n] || []).filter(Boolean).length;
    const showSubBadge = r.st === "current" && totalSub > 1;
    const isLast = k === rows.length - 1;
    const accessible = r.st !== "locked";

    els.push(
      <div key={r.n} style={{ position: "relative", display: "flex",
        justifyContent: "center", padding: "8px 0" }}>
        {!isLast && (
          <div style={{ position: "absolute", top: "50%", bottom: -16, width: 2,
            left: "calc(50% - 1px)",
            background: r.st === "locked" ? "rgba(255,255,255,0.06)" : `linear-gradient(${realm.aura}, ${realm.aura}33)` }} />
        )}
        <button onClick={() => accessible && onOpen(r)} style={{ position: "relative", border: "none",
          background: "none", padding: 0, cursor: accessible ? "pointer" : "default" }}>
          {r.st === "current" && (
            <div style={{ position: "absolute", inset: -12, borderRadius: "50%",
              border: `1.5px solid ${C.gold}88`, animation: "pulse 2s ease-in-out infinite" }} />
          )}
          <Star size={r.st === "current" ? 80 : 60} aura={realm.aura}
            state={r.st === "current" ? "current" : r.st === "done" ? "done" : "locked"} />
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            {r.st === "locked" ? <Lock size={16} color="rgba(255,255,255,0.25)" />
              : r.st === "done" ? <Check size={22} color="#0a0a0a" strokeWidth={3.5} />
              : <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                fontSize: 18, color: C.gold }}>{r.epIdx + 1}</span>}
          </div>
          {showSubBadge && (
            <div style={{ position: "absolute", bottom: -10, left: "50%", transform: "translateX(-50%)",
              fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 10,
              color: C.gold, background: C.bg, border: `1px solid ${C.gold}88`,
              padding: "2px 7px", borderRadius: 3, whiteSpace: "nowrap", letterSpacing: 1 }}>
              {subDone}/{totalSub}
            </div>
          )}
        </button>
      </div>
    );

    // Boss button entre tiers
    if ((r.n + 1) % 25 === 0 && r.tierIdx < 5 && boss && boss.tierIdx === r.tierIdx) {
      els.push(
        <button key={`boss-${r.tierIdx}`} onClick={onFightBoss} style={{
          margin: "20px auto", padding: "16px 24px", borderRadius: 4, cursor: "pointer",
          textAlign: "center", background: `linear-gradient(135deg, ${TIERS[r.tierIdx + 1].color}, ${TIERS[r.tierIdx].color})`,
          border: "none", color: "#0a0a0a",
          boxShadow: `0 0 30px ${TIERS[r.tierIdx + 1].color}88`,
          animation: "pulseGuard 2s ease-in-out infinite",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center" }}>
            <Trophy size={18} />
            <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
              fontSize: 16, letterSpacing: 3 }}>BOSS TEST</span>
          </div>
        </button>
      );
    }
  });

  return (
    <div style={{ maxWidth: 460, margin: "0 auto" }}>
      <div style={{ padding: "20px 18px", display: "flex", alignItems: "center", gap: 14,
        background: `linear-gradient(160deg, ${realm.deep}, transparent)`,
        borderBottom: `1px solid ${C.line}` }}>
        <div style={{ width: 50, height: 50, display: "grid", placeItems: "center",
          borderRadius: 4, background: `${realm.aura}15`, borderLeft: `3px solid ${realm.aura}` }}>
          <Glyph size={24} color={realm.aura} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
            fontSize: 24, color: C.ink, letterSpacing: 3 }}>{realm.name.toUpperCase()}</div>
          <div style={{ fontSize: 11, color: realm.aura, letterSpacing: 2, marginTop: 1,
            textTransform: "uppercase" }}>
            {rank.label} · {prog}/{TOTAL_EPS}
          </div>
        </div>
        <button onClick={onPickRealm} style={ghost(realm.aura)}>
          <Compass size={14} /> REALMS
        </button>
      </div>

      <div style={{ padding: "10px 18px 36px" }}>
        {els}
        {prog >= TOTAL_EPS ? (
          <div style={{ marginTop: 32, textAlign: "center", color: C.gold,
            fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: 4 }}>
            ★ HALL OF FAME ★
          </div>
        ) : (
          <div style={{ marginTop: 24, textAlign: "center", color: C.faint, fontSize: 12,
            fontStyle: "italic", letterSpacing: 1 }}>
            {TOTAL_EPS - prog} more before Hall of Fame.
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Realms screen ───────────────────────────────────────────────────────── */

function Realms({ state, onPick }) {
  return (
    <div style={{ maxWidth: 460, margin: "0 auto", padding: "24px 18px" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", padding: 18,
        borderLeft: `3px solid ${C.gold}`, background: C.panel }}>
        <MambaSnake aura={C.gold} size={72} />
        <div>
          <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
            fontSize: 22, color: C.ink, letterSpacing: 3 }}>MAMBA MENTALITY</div>
          <div style={{ fontSize: 12, color: C.mute, marginTop: 4, fontStyle: "italic" }}>
            "Be obsessed with the process."
          </div>
        </div>
      </div>

      <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
        fontSize: 16, letterSpacing: 4, color: C.mute, margin: "30px 0 14px", textAlign: "center" }}>
        YOUR REALMS
      </div>
      <div style={{ display: "grid", gap: 11 }}>
        {REALMS.map((d) => {
          const G = ICONS[d.glyph] || Dumbbell;
          const prog = realmProg(state, d.id);
          const rank = realmRank(state, d.id);
          const on = state.meta.active === d.id;
          const pct = Math.round((prog / TOTAL_EPS) * 100);
          return (
            <button key={d.id} onClick={() => onPick(d.id)} style={{
              position: "relative", overflow: "hidden", textAlign: "left", cursor: "pointer",
              padding: "16px 18px 16px 22px", borderRadius: 4,
              background: on ? `linear-gradient(120deg, ${d.deep}, ${C.panel})` : C.panel,
              borderLeft: `3px solid ${d.aura}`,
              border: `1px solid ${on ? d.aura + "55" : C.line}`,
              display: "flex", gap: 14, alignItems: "center",
            }}>
              <div style={{ width: 42, height: 42, display: "grid", placeItems: "center",
                borderRadius: 4, background: `${d.aura}15` }}>
                <G size={20} color={d.aura} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                    fontSize: 19, color: C.ink, letterSpacing: 2 }}>
                    {d.name.toUpperCase()}
                  </span>
                  <span style={{ fontSize: 11, color: rank.color, letterSpacing: 1.5,
                    fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700 }}>
                    {rank.label.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontSize: 10, color: C.mute, marginTop: 3, letterSpacing: 1,
                  fontStyle: "italic" }}>
                  {d.sub}
                </div>
                <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2,
                  marginTop: 8, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: d.aura }} />
                </div>
                <div style={{ fontSize: 11, color: C.faint, marginTop: 5, letterSpacing: 0.5 }}>
                  {prog}/{TOTAL_EPS} · {pct}%
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Trophies ────────────────────────────────────────────────────────────── */

function Trophies({ state }) {
  const ctx = trophyCtx(state);
  const owned = TROPHIES.filter((r) => r.t(ctx)).length;
  return (
    <div style={{ maxWidth: 460, margin: "0 auto", padding: "24px 18px" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
          fontSize: 24, color: C.ink, letterSpacing: 6 }}>THE TROPHY CASE</div>
        <div style={{ fontSize: 11, color: C.mute, marginTop: 5, letterSpacing: 2 }}>
          {owned} / {TROPHIES.length} EARNED
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 24 }}>
        {TROPHIES.map((r) => {
          const got = r.t(ctx);
          return (
            <div key={r.id} style={{
              padding: "18px 12px", borderRadius: 4, textAlign: "center",
              background: got ? `linear-gradient(180deg, ${C.gold}15, transparent)` : C.panel,
              borderLeft: `3px solid ${got ? C.gold : "transparent"}`,
              border: `1px solid ${got ? C.gold + "44" : C.line}`,
              opacity: got ? 1 : 0.5,
            }}>
              <div style={{ display: "grid", placeItems: "center", position: "relative" }}>
                <Star size={50} aura={got ? C.gold : "#444"} state={got ? "done" : "locked"} />
                {!got && (
                  <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
                    <Lock size={14} color="rgba(255,255,255,0.3)" />
                  </div>
                )}
              </div>
              <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                fontSize: 13, color: got ? C.gold : C.mute, marginTop: 10, letterSpacing: 1.5 }}>
                {r.name.toUpperCase()}
              </div>
              <div style={{ fontSize: 10, color: C.faint, marginTop: 4 }}>{r.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Standings (équivalent Ascension) ────────────────────────────────────── */

function Standings({ state }) {
  return (
    <div style={{ maxWidth: 460, margin: "0 auto", padding: "24px 18px" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
          fontSize: 24, color: C.ink, letterSpacing: 6 }}>STANDINGS</div>
        <div style={{ fontSize: 11, color: C.mute, marginTop: 5, letterSpacing: 2 }}>
          OFFICIAL STATUS BY REALM
        </div>
      </div>
      <div style={{ marginTop: 22, display: "grid", gap: 12 }}>
        {REALMS.map((r) => {
          const prog = realmProg(state, r.id);
          const rank = realmRank(state, r.id);
          const G = ICONS[r.glyph] || Dumbbell;
          const tierProg = ((prog % 25) / 25) * 100;
          return (
            <div key={r.id} style={{ padding: 16, borderRadius: 4, background: C.panel,
              borderLeft: `3px solid ${rank.color}`, border: `1px solid ${C.line}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <G size={18} color={r.aura} />
                <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                  fontSize: 17, color: C.ink, flex: 1, letterSpacing: 2 }}>
                  {r.name.toUpperCase()}
                </span>
                <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                  fontSize: 13, color: rank.color, letterSpacing: 2 }}>
                  {rank.label.toUpperCase()}
                </span>
              </div>
              <div style={{ height: 5, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ width: `${tierProg}%`, height: "100%", background: rank.color }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6,
                fontSize: 11, color: C.faint, letterSpacing: 0.5 }}>
                <span>{prog}/{TOTAL_EPS}</span>
                <span>{rank.finished ? "DONE" :
                  `${25 - (prog % 25)} before ${TIERS[Math.min(5, rank.tierIdx + 1)].name}`}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
        fontSize: 16, letterSpacing: 4, color: C.mute, margin: "28px 0 14px", textAlign: "center" }}>
        TIERS
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {TIERS.map((t) => (
          <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 13, padding: "11px 14px",
            borderRadius: 4, background: C.panel, borderLeft: `3px solid ${t.color}` }}>
            <Star size={32} aura={t.color} state="done" />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                fontSize: 15, color: t.color, letterSpacing: 2 }}>
                {t.name.toUpperCase()}
              </div>
              <div style={{ fontSize: 10, color: C.faint, marginTop: 2 }}>
                5 divs ({ROMAN.join(" → ")}) — 25 episodes
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Stats (équivalent Annales) ─────────────────────────────────────────── */

function Stats({ state, actions }) {
  const total = REALMS.reduce((a, r) => a + realmProg(state, r.id), 0);
  const bestRank = REALMS.reduce((best, r) => {
    const rk = realmRank(state, r.id);
    return rk.tierIdx > best.tierIdx ? rk : best;
  }, rankFor(0));
  const bosses = Object.values(state.bosses || {}).reduce((a, b) => a + b, 0);
  const cards = [
    { v: state.meta.streak, l: "STREAK" },
    { v: total, l: "EPISODES" },
    { v: bestRank.label, l: "TOP TIER" },
    { v: `${bosses}/25`, l: "BOSSES DOWN" },
    { v: state.mambaPoints || 0, l: "MAMBA POINTS" },
    { v: gameNotesCount(state), l: "GAME NOTES" },
  ];
  return (
    <div style={{ maxWidth: 460, margin: "0 auto", padding: "26px 18px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <MambaSnake aura={bestRank.color} size={84} />
        <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
          fontSize: 22, color: C.ink, letterSpacing: 4 }}>STATS</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 22 }}>
        {cards.map((t, i) => (
          <div key={i} style={{ padding: 16, borderRadius: 4, background: C.panel,
            borderLeft: `3px solid ${C.gold}` }}>
            <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
              fontSize: 21, color: C.gold, letterSpacing: 1 }}>
              {t.v}
            </div>
            <div style={{ fontSize: 10, color: C.mute, marginTop: 3, letterSpacing: 2 }}>{t.l}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, padding: 16, borderRadius: 4, background: C.panel,
        borderLeft: `3px solid ${C.gold}` }}>
        <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
          fontSize: 13, letterSpacing: 2, color: C.mute, marginBottom: 12 }}>
          DAILY GOAL · {state.meta.goal} XP
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[50, 100, 150, 200].map((g) => (
            <button key={g} onClick={() => actions.setGoal(g)} style={{ flex: 1, padding: "9px 0",
              borderRadius: 3, cursor: "pointer",
              border: `1px solid ${state.meta.goal === g ? C.gold : C.line}`,
              background: state.meta.goal === g ? `${C.gold}25` : "transparent",
              color: state.meta.goal === g ? C.gold : C.faint,
              fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 1 }}>
              {g}
            </button>
          ))}
        </div>
      </div>

      <button onClick={actions.reset} style={{ width: "100%", marginTop: 16, padding: 13,
        borderRadius: 3, cursor: "pointer", background: "transparent",
        border: "1px solid rgba(232,72,95,0.4)", color: C.red,
        fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2 }}>
        WIPE THE BOARD
      </button>
      <p style={{ textAlign: "center", fontSize: 10, color: C.faint, marginTop: 12,
        fontStyle: "italic", letterSpacing: 1 }}>
        Your run is saved automatically. Mamba out.
      </p>
    </div>
  );
}

/* ── Sheets / Modals ─────────────────────────────────────────────────────── */

function QuestSheet({ realm, row, partial, notes, onClose, onToggleSub, onComplete, onWriteNotes }) {
  const ep = row.ep;
  const subs = ep.tasks || [];
  const isDone = row.st === "done";
  const subState = isDone ? subs.map(() => true) : (partial || subs.map(() => false));
  const allDone = subs.length === 0 ? true : subState.every(Boolean);
  const subDoneCount = subState.filter(Boolean).length;
  const xp = 20 + row.tierIdx * 15 + row.divIdx * 3;
  const tagLabel = `${TIERS[row.tierIdx].name.toUpperCase()} ${ROMAN[row.divIdx]} · EPISODE ${row.epIdx + 1}/5`;

  return (
    <div onClick={onClose} style={sheetWrap}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "#0e0e10", width: "100%", maxWidth: 460,
        borderRadius: "16px 16px 0 0", padding: "20px 20px 28px",
        borderTop: `2px solid ${realm.aura}`,
        boxShadow: `0 -20px 60px ${realm.aura}22`,
        maxHeight: "92vh", overflowY: "auto",
      }}>
        <div style={{ width: 38, height: 4, background: C.line, borderRadius: 3,
          margin: "0 auto 18px" }} />

        <div style={{ display: "grid", placeItems: "center" }}>
          <Star size={62} aura={realm.aura} state={isDone ? "done" : "current"} />
        </div>
        <div style={{ textAlign: "center", fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif",
          fontWeight: 700, fontSize: 11, letterSpacing: 3, color: realm.aura, marginTop: 14 }}>
          {tagLabel}
          {ep.performance && (
            <span style={{ marginLeft: 8, padding: "2px 8px", background: C.gold + "22",
              border: `1px solid ${C.gold}88`, borderRadius: 3, color: C.gold,
              fontSize: 10, letterSpacing: 2 }}>
              PERFORMANCE
            </span>
          )}
        </div>
        <div style={{ textAlign: "center", fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif",
          fontWeight: 700, fontSize: 22, color: C.ink, marginTop: 6, lineHeight: 1.2, letterSpacing: 2 }}>
          {ep.title.toUpperCase()}
        </div>
        <div style={{ textAlign: "center", marginTop: 10 }}>
          <span style={{ background: C.gold + "15", color: C.gold, padding: "5px 13px", borderRadius: 3,
            fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 1.5 }}>
            +{xp} XP
          </span>
          {isMambaHour() && !isDone && (
            <span style={{ marginLeft: 6, background: C.gold + "30", color: C.gold,
              padding: "5px 11px", borderRadius: 3,
              fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 1 }}>
              4 AM × 1.5
            </span>
          )}
          {subs.length > 1 && !isDone && (
            <span style={{ marginLeft: 6, border: `1px solid ${C.line}`, color: C.mute,
              padding: "5px 11px", borderRadius: 3,
              fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 1 }}>
              {subDoneCount}/{subs.length}
            </span>
          )}
        </div>

        <LessonPanel lesson={ep.lesson} aura={realm.aura} defaultOpen={!isDone} />

        {subs.length > 0 && ep.performance ? (
          // ─── Vue PERFORMANCE : jalons de préparation + défi final mis en valeur ───
          <>
            <div style={{ marginTop: 22 }}>
              <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                fontSize: 12, letterSpacing: 3, color: C.mute, marginBottom: 10 }}>
                PRÉPARATION · COCHE AU FIL DES SEMAINES
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {subs.slice(0, -1).map((task, i) => {
                  const checked = subState[i];
                  return (
                    <button key={i} onClick={() => !isDone && onToggleSub(i)} style={{
                      display: "flex", alignItems: "flex-start", gap: 11, textAlign: "left",
                      padding: "10px 12px", borderRadius: 3,
                      background: checked ? `${realm.aura}12` : C.panel,
                      borderLeft: `3px solid ${checked ? realm.aura : C.line}`,
                      cursor: isDone ? "default" : "pointer",
                    }}>
                      <div style={{ width: 18, height: 18, borderRadius: 3, marginTop: 1, flexShrink: 0,
                        border: `1.5px solid ${checked ? realm.aura : C.faint}`,
                        background: checked ? realm.aura : "transparent",
                        display: "grid", placeItems: "center" }}>
                        {checked && <Check size={11} color="#0a0a0a" strokeWidth={3.5} />}
                      </div>
                      <span style={{ flex: 1, fontSize: 13, color: checked ? C.ink : C.mute, lineHeight: 1.4 }}>
                        {task}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{ marginTop: 18 }}>
              <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
                fontSize: 13, letterSpacing: 4, color: C.gold, marginBottom: 10,
                textShadow: `0 0 8px ${C.gold}44` }}>
                ✦ LE DÉFI ✦
              </div>
              {(() => {
                const i = subs.length - 1;
                const checked = subState[i];
                const task = subs[i].replace(/^✦\s*/, "");
                return (
                  <button onClick={() => !isDone && onToggleSub(i)} style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 12, textAlign: "left",
                    padding: "16px 16px", borderRadius: 4,
                    background: checked
                      ? `linear-gradient(135deg, ${C.gold}30, ${realm.aura}20)`
                      : `linear-gradient(135deg, ${C.gold}10, transparent)`,
                    border: `2px solid ${checked ? C.gold : C.gold + "55"}`,
                    boxShadow: checked ? `0 0 24px ${C.gold}55` : "none",
                    cursor: isDone ? "default" : "pointer",
                  }}>
                    <div style={{ width: 26, height: 26, borderRadius: 4, flexShrink: 0,
                      border: `2px solid ${checked ? C.gold : C.gold + "88"}`,
                      background: checked ? C.gold : "transparent",
                      display: "grid", placeItems: "center" }}>
                      {checked && <Check size={16} color="#0a0a0a" strokeWidth={3.5} />}
                    </div>
                    <span style={{ flex: 1, fontSize: 14.5, fontWeight: 600,
                      color: checked ? C.ink : "#f5d896", lineHeight: 1.35 }}>
                      {task}
                    </span>
                  </button>
                );
              })()}
            </div>
          </>
        ) : subs.length > 0 ? (
          // ─── Vue SESSION classique (Rookie/Starter/Veteran) ───
          <div style={{ marginTop: 22 }}>
            <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
              fontSize: 12, letterSpacing: 3, color: C.mute, marginBottom: 10 }}>
              THE WORK
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {subs.map((task, i) => {
                const checked = subState[i];
                return (
                  <button key={i} onClick={() => !isDone && onToggleSub(i)} style={{
                    display: "flex", alignItems: "flex-start", gap: 11, textAlign: "left",
                    padding: "11px 12px", borderRadius: 3,
                    background: checked ? `${realm.aura}15` : C.panel,
                    borderLeft: `3px solid ${checked ? realm.aura : C.line}`,
                    cursor: isDone ? "default" : "pointer",
                  }}>
                    <div style={{ width: 20, height: 20, borderRadius: 3, marginTop: 1, flexShrink: 0,
                      border: `1.5px solid ${checked ? realm.aura : C.faint}`,
                      background: checked ? realm.aura : "transparent",
                      display: "grid", placeItems: "center" }}>
                      {checked && <Check size={12} color="#0a0a0a" strokeWidth={3.5} />}
                    </div>
                    <span style={{ flex: 1, fontSize: 13.5, color: checked ? C.ink : C.mute, lineHeight: 1.4 }}>
                      {task}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <div style={{ marginTop: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 9 }}>
            <NotebookPen size={13} color={C.gold} />
            <span style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
              fontSize: 12, letterSpacing: 3, color: C.mute }}>GAME NOTES</span>
          </div>
          <textarea value={notes || ""} onChange={(e) => onWriteNotes(e.target.value)}
            placeholder="Chiffres. Données. Ressentis. Erreurs. Ce qui a marché."
            rows={4} style={{ ...field, lineHeight: 1.5, resize: "vertical" }} />
        </div>

        {!isDone && (
          <div style={{ marginTop: 18 }}>
            <MambaButton aura={realm.aura} onClick={onComplete} disabled={!allDone}>
              {allDone ? "Get the W" : "Finish the work"}
            </MambaButton>
          </div>
        )}
        {isDone && (
          <div style={{ textAlign: "center", color: C.faint, fontSize: 11, marginTop: 14,
            fontStyle: "italic", letterSpacing: 1 }}>
            DONE. ON TO THE NEXT.
          </div>
        )}
      </div>
    </div>
  );
}

function BossSheet({ boss, realm, onClose, onDefeat }) {
  const test = BOSS_TESTS_BY_REALM[realm.id][boss.tierIdx];
  const nextTier = TIERS[boss.tierIdx + 1];
  return (
    <div onClick={onClose} style={sheetWrap}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: "linear-gradient(180deg, #1a0a0e, #0a0a0a)",
        width: "100%", maxWidth: 460,
        borderRadius: "16px 16px 0 0", padding: "24px 20px 28px",
        borderTop: `3px solid ${nextTier.color}`,
        boxShadow: `0 -20px 80px ${nextTier.color}66`,
        maxHeight: "92vh", overflowY: "auto",
      }}>
        <div style={{ width: 38, height: 4, background: C.line, borderRadius: 3, margin: "0 auto 18px" }} />
        <div style={{ display: "grid", placeItems: "center" }}>
          <MambaSnake aura={nextTier.color} size={90} />
        </div>
        <div style={{ textAlign: "center", fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif",
          fontWeight: 700, fontSize: 11, letterSpacing: 5, color: nextTier.color, marginTop: 16 }}>
          BOSS TEST · {nextTier.name.toUpperCase()} GATE
        </div>
        <div style={{ textAlign: "center", fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif",
          fontWeight: 700, fontSize: 26, color: C.ink, marginTop: 6, letterSpacing: 2 }}>
          {test.name.toUpperCase()}
        </div>
        <p style={{ textAlign: "center", fontSize: 13, fontStyle: "italic", color: C.mute,
          margin: "14px 18px 0", lineHeight: 1.6 }}>
          "{test.lore}"
        </p>
        <p style={{ textAlign: "center", fontSize: 11, color: C.faint, margin: "16px 18px 0",
          lineHeight: 1.5, letterSpacing: 0.5 }}>
          You finished 25 episodes of {TIERS[boss.tierIdx].name}. Beat this test to enter {nextTier.name}.
        </p>
        <div style={{ marginTop: 24 }}>
          <MambaButton aura={nextTier.color} onClick={onDefeat}>
            Take the shot
          </MambaButton>
        </div>
      </div>
    </div>
  );
}

function Nav({ tab, go, bossPending }) {
  const items = [
    { id: "path", label: "PARCOURS", I: MapIcon },
    { id: "realms", label: "REALMS", I: Compass },
    { id: "trophies", label: "TROPHIES", I: Award },
    { id: "ranks", label: "STANDINGS", I: Layers, dot: bossPending },
    { id: "stats", label: "STATS", I: User },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 40, maxWidth: 460,
      margin: "0 auto", background: "rgba(10,10,10,0.95)", backdropFilter: "blur(12px)",
      borderTop: `1px solid ${C.line}`, display: "flex", padding: "9px 4px 14px" }}>
      {items.map(({ id, label, I, dot }) => {
        const a = tab === id;
        return (
          <button key={id} onClick={() => go(id)} style={{ flex: 1, background: "none", border: "none",
            cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            color: a ? C.gold : C.faint, position: "relative" }}>
            <div style={{ position: "relative" }}>
              <I size={18} strokeWidth={a ? 2.4 : 1.8} />
              {dot && <span style={{ position: "absolute", top: -3, right: -5, width: 8, height: 8,
                borderRadius: "50%", background: C.gold, boxShadow: `0 0 8px ${C.gold}` }} />}
            </div>
            <span style={{ fontSize: 9, fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif",
              fontWeight: 700, letterSpacing: 1.5 }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
   APP
============================================================================ */

export default function LifeRPGMamba() {
  const [state, setState] = useState(null);
  const [tab, setTab] = useState("path");
  const [sheet, setSheet] = useState(null);
  const [bossSheet, setBossSheet] = useState(null);
  const [fx, setFx] = useState(null);
  const first = useRef(true);

  useEffect(() => {
    (async () => {
      try {
        const s = await window.storage.get("liferpg:mamba:v3");
        if (s && s.value) {
          const p = JSON.parse(s.value);
          setState({
            prog: p.prog || {}, partial: p.partial || {}, notes: p.notes || {},
            bosses: p.bosses || {}, mambaPoints: p.mambaPoints || 0,
            meta: { ...DEFAULT_STATE.meta, ...p.meta },
          });
          return;
        }
      } catch (e) {}
      setState(JSON.parse(JSON.stringify(DEFAULT_STATE)));
    })();
  }, []);

  useEffect(() => {
    if (!state) return;
    if (first.current) { first.current = false; return; }
    (async () => { try { await window.storage.set("liferpg:mamba:v3", JSON.stringify(state)); } catch (e) {} })();
  }, [state]);

  if (!state) return (
    <div style={{ ...shell, display: "grid", placeItems: "center", minHeight: 480 }}>
      <FontStyle />
      <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", color: C.gold,
        fontSize: 24, letterSpacing: 6 }}>LIFERPG · MAMBA</div>
    </div>
  );

  const realm = getRealm(state.meta.active);
  const rank = realmRank(state, realm.id);
  const boss = realmBoss(state, realm.id);

  const bump = (m, gain, mambaBonus) => {
    const td = todayStr();
    let { streak, lastDay, dailyXP, dailyDay } = m;
    if (dailyDay !== td) { dailyXP = 0; dailyDay = td; }
    dailyXP += Math.round(gain * (mambaBonus ? 1.5 : 1));
    if (lastDay !== td) {
      streak = lastDay === yesterdayStr() ? streak + 1 : 1;
      lastDay = td;
    }
    return { ...m, streak, lastDay, dailyXP, dailyDay };
  };

  const toggleSub = (i) => {
    if (!sheet) return;
    const ep = sheet.ep;
    const isPerf = ep.performance;
    const totalSub = (ep.tasks || []).length;
    const isFinalChallenge = isPerf && i === totalSub - 1;

    setState((s) => {
      const arr = (s.partial[realm.id]?.[sheet.n] || (sheet.ep.tasks || []).map(() => false)).slice();
      const wasChecked = arr[i];
      arr[i] = !arr[i];
      // Si on COCHE (pas décoche) un jalon de prépa d'une perf : mini-XP + maintien streak
      let newMeta = s.meta;
      if (isPerf && !wasChecked && !isFinalChallenge) {
        // Mini bump : +5 XP, premier jalon du jour bump le streak
        newMeta = bump(s.meta, 5, false);
      }
      return {
        ...s,
        partial: { ...s.partial, [realm.id]: { ...(s.partial[realm.id] || {}), [sheet.n]: arr } },
        meta: newMeta,
      };
    });
  };
  const writeNotes = (txt) => {
    if (!sheet) return;
    setState((s) => ({ ...s, notes: { ...s.notes, [realm.id]: { ...(s.notes[realm.id] || {}), [sheet.n]: txt } } }));
  };
  const completeStage = () => {
    if (!sheet) return;
    const row = sheet;
    const xp = 20 + row.tierIdx * 15 + row.divIdx * 3;
    const mambaBonus = isMambaHour();
    setState((s) => {
      const newPartial = { ...s.partial, [realm.id]: { ...(s.partial[realm.id] || {}) } };
      delete newPartial[realm.id][row.n];
      return {
        ...s, prog: { ...s.prog, [realm.id]: (s.prog[realm.id] || 0) + 1 },
        partial: newPartial, meta: bump(s.meta, xp, mambaBonus),
        mambaPoints: (s.mambaPoints || 0) + (mambaBonus ? 10 : 0),
      };
    });
    setSheet(null);
    setFx({ burst: realm.aura, mambaBonus });
    setTimeout(() => setFx(null), 1200);
  };
  const defeatBoss = () => {
    if (!boss) return;
    setState((s) => ({ ...s, bosses: { ...s.bosses, [realm.id]: (s.bosses[realm.id] || 0) + 1 } }));
    setBossSheet(null);
    setFx({ bossDown: { name: BOSS_TESTS_BY_REALM[realm.id][boss.tierIdx].name, color: TIERS[boss.tierIdx + 1].color } });
    setTimeout(() => setFx(null), 3200);
  };
  const reset = () => {
    if (window.confirm("Wipe everything? (progress, notes, trophies — gone)")) {
      setState(JSON.parse(JSON.stringify(DEFAULT_STATE))); setTab("path");
    }
  };
  const setGoal = (g) => setState((s) => ({ ...s, meta: { ...s.meta, goal: g } }));

  const sheetPartial = sheet ? (state.partial[realm.id]?.[sheet.n]) : null;
  const sheetNotes = sheet ? (state.notes[realm.id]?.[sheet.n] || "") : "";

  return (
    <div style={shell}>
      <FontStyle />
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none",
        background: `radial-gradient(900px 480px at 50% -10%, ${realm.aura}15, transparent 70%)` }} />
      <div style={{ position: "relative" }}>
        <HUD meta={state.meta} rank={rank} realm={realm} boss={boss} mambaPoints={state.mambaPoints} />
        <div style={{ paddingBottom: 92 }}>
          {tab === "path" && <Path realm={realm} state={state}
            onOpen={(r) => setSheet(r)}
            onPickRealm={() => setTab("realms")}
            onFightBoss={() => setBossSheet(boss)} />}
          {tab === "realms" && <Realms state={state} onPick={(id) => {
            setState((s) => ({ ...s, meta: { ...s.meta, active: id } })); setTab("path");
          }} />}
          {tab === "trophies" && <Trophies state={state} />}
          {tab === "ranks" && <Standings state={state} />}
          {tab === "stats" && <Stats state={state} actions={{ reset, setGoal }} />}
        </div>
      </div>

      {fx && fx.burst && <Burst aura={fx.burst} />}
      {fx && fx.mambaBonus && (
        <div style={{ position: "fixed", left: "50%", top: "30%", transform: "translate(-50%,-50%)",
          zIndex: 86, textAlign: "center", animation: "rankin .5s ease",
          padding: "20px 30px", background: `linear-gradient(180deg, ${C.gold}30, transparent)`,
          border: `1px solid ${C.gold}`, borderRadius: 4 }}>
          <Sunrise size={28} color={C.gold} />
          <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
            fontSize: 14, color: C.gold, letterSpacing: 3, marginTop: 8 }}>
            4 AM CLUB BONUS
          </div>
          <div style={{ fontSize: 11, color: C.gold, marginTop: 4, letterSpacing: 1 }}>+50% XP · +10 MAMBA</div>
        </div>
      )}
      {fx && fx.bossDown && (
        <div style={{ position: "fixed", inset: 0, zIndex: 87, background: "rgba(0,0,0,0.9)",
          display: "grid", placeItems: "center" }}>
          <Burst aura={fx.bossDown.color} />
          <div style={{ textAlign: "center", padding: "40px 34px", borderRadius: 4, margin: 24,
            background: `linear-gradient(180deg, ${fx.bossDown.color}25, #0a0a0a)`,
            borderTop: `3px solid ${fx.bossDown.color}`,
            boxShadow: `0 0 80px ${fx.bossDown.color}aa`, animation: "rankin .6s ease" }}>
            <MambaSnake aura={fx.bossDown.color} size={84} />
            <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
              fontSize: 11, letterSpacing: 5, color: C.mute, marginTop: 14 }}>
              TEST BEATEN
            </div>
            <div style={{ fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700,
              fontSize: 24, color: fx.bossDown.color, marginTop: 6, letterSpacing: 2 }}>
              {fx.bossDown.name.toUpperCase()}
            </div>
            <p style={{ fontSize: 12, fontStyle: "italic", color: C.mute, marginTop: 12,
              lineHeight: 1.4, letterSpacing: 0.5 }}>
              On to the next.
            </p>
          </div>
        </div>
      )}

      {sheet && <QuestSheet realm={realm} row={sheet}
        partial={sheetPartial} notes={sheetNotes}
        onClose={() => setSheet(null)} onToggleSub={toggleSub} onWriteNotes={writeNotes}
        onComplete={completeStage} />}
      {bossSheet && <BossSheet boss={bossSheet} realm={realm}
        onClose={() => setBossSheet(null)} onDefeat={defeatBoss} />}
      <Nav tab={tab} go={(v) => setTab(v)} bossPending={!!boss} />
    </div>
  );
}

/* ── Styles ──────────────────────────────────────────────────────────────── */

const shell = { position: "relative", minHeight: 600, background: "#0a0a0a",
  color: C.ink, fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif" };
const stat = { fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 15, letterSpacing: 1 };
const ghost = (clr) => ({ display: "flex", alignItems: "center", gap: 5, background: "transparent",
  border: `1px solid ${clr}55`, borderRadius: 3, padding: "7px 11px", cursor: "pointer", color: clr,
  fontFamily: "'Bebas Neue','Oswald',Impact,sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 2 });
const sheetWrap = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 70,
  display: "flex", alignItems: "flex-end", justifyContent: "center" };
const field = { width: "100%", padding: "12px 13px", borderRadius: 3, boxSizing: "border-box",
  background: "rgba(255,255,255,0.03)", border: `1px solid ${C.line}`, color: C.ink,
  fontSize: 14, fontFamily: "Inter, sans-serif" };

function FontStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@500;700&family=Inter:wght@400;500;600&display=swap');
      * { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
      input:focus, textarea:focus { outline: none; border-color: ${C.gold} !important; }
      input::placeholder, textarea::placeholder { color: ${C.faint}; }
      @keyframes pulse { 0%,100%{ transform:scale(1); opacity:.7 } 50%{ transform:scale(1.12); opacity:.25 } }
      @keyframes pulseGuard { 0%,100%{ transform:scale(1) } 50%{ transform:scale(1.02) } }
      @keyframes ring { from { transform:scale(.4); opacity:1 } to { transform:scale(3.2); opacity:0 } }
      @keyframes shard { from { transform:translate(0,0); opacity:1 } to { transform:translate(var(--tx),var(--ty)); opacity:0 } }
      @keyframes rankin { from { opacity:0; transform:scale(.85) } to { opacity:1; transform:none } }
    `}</style>
  );
}
