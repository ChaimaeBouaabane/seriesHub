# 📱 SeriesHub - Configuration AdMob

## 🎯 Tes informations AdMob
- **Publisher ID**: `pub-7833741634331980`
- **AdSense Customer ID**: `625-751-3663`

---

## 📋 Étapes pour activer les vraies publicités

### 1. Créer les Apps dans AdMob Console

1. Va sur [AdMob Console](https://admob.google.com/home/)
2. Clique sur **"Apps"** dans le menu de gauche
3. Clique sur **"Add App"**

#### Pour Android:
- Plateforme: **Android**
- App name: **SeriesHub**
- L'app est-elle sur le store? **Non** (pour l'instant)
- Note l'**App ID** qui ressemble à: `ca-app-pub-7833741634331980~XXXXXXXXXX`

#### Pour iOS:
- Répète le processus pour **iOS**
- Note l'**App ID** iOS

---

### 2. Créer les Ad Units

Pour chaque app (Android et iOS), crée ces ad units:

#### Banner Ad
- Format: **Banner**
- Nom: `SeriesHub Banner`
- Note l'**Ad Unit ID**: `ca-app-pub-7833741634331980/XXXXXXXXXX`

#### Interstitial Ad
- Format: **Interstitial**
- Nom: `SeriesHub Interstitial`
- Note l'**Ad Unit ID**

---

### 3. Mettre à jour le code

#### Fichier: `/app/frontend/app.json`

Remplace les IDs de test par tes vrais IDs:

```json
"plugins": [
  ...
  [
    "react-native-google-mobile-ads",
    {
      "androidAppId": "ca-app-pub-7833741634331980~TON_ID_ANDROID",
      "iosAppId": "ca-app-pub-7833741634331980~TON_ID_IOS"
    }
  ]
]
```

Et dans `ios.infoPlist`:
```json
"GADApplicationIdentifier": "ca-app-pub-7833741634331980~TON_ID_IOS"
```

#### Fichier: `/app/frontend/src/components/AdBanner.tsx`

Remplace les IDs de test:

```typescript
export const AD_UNIT_IDS = {
  BANNER: Platform.select({
    ios: 'ca-app-pub-7833741634331980/TON_BANNER_ID_IOS',
    android: 'ca-app-pub-7833741634331980/TON_BANNER_ID_ANDROID',
    default: 'ca-app-pub-7833741634331980/TON_BANNER_ID_ANDROID',
  }),
  INTERSTITIAL: Platform.select({
    ios: 'ca-app-pub-7833741634331980/TON_INTERSTITIAL_ID_IOS',
    android: 'ca-app-pub-7833741634331980/TON_INTERSTITIAL_ID_ANDROID',
    default: 'ca-app-pub-7833741634331980/TON_INTERSTITIAL_ID_ANDROID',
  }),
};
```

---

### 4. Build l'app pour les stores

Les publicités AdMob ne fonctionnent PAS dans Expo Go ou le preview web.
Tu dois créer un **build de production**:

```bash
# Pour Android
eas build --platform android

# Pour iOS
eas build --platform ios
```

---

## ⚠️ Notes importantes

1. **Test d'abord avec les IDs de test** - Utilise les IDs de test Google pendant le développement pour éviter d'être banni
2. **Attends l'approbation** - AdMob peut prendre 24-48h pour approuver tes ad units
3. **Politique AdMob** - Ne clique jamais sur tes propres pubs, Google bannit pour ça
4. **Revenus estimés**: 
   - ~$0.50 - $2 pour 1000 impressions (bannières)
   - ~$2 - $10 pour 1000 impressions (interstitiels)

---

## 📊 Où placer les pubs (déjà fait)

- ✅ Page Discover: 1 bannière après "Trending Today"
- ✅ Page Show Details: 1 bannière après la description
- ✅ Interstitial: Toutes les 5 séries consultées

---

## 🚀 Prêt pour les stores!

Une fois les IDs réels configurés et le build créé, tu peux soumettre:
- **Google Play Console** pour Android
- **App Store Connect** pour iOS

Bonne chance! 💰
