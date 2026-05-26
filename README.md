# LifeRPG Mamba — Guide d'installation sur iPhone

Ce guide te permet de transformer ton fichier `LifeRPG_Mamba.jsx`
en vraie app installable sur ton iPhone, déployée gratuitement sur internet.

Compte 1h-1h30 si tu débutes. Tu peux faire des pauses entre les étapes.

═══════════════════════════════════════════════════════════════════
ÉTAPE 1 — CRÉER LE PROJET REACT (5 min)
═══════════════════════════════════════════════════════════════════

Ouvre PowerShell ou cmd (touche Windows → tape "powershell" → Entrée).
Place-toi où tu veux créer le projet (ex: ton Bureau) :

    cd Desktop

Crée le projet React avec Vite (rapide et moderne) :

    npm create vite@latest liferpg -- --template react

Pendant l'installation Vite va peut-être te demander de confirmer.
Réponds Oui (y / Enter) à toutes les questions.

Une fois fini, rentre dans le dossier et installe les dépendances :

    cd liferpg
    npm install
    npm install lucide-react

Test que tout marche :

    npm run dev

Tu devrais voir un message du type "Local: http://localhost:5173".
Ouvre cette URL dans ton navigateur — tu dois voir la page Vite par défaut.
Si oui : c'est bon, arrête avec Ctrl+C dans la console.


═══════════════════════════════════════════════════════════════════
ÉTAPE 2 — INTÉGRER LE CODE LIFERPG (10 min)
═══════════════════════════════════════════════════════════════════

Ouvre le dossier "liferpg" dans VS Code :
- Lance VS Code
- Fichier → Ouvrir un dossier → choisis "liferpg"

À l'intérieur de "src/", remplace les fichiers suivants :

(2.1) Supprime les fichiers générés inutiles :
    - src/App.jsx
    - src/App.css
    - src/index.css
    - src/assets/react.svg

(2.2) Copie ton fichier LifeRPG_Mamba.jsx dans le dossier "src/".
      (Ton fichier de 4990 lignes que tu as téléchargé)

(2.3) Remplace le contenu de src/main.jsx par celui-ci :
      (Le fichier main.jsx fourni dans ce zip — c'est lui qui monte
      ton composant + ajoute le polyfill window.storage)

(2.4) Remplace index.html (à la racine du projet, pas dans src/)
      par celui fourni dans ce zip. Il contient toutes les
      meta-tags PWA et iOS nécessaires.


═══════════════════════════════════════════════════════════════════
ÉTAPE 3 — AJOUTER LES FICHIERS PWA (5 min)
═══════════════════════════════════════════════════════════════════

Dans le dossier "public/" (à la racine du projet), copie :

  - manifest.json  (fourni)
  - sw.js          (fourni — c'est le service worker pour le mode offline)

Tu auras aussi besoin de 2 icônes :

  - icon-192.png   (192x192 pixels)
  - icon-512.png   (512x512 pixels)

Pour les icônes, le plus simple :
  - Va sur https://www.canva.com ou https://favicon.io/favicon-generator/
  - Crée une icône simple : fond noir #0a0a0a + lettre M en or #FDB927
  - Exporte en 192px et 512px
  - Place les 2 fichiers dans le dossier "public/"

Alternative quick & dirty : on peut générer des icônes basiques en SVG → PNG
plus tard. Pour l'instant, mets n'importe quelle image PNG carrée et ça ira.


═══════════════════════════════════════════════════════════════════
ÉTAPE 4 — TESTER EN LOCAL (5 min)
═══════════════════════════════════════════════════════════════════

Dans le terminal de VS Code (Terminal → Nouveau Terminal) :

    npm run dev

Ouvre http://localhost:5173 dans Chrome ou Edge.
Tu dois voir LifeRPG Mamba qui tourne.

Si erreur :
  - Lis attentivement le message dans la console rouge
  - Le plus courant : un import manquant. Vérifie que tu as fait `npm install lucide-react`
  - Vérifie que LifeRPG_Mamba.jsx est bien dans src/
  - Envoie-moi le message d'erreur exact, je débuggue avec toi

Si OK : ferme avec Ctrl+C.


═══════════════════════════════════════════════════════════════════
ÉTAPE 5 — BUILD DE PRODUCTION (2 min)
═══════════════════════════════════════════════════════════════════

Toujours dans le terminal :

    npm run build

Vite compile ton projet dans un dossier "dist/".
Tu peux tester localement la version "prod" :

    npm run preview

Ouvre l'URL indiquée. Si ça marche, on est prêt pour le déploiement.


═══════════════════════════════════════════════════════════════════
ÉTAPE 6 — DÉPLOYER SUR VERCEL (15 min, 100% GRATUIT)
═══════════════════════════════════════════════════════════════════

Option A — La plus simple (drag & drop) :

  1. Va sur https://vercel.com et crée un compte gratuit (via GitHub
     idéalement, ou email)
  2. Sur le dashboard : Add New → Project → Import (ou Continue)
  3. Si on te demande GitHub : tu peux skip et faire un upload direct
  4. Tu peux glisser ton dossier "dist/" directement... mais le mieux
     est de passer par GitHub (cf option B).

Option B — Via GitHub (recommandée pour mises à jour faciles) :

  1. Crée un compte sur https://github.com si pas déjà fait
  2. Dans VS Code, ouvre le terminal :
       git init
       git add .
       git commit -m "first commit"
  3. Sur github.com : New repository → nomme-le "liferpg" → Create
  4. Suis les instructions pour "push an existing repository" :
       git remote add origin https://github.com/TON-USER/liferpg.git
       git branch -M main
       git push -u origin main
  5. Retour sur Vercel : New Project → Import Git Repository →
     choisis "liferpg" → Deploy
  6. Vercel détecte automatiquement Vite, déploie en 1-2 minutes
  7. Tu reçois une URL du type https://liferpg-xxx.vercel.app


═══════════════════════════════════════════════════════════════════
ÉTAPE 7 — INSTALLER SUR TON IPHONE (2 min)
═══════════════════════════════════════════════════════════════════

⚠️ IMPORTANT : sur iPhone, l'install PWA ne marche QUE via Safari.
   Chrome et Firefox ne proposent pas le bouton "Ajouter à l'écran".

  1. Ouvre Safari sur ton iPhone
  2. Va sur ton URL Vercel (ex: https://liferpg-xxx.vercel.app)
  3. Touche le bouton "Partager" en bas (icône carré + flèche vers le haut)
  4. Fais défiler la liste et touche "Sur l'écran d'accueil"
  5. Confirme avec "Ajouter" en haut à droite

Une icône LifeRPG apparaît sur ton écran d'accueil.
Touche-la — elle s'ouvre en plein écran, comme une vraie app.

Tu peux la partager à tes amis : envoie-leur l'URL.
Ils l'installent pareil sur leur iPhone via Safari.


═══════════════════════════════════════════════════════════════════
ÉTAPE 8 — METTRE À JOUR L'APP (à chaque amélioration)
═══════════════════════════════════════════════════════════════════

Si tu changes le code (ou si je te donne un nouveau LifeRPG_Mamba.jsx),
voici la procédure :

  1. Modifie le fichier dans VS Code
  2. Dans le terminal :
       git add .
       git commit -m "update content"
       git push
  3. Vercel redéploie automatiquement en 1 minute
  4. Sur ton iPhone : ferme l'app et rouvre-la, la nouvelle version
     est chargée (le service worker met à jour en arrière-plan)


═══════════════════════════════════════════════════════════════════
PROBLÈMES COURANTS
═══════════════════════════════════════════════════════════════════

▸ "Module not found: lucide-react"
  → npm install lucide-react

▸ Page blanche après le build
  → Ouvre la console du navigateur (F12) et lis l'erreur
  → Souvent un import incorrect dans LifeRPG_Mamba.jsx

▸ Le bouton "Sur l'écran d'accueil" n'apparaît pas dans Safari iPhone
  → Vérifie que tu es bien dans Safari (pas Chrome)
  → Vérifie que l'URL est en https://
  → Vérifie que manifest.json est accessible (ouvre l'URL/manifest.json
    dans le navigateur — tu dois voir le JSON)

▸ L'app s'ouvre mais ne sauvegarde rien
  → Vérifie que le polyfill window.storage est bien dans main.jsx
  → Vérifie dans la console (F12) qu'il n'y a pas d'erreur localStorage

▸ Bug visuel sur iPhone (zone blanche en haut, encoche, etc.)
  → Vérifie que index.html a bien `viewport-fit=cover` dans le viewport
  → Vérifie que les `env(safe-area-inset-*)` sont bien dans le style


═══════════════════════════════════════════════════════════════════
COÛTS
═══════════════════════════════════════════════════════════════════

Tout est GRATUIT :
  - VS Code : gratuit
  - Node.js : gratuit
  - Git + GitHub : gratuit (repo public)
  - Vercel : gratuit (offre Hobby largement suffisante pour usage perso/amis)
  - Domaine : Vercel te donne une URL gratuite .vercel.app
              (Optionnel : tu peux acheter un domaine perso ~10€/an plus tard)


Tu peux y aller. Quand tu coinces sur une étape, screenshot ou copie
l'erreur exacte et je débuggue avec toi.
