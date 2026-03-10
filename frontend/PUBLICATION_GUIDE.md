# 🚀 SeriesHub - Guide Complet de Publication et Monétisation

## ✅ Configuration AdMob Mise à Jour

Tes App IDs sont maintenant configurés :
- **Android**: `ca-app-pub-7833741634331980~4570133808`
- **iOS**: `ca-app-pub-7833741634331980~6697603699`

---

## 📱 ÉTAPE 1: Créer les Ad Units (IMPORTANT!)

Tu as les App IDs mais il te faut aussi les **Ad Unit IDs** pour les bannières.

### Dans AdMob Console:

1. Va sur [AdMob](https://admob.google.com) → **Apps** → **SeriesHub (Android)**
2. Clique sur **"Ad units"** → **"Add ad unit"**
3. Crée ces ad units:

| Type | Nom suggéré | Note l'ID |
|------|-------------|-----------|
| Banner | SeriesHub_Banner_Android | ca-app-pub-7833741634331980/XXXXXXX |
| Interstitial | SeriesHub_Interstitial_Android | ca-app-pub-7833741634331980/XXXXXXX |

4. Répète pour l'app iOS

5. **Mets à jour le fichier** `/app/frontend/src/components/AdBanner.tsx` avec ces IDs

---

## 📲 ÉTAPE 2: Publier sur les Stores

### A. Google Play Store (Android)

**Prérequis:**
- Compte Google Play Developer ($25 une fois) → [Console](https://play.google.com/console)

**Étapes:**
```bash
# 1. Installer EAS CLI
npm install -g eas-cli

# 2. Se connecter à Expo
eas login

# 3. Configurer le projet
eas build:configure

# 4. Build pour Android
eas build --platform android --profile production

# 5. Soumettre au store
eas submit --platform android
```

**Dans Play Console:**
1. Crée une nouvelle app "SeriesHub"
2. Remplis la fiche store (description, screenshots, icône)
3. Upload l'APK/AAB généré par EAS
4. Soumets pour review (2-7 jours)

---

### B. App Store (iOS)

**Prérequis:**
- Compte Apple Developer ($99/an) → [Developer](https://developer.apple.com)
- Mac pour certaines étapes (ou utilise EAS)

**Étapes:**
```bash
# 1. Build pour iOS
eas build --platform ios --profile production

# 2. Soumettre
eas submit --platform ios
```

**Dans App Store Connect:**
1. Crée une nouvelle app
2. Remplis les métadonnées
3. Upload le build
4. Soumets pour review (1-3 jours)

---

## 💰 ÉTAPE 3: Suivre tes Revenus

### Où voir tes gains ?

1. **AdMob Dashboard** → [admob.google.com](https://admob.google.com)
   - Clique sur **"Reports"** dans le menu
   - Tu verras: Impressions, Clics, Revenus estimés

2. **Métriques clés à surveiller:**
   - **Impressions**: Nombre de fois que la pub est affichée
   - **eCPM**: Revenus pour 1000 impressions (~$0.50-$5)
   - **CTR**: Taux de clic (~1-3% est bon)
   - **Revenus**: Argent gagné (paiement à partir de $100)

### Quand seras-tu payé ?

- AdMob paie **chaque mois** si tu atteins **$100 minimum**
- Paiement par virement bancaire ou chèque
- Configure ton moyen de paiement dans AdMob → **Payments**

---

## 📈 ÉTAPE 4: Ramener Plus de Trafic (ASO)

### A. App Store Optimization (ASO)

**Titre optimisé** (déjà fait ✅):
```
SeriesHub - TV & Movie Guide
```

**Mots-clés** (déjà configurés ✅):
- tv shows, movies, series tracker, episode guide
- streaming guide, watchlist, netflix guide
- what to watch, show recommendations

**Description optimisée pour le store:**
```
🎬 SeriesHub - Your Ultimate TV & Movie Companion!

Never miss an episode again! Track your favorite TV shows, discover trending series, and build your perfect watchlist.

✨ FEATURES:
• Browse trending shows daily
• Search thousands of TV series & movies
• Track watched episodes per season
• Save favorites to your watchlist
• See where to watch (Netflix, HBO, Disney+...)
• Watch official trailers

📺 DISCOVER:
• Drama, Comedy, Action, Thriller & more genres
• New releases and popular shows
• Episode air dates and schedules

🆓 100% FREE - No subscription required!

Download now and never miss your favorite show!
```

---

### B. Stratégies pour Plus de Téléchargements

#### 1. **Réseaux Sociaux** (GRATUIT)
- Crée un compte Instagram/TikTok @serieshubapp
- Poste des recommandations de séries
- Utilise des hashtags: #TVShows #Netflix #WhatToWatch #SeriesRecommendation

#### 2. **Reddit** (GRATUIT)
- Partage sur r/television, r/NetflixBestOf, r/tvshows
- "I made a free app to track your shows..."

#### 3. **YouTube** (GRATUIT)
- Crée une vidéo de démo de l'app
- Fais des "Top 10 shows to watch" avec lien vers l'app

#### 4. **Product Hunt** (GRATUIT)
- Lance l'app sur ProductHunt pour de la visibilité

#### 5. **Blogs/Sites** 
- Contacte des blogs tech pour review
- Sites comme AppAdvice, 148Apps, etc.

---

### C. Conseils pour Augmenter les Revenus

| Stratégie | Impact | Effort |
|-----------|--------|--------|
| Plus d'utilisateurs | ⭐⭐⭐⭐⭐ | Moyen |
| Interstitials après 3-5 shows | ⭐⭐⭐⭐ | Facile |
| Rewarded ads (bonus features) | ⭐⭐⭐⭐ | Moyen |
| Native ads dans les listes | ⭐⭐⭐ | Difficile |
| Bannières en bas d'écran | ⭐⭐ | Déjà fait ✅ |

---

## 📊 Estimations de Revenus

| Téléchargements/mois | DAU* | Impressions/jour | Revenus/mois |
|---------------------|------|------------------|--------------|
| 1,000 | 100 | 300 | $5-15 |
| 10,000 | 1,000 | 3,000 | $50-150 |
| 50,000 | 5,000 | 15,000 | $250-750 |
| 100,000 | 10,000 | 30,000 | $500-1,500 |

*DAU = Daily Active Users (utilisateurs actifs quotidiens)

---

## 🎯 Checklist Finale

- [ ] Créer les Ad Unit IDs dans AdMob
- [ ] Mettre à jour AdBanner.tsx avec les vrais IDs
- [ ] Créer compte Google Play Developer ($25)
- [ ] Créer compte Apple Developer ($99/an)
- [ ] Build l'app avec `eas build`
- [ ] Créer screenshots pour les stores
- [ ] Écrire description store
- [ ] Soumettre aux stores
- [ ] Configurer paiement AdMob
- [ ] Créer réseaux sociaux pour promo

---

## ❓ Questions Fréquentes

**Q: Combien de temps pour être approuvé ?**
- Google Play: 2-7 jours
- App Store: 1-3 jours

**Q: Quand vais-je voir mes premiers revenus ?**
- Dès que l'app est live et que les gens l'utilisent
- Les revenus apparaissent dans AdMob en temps réel

**Q: L'app sera-t-elle supprimée ?**
- Non, car on utilise des APIs publiques légales (TVMaze)
- Le design est original
- Pas de contenu piraté

**Q: Puis-je ajouter d'autres sources de revenus ?**
- Oui! Tu peux ajouter:
  - Version Premium sans pubs
  - Achats in-app
  - Abonnements

---

Bonne chance avec SeriesHub! 🎬💰
