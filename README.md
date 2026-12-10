# Projet-cinema
Projet Supinfo Cinéma
# Cinéma du Village — Application Web

Application web responsive développée pour un cinéma d'un petit village isolé afin de présenter les films à l'affiche et d'attirer un public jeune des communes alentours. Les données (affiches, résumés, notes, dates de sortie) sont récupérées dynamiquement depuis l'API publique **OMDb (The Open Movie Database)**.

---

## Lien du dépôt GitHub
**Dépôt :*https://github.com/estellebarx/Projet-cinema*  
*(Conformément aux consignes, le dépôt est maintenu en **privé** jusqu'à la clôture du rendu sur Moodle, puis basculé en **public** pour l'évaluation.)*

---

## Équipe et organisation Git

Le projet a été réalisé en binôme avec une organisation par branches dédiées avant fusion dans `main` :

* **Oria LOHOUNME** — Branche `feature/index-movie`
  * Conception et développement de la page d'accueil (`index.html`, `index.js`, `index.css`).
  * Conception et développement de la page de détails d'un film (`movie.html`, `movie.js`, `movie.css`).
  * Mise en place du lancement et des tests via **Live Server** et rédaction de la documentation (`README.md`).
* **Estelle** — Branche `feature/search`
  * Création de l'architecture et de la structure du projet (`src/`, `esbuild.config.js`, `package.json`).
  * Conception et développement de la page de recherche en temps réel (`search.html`, `search.js`, `search.css`).
  * Mise en place du module d'appels API (`src/api.js`), des styles communs (`src/base.css`) et du bundler (`esbuild.config.js`).

---

## Fonctionnalités réalisées

### 1. Accueil (`index.html`)
* Affichage d'une sélection de **films tendances** sous forme de grille responsive (approche *mobile-first* puis *desktop*).
* Chaque carte présente l'**affiche** du film, son **titre**, un **court résumé** (bonus) et un lien **« En savoir plus »** redirigeant vers `movie.html?i=[imdbID]`.
* Bouton **« Charger plus »** permettant d'afficher progressivement des films supplémentaires sans rechargement de page.

### 2. Recherche (`search.html`)
* Barre de recherche interrogant l'API OMDb **en temps réel** (sans aucun rechargement de la page).
* Affichage dynamique des résultats (affiche, titre, lien vers la fiche détaillée `movie.html`).
* Bouton **« Charger plus »** pour paginer les résultats de recherche.

### 3. Détails d'un film (`movie.html`)
* Récupération de l'identifiant IMDb passé dans l'URL (`?i=...`) et requête avec résumé complet (`plot=full`).
* Affichage du **titre**, de l'**affiche**, du **grand résumé**, du **genre** et des **acteurs**.
* **Bonus intégrés :** affichage des **notes** obtenues (IMDb, Rotten Tomatoes, Metacritic) et de la **date de sortie en DVD** formatée en français (`jj/mm/aaaa`).

---

## Architecture du projet

Projet-cinema/
├── dist/                   # Dossier généré par esbuild (site prêt à être servi)
├── src/
│   ├── assets/             # Ressources visuelles (logo du cinéma)
│   ├── api.js              # Logique partagée des requêtes vers l'API OMDb
│   ├── base.css            # Règles CSS communes et variables globales
│   ├── index/              # HTML, CSS et JS de la page d'accueil
│   ├── movie/              # HTML, CSS et JS de la page de détails
│   └── search/             # HTML, CSS et JS de la page de recherche
├── esbuild.config.js       # Configuration du bundler (un bundle JS par page)
├── package.json            # Dépendances et scripts npm
└── README.md               # Documentation du projet
```

---

## Installation et lancement en local

### Prérequis et configuration API
* **Node.js** (version 18 ou supérieure) et **npm** installés sur la machine.
* **Clé API OMDb utilisée :** `d2a626e1` (configurée dans `src/api.js` pour les requêtes vers `https://omdbapi.com`).

### Étapes de lancement
## Pour le correcteur

### Option A — Sans Node.js 

Ouvrir directement `dist/index.html` dans un navigateur.

### Option B — Avec Node.js

1. Ouvrir Git Bash dans le dossier du projet
2. Lancer :

```bash
npm install
npm run build
npx live-server dist
3. Ouvrir http://127.0.0.1:8080

Et dans le script `zip`, **ne pas exclure** `dist/` :

```json
"zip": "zip -r rendu.zip . -x \"node_modules/*\" -x \"*.zip\""