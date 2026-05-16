# 🚀 Test Rapide du Scanner QR - Guide Express

## ⚡ Démarrage Rapide (5 minutes)

### Étape 1 : Redémarrer l'Application

```bash
# Arrêter le serveur actuel (Ctrl+C)

# Redémarrer
npm start
```

### Étape 2 : Tester sur Votre Téléphone

#### Option A : Avec Expo Go (Plus Rapide)

1. Scanner le QR code avec l'app Expo Go
2. Attendre que l'app se charge
3. Se connecter en tant que médecin
4. Aller dans "Recherche Patient"
5. Cliquer sur **"Scanner QR"**

**✅ Résultat Attendu** :
- Un écran s'affiche (pas d'erreur !)
- Soit demande de permission
- Soit caméra s'ouvre directement

#### Option B : Build Natif (Plus Fiable)

```bash
# Pour Android
npx expo run:android

# Pour iOS
npx expo run:ios
```

## 🎯 Test Minimal (1 minute)

### Test 1 : Pas d'Erreur au Clic

1. Ouvrir l'app
2. Aller dans "Recherche Patient"
3. Cliquer sur **"Scanner QR"**

**✅ Succès si** :
- ✅ Aucune erreur "renderLoading is not a function"
- ✅ Un écran s'affiche (chargement, permission, ou caméra)
- ✅ Pas d'écran rouge avec stack trace

**❌ Échec si** :
- ❌ Erreur JavaScript
- ❌ Écran rouge
- ❌ App crash

### Test 2 : Demande de Permission

Si c'est la première fois :

**✅ Succès si** :
- ✅ Écran avec icône de caméra
- ✅ Bouton "Autoriser la caméra" visible
- ✅ Bouton "Annuler" visible

### Test 3 : Ouverture Caméra

Après avoir accordé la permission :

**✅ Succès si** :
- ✅ Aperçu caméra visible
- ✅ Cadre blanc au centre
- ✅ Bouton "X" pour fermer

## 🐛 Problèmes Courants

### ❌ Erreur : "renderLoading is not a function"

**Solution** : Le fichier n'a pas été rechargé

```bash
# 1. Arrêter le serveur (Ctrl+C)
# 2. Nettoyer le cache
npx expo start --clear

# 3. Sur le téléphone, fermer complètement l'app
# 4. Rouvrir l'app
```

### ❌ Erreur : "expo-camera not found"

**Solution** : Réinstaller la dépendance

```bash
npx expo install expo-camera
npm start
```

### ❌ La caméra ne s'ouvre pas

**Solution** : Build natif requis

```bash
# Le simulateur ne supporte pas la caméra
# Utiliser un vrai téléphone avec build natif
npx expo run:android
# ou
npx expo run:ios
```

## ✅ Checklist Rapide

- [ ] Pas d'erreur "renderLoading is not a function"
- [ ] Le bouton "Scanner QR" fonctionne
- [ ] Un écran s'affiche (pas d'écran rouge)
- [ ] La demande de permission fonctionne (si première fois)
- [ ] La caméra s'ouvre (si permission accordée)

## 📱 QR Code de Test

Pour tester le scan, générez ce QR code :

```
MCB-p001-2025
```

Utilisez un générateur en ligne : https://www.qr-code-generator.com/

## 🎉 Succès !

Si tous les tests passent :
- ✅ L'erreur est corrigée
- ✅ Le scanner fonctionne
- ✅ Prêt pour utilisation

## 📞 Besoin d'Aide ?

Consultez les documents détaillés :
- `SCANNER_ERROR_FIX.md` - Détails de la correction
- `TEST_SCANNER_GUIDE.md` - Guide de test complet
- `SCANNER_FIX_SUMMARY.md` - Résumé des corrections

---

**Temps estimé** : 5 minutes  
**Prérequis** : Téléphone avec Expo Go ou build natif  
**Difficulté** : Facile ⭐
