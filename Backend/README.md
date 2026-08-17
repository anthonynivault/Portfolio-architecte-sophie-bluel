# Backend API - Sophie Bluel

Ce dossier contient le code backend du projet

## Lancement du backend

Ouvrez un terminal à cet emplacement

Copiez le fichier d'exemple de configuration puis, si besoin, ajustez ses valeurs
(un secret par défaut fonctionne très bien en local) :
```bash
cp .env.example .env
```

Pour installer les dépendances du projet, executez la commande 
```bash 
npm install
```

Une fois les dépendances installées lancez le projet avec la commande 
```bash 
npm start
```

**Laisser tourner ce terminal pour travailler**

Au premier démarrage, si la base de données est vide, elle est automatiquement
peuplée (voir `seed.js`) avec le compte administrateur et 11 projets de démonstration.

## Compte de test pour Sophie Bluel

|email|password|
| :---------------: | :---------------: |
|sophie.bluel@test.tld|S0phie|

Ces identifiants sont configurables via les variables d'environnement `ADMIN_EMAIL`
et `ADMIN_PASSWORD` (voir `.env.example`).

## Accéder à Swagger

[documentation Swagger](http://localhost:5678/api-docs/)

Pour lire la documentation, utiliser Chrome ou Firefox

## Déploiement gratuit en ligne

Ce projet peut être déployé gratuitement pour une démo (portfolio, entretien...) en
combinant deux hébergeurs gratuits : **Render** pour le backend, **Netlify** pour le
frontend statique.

### 1. Backend sur Render

1. Créer un compte sur [render.com](https://render.com) (gratuit, connexion via GitHub).
2. **New +** → **Web Service** → sélectionner ce dépôt GitHub.
3. Configurer le service :
   - **Root Directory** : `Backend`
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Instance Type** : Free
4. Dans l'onglet **Environment**, ajouter la variable :
   - `TOKEN_SECRET` = une chaîne aléatoire (générable avec
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` (optionnel, sinon les valeurs par défaut du
     compte de test ci-dessus sont utilisées)
5. Déployer. Render fournit automatiquement une URL publique
   (`https://<nom-du-service>.onrender.com`) et la variable `RENDER_EXTERNAL_URL`,
   utilisée par `seed.js` pour générer les bonnes URLs d'images : rien à configurer
   de plus.

⚠️ Le plan gratuit de Render met le service en veille après ~15 minutes d'inactivité
(la première requête après une veille peut prendre 30-50 secondes) et son disque est
éphémère (les fichiers sont réinitialisés à chaque redéploiement/redémarrage) : c'est
pour cela que `seed.js` re-crée automatiquement les données de démonstration à chaque
démarrage si la base est vide. Un projet ajouté ou supprimé manuellement pendant la
démo ne sera donc pas conservé après une mise en veille prolongée — c'est acceptable
pour une démo, mais à savoir.

### 2. Frontend sur Netlify

1. Dans `FrontEnd/assets/js/config.js`, remplacer la valeur de `API_URL` par l'URL
   Render obtenue à l'étape précédente (ex: `https://sophie-bluel-backend.onrender.com`),
   puis commit/push.
2. Créer un compte sur [netlify.com](https://netlify.com) (gratuit, connexion via GitHub).
3. **Add new site** → **Import an existing project** → sélectionner ce dépôt.
4. **Base directory** : `FrontEnd` (pas de build command, site statique).
5. Déployer : Netlify fournit une URL publique (`https://<nom>.netlify.app`).

Le site est alors accessible en ligne gratuitement, avec le mode édition
fonctionnel (connexion avec le compte de test, ajout/suppression de projets).
