# 📱 SeriesHub - Documentation de Création

## 🎯 Résumé du Projet

**SeriesHub** est une application mobile de suivi de séries TV et films, construite avec:
- **Frontend**: React Native + Expo
- **API**: TVMaze (gratuite, sans clé API)
- **Stockage local**: AsyncStorage
- **Monétisation**: Google AdMob

---

## 🛠️ Technologies Utilisées

| Technologie | Version | Usage |
|-------------|---------|-------|
| Expo | 54.0.33 | Framework React Native |
| React Native | 0.81.5 | UI Mobile |
| TypeScript | 5.9.3 | Typage |
| Expo Router | 6.0.22 | Navigation |
| AsyncStorage | 3.0.1 | Stockage local |
| Axios | 1.13.6 | Requêtes HTTP |
| react-native-google-mobile-ads | 16.2.2 | Publicités |

---

## 📁 Structure du Projet

```
frontend/
├── app/                          # Routes (Expo Router)
│   ├── _layout.tsx              # Layout racine
│   ├── (tabs)/                  # Navigation par tabs
│   │   ├── _layout.tsx          # Layout des tabs
│   │   ├── index.tsx            # Écran Discover
│   │   ├── search.tsx           # Écran Search
│   │   └── favorites.tsx        # Écran Watchlist
│   └── show/
│       └── [id].tsx             # Page détails d'une série
├── src/
│   ├── components/              # Composants réutilisables
│   │   ├── ShowCard.tsx         # Carte de série
│   │   ├── EpisodeCard.tsx      # Carte d'épisode
│   │   ├── SearchBar.tsx        # Barre de recherche
│   │   ├── GenreChip.tsx        # Chip de genre
│   │   └── AdBanner.tsx         # Bannière publicitaire
│   ├── services/
│   │   ├── api.ts               # Service API TVMaze
│   │   └── storage.ts           # Service stockage local
│   └── types/
│       └── index.ts             # Types TypeScript
├── assets/                      # Images et ressources
├── app.json                     # Configuration Expo
├── package.json                 # Dépendances
└── PUBLICATION_GUIDE.md         # Guide de publication
```

---

## 🚀 Installation et Exécution en Local

### Prérequis

- Node.js 18+ installé
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app sur ton téléphone (optionnel)

### Étapes

```bash
# 1. Aller dans le dossier frontend
cd frontend

# 2. Installer les dépendances
npm install
# ou
yarn install

# 3. Lancer l'application
npx expo start

# 4. Options de test:
#    - Appuie sur 'w' pour ouvrir dans le navigateur web
#    - Scanne le QR code avec Expo Go (Android/iOS)
#    - Appuie sur 'a' pour Android Emulator
#    - Appuie sur 'i' pour iOS Simulator (Mac seulement)
```

---

## 📝 Étapes de Création (Ce que j'ai fait)

### 1. Configuration Initiale
- Créé le projet avec le template Expo Router
- Configuré TypeScript
- Ajouté les dépendances nécessaires:
  ```bash
  yarn add axios @react-native-async-storage/async-storage @shopify/flash-list react-native-google-mobile-ads
  ```

### 2. Définition des Types (`src/types/index.ts`)
- `Show`: Structure d'une série (id, name, image, rating, genres, etc.)
- `Episode`: Structure d'un épisode
- `Season`: Structure d'une saison
- `FavoriteShow`: Structure pour les favoris
- `StreamingInfo`: Info sur les plateformes de streaming

### 3. Service API (`src/services/api.ts`)
- Connexion à l'API TVMaze (100% gratuite)
- Fonctions:
  - `getTrendingShows()`: Séries du jour
  - `getPopularShows()`: Séries populaires
  - `searchShows(query)`: Recherche
  - `getShowDetails(id)`: Détails d'une série
  - `getSeasons(showId)`: Saisons
  - `getEpisodes(showId)`: Épisodes
  - `getShowsByGenre(genre)`: Par genre
  - `getNewShows()`: Nouveautés

### 4. Service Stockage (`src/services/storage.ts`)
- Gestion des favoris (watchlist)
- Suivi des épisodes vus
- Utilise AsyncStorage pour persistance locale

### 5. Composants UI
- **ShowCard**: Affiche une série avec image, titre, note, genre
- **EpisodeCard**: Affiche un épisode avec bouton "vu"
- **SearchBar**: Barre de recherche stylisée
- **GenreChip**: Bouton de filtre par genre
- **AdBanner**: Emplacement publicitaire AdMob

### 6. Écrans (Navigation par tabs)
- **Discover** (`app/(tabs)/index.tsx`):
  - Header avec logo
  - Filtres par genre
  - Sections: Trending, Popular, New Releases
  - Bannière pub entre les sections

- **Search** (`app/(tabs)/search.tsx`):
  - Barre de recherche
  - Grille de résultats
  - État vide avec illustration

- **Watchlist** (`app/(tabs)/favorites.tsx`):
  - Liste des séries sauvegardées
  - Bouton supprimer
  - État vide avec CTA

- **Show Details** (`app/show/[id].tsx`):
  - Image hero avec overlay
  - Boutons: Trailer YouTube, Site officiel
  - Section "Where to Watch"
  - Liste des épisodes par saison
  - Tracking des épisodes vus

### 7. Intégration AdMob
- Configuré app.json avec les App IDs
- Créé composant AdBanner
- Placé les bannières stratégiquement
- Préparé interstitials (toutes les 5 séries)

### 8. SEO/ASO
- Ajouté 25+ keywords dans app.json
- Optimisé le nom: "SeriesHub - TV & Movie Guide"
- Préparé la description store

---

## ⚙️ Configuration AdMob

### IDs Configurés
```
Android App ID: ca-app-pub-7833741634331980~4570133808
iOS App ID: ca-app-pub-7833741634331980~6697603699
```

### Pour activer les vraies pubs:
1. Créer les Ad Unit IDs dans AdMob Console
2. Mettre à jour `src/components/AdBanner.tsx`
3. Build en production (les pubs ne marchent pas en dev)

---

## 📦 Build pour les Stores

### Android (APK/AAB)
```bash
# Installer EAS CLI
npm install -g eas-cli

# Se connecter
eas login

# Configurer
eas build:configure

# Build
eas build --platform android --profile production
```

### iOS (IPA)
```bash
eas build --platform ios --profile production
```

### Soumettre aux stores
```bash
# Android
eas submit --platform android

# iOS
eas submit --platform ios
```

---

## 🎨 Personnalisation

### Changer les couleurs
Les couleurs principales sont dans les styles de chaque composant:
- Primaire: `#8b5cf6` (violet)
- Background: `#1a1a2e` (bleu foncé)
- Cards: `#2a2a4a`
- Texte: `#fff`, `#888`, `#aaa`

### Changer le nom de l'app
1. Modifier `app.json`:
   - `expo.name`
   - `expo.slug`
2. Modifier les textes dans les composants

### Ajouter de nouvelles fonctionnalités
- Notifications push: `expo-notifications`
- Partage social: `expo-sharing`
- Mode hors-ligne: Caching avec AsyncStorage

---

## 🐛 Dépannage

### "Metro bundler failed"
```bash
npx expo start --clear
```

### "Module not found"
```bash
rm -rf node_modules
npm install
```

### Les pubs ne s'affichent pas
- Normal en développement
- Elles apparaissent uniquement dans un build de production

---

## 📄 Fichiers Importants

| Fichier | Description |
|---------|-------------|
| `app.json` | Config Expo + AdMob |
| `package.json` | Dépendances |
| `src/services/api.ts` | Logique API |
| `src/components/AdBanner.tsx` | Config pubs |
| `PUBLICATION_GUIDE.md` | Guide publication stores |

---

## 🔗 Ressources Utiles

- [Documentation Expo](https://docs.expo.dev)
- [API TVMaze](https://www.tvmaze.com/api)
- [AdMob Console](https://admob.google.com)
- [Google Play Console](https://play.google.com/console)
- [App Store Connect](https://appstoreconnect.apple.com)

---

## ✅ Checklist Avant Publication

- [ ] Tester toutes les fonctionnalités
- [ ] Créer les Ad Unit IDs
- [ ] Préparer screenshots (6.5" et 5.5")
- [ ] Écrire description store
- [ ] Créer icône 1024x1024
- [ ] Configurer privacy policy URL
- [ ] Tester sur vrai device

---

**Créé avec ❤️ pour SeriesHub**
