═══════════════════════════════════════════════════════════════
GÉNÉRATION DES ICÔNES PWA — LifeRPG Mamba
═══════════════════════════════════════════════════════════════

Pour que ton app fonctionne correctement sur iPhone, tu as besoin de
2 icônes PNG :
  - icon-192.png (192x192 pixels)
  - icon-512.png (512x512 pixels)

═══════════════════════════════════════════════════════════════
MÉTHODE 1 — Générateur automatique (recommandé)
═══════════════════════════════════════════════════════════════

1. Ouvre le fichier generate-icons.html dans ton navigateur
   (double-clique dessus ou fais clic droit → Ouvrir avec → Chrome/Edge)

2. Tu verras 2 aperçus des icônes (fond noir + lettre M en or)

3. Clique sur les 2 boutons :
   - "Télécharger icon-192.png"
   - "Télécharger icon-512.png"

4. Déplace les 2 fichiers téléchargés dans le dossier public/
   (là où se trouve ce fichier ICONS-README.txt)

5. C'est tout ! Les icônes sont prêtes.

═══════════════════════════════════════════════════════════════
MÉTHODE 2 — Créer des icônes personnalisées
═══════════════════════════════════════════════════════════════

Si tu veux un design plus élaboré :

1. Va sur https://www.canva.com (gratuit)
   - Crée un design 512x512 pixels
   - Fond noir (#0a0a0a)
   - Lettre M en or (#FDB927)
   - Ou ajoute d'autres éléments (logo, emoji, etc.)
   - Télécharge en PNG

2. Redimensionne pour créer les 2 versions :
   - icon-192.png (192x192px)
   - icon-512.png (512x512px)

3. Place les fichiers dans public/

═══════════════════════════════════════════════════════════════
MÉTHODE 3 — Favicon.io (alternative rapide)
═══════════════════════════════════════════════════════════════

1. Va sur https://favicon.io/favicon-generator/

2. Configure :
   - Text : M
   - Background : #0a0a0a (noir)
   - Font Color : #FDB927 (or)
   - Font : Arial Bold
   - Font Size : 110

3. Clique sur "Download"

4. Dézippe le fichier téléchargé

5. Renomme les fichiers :
   - android-chrome-192x192.png → icon-192.png
   - android-chrome-512x512.png → icon-512.png

6. Place-les dans public/

═══════════════════════════════════════════════════════════════
VÉRIFIER QUE ÇA MARCHE
═══════════════════════════════════════════════════════════════

1. Lance ton app :
     npm run dev

2. Ouvre http://localhost:5173 dans ton navigateur

3. Ouvre la console développeur (F12)
   - Va dans l'onglet "Application" (Chrome) ou "Storage" (Firefox)
   - Regarde la section "Manifest"
   - Tu dois voir tes 2 icônes chargées

4. Build et déploie sur Vercel

5. Sur iPhone Safari, installe l'app sur l'écran d'accueil
   → L'icône doit apparaître !

═══════════════════════════════════════════════════════════════
PROBLÈMES COURANTS
═══════════════════════════════════════════════════════════════

❌ Les icônes n'apparaissent pas sur iPhone
   → Vérifie que les fichiers sont bien nommés icon-192.png et icon-512.png
   → Vérifie qu'ils sont dans public/ (pas dans public/assets/)
   → Vide le cache Safari (Réglages → Safari → Effacer historique)

❌ L'icône est floue
   → Assure-toi que les dimensions sont exactement 192x192 et 512x512
   → Exporte en PNG (pas JPEG)

❌ L'icône a un fond blanc
   → Vérifie que ton image a un fond noir (#0a0a0a)
   → Ou utilise un PNG transparent si tu préfères

═══════════════════════════════════════════════════════════════

Mamba Mentality 🏀 — Excellence et Détermination
