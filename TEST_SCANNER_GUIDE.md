# 🧪 Guide de Test du Scanner QR

## ⚠️ IMPORTANT : Tester sur Appareil Réel

Le simulateur iOS et l'émulateur Android **ne supportent pas la caméra**. Vous devez tester sur un vrai téléphone.

## 🚀 Étape 1 : Préparer l'Application

### Option A : Expo Go (Développement Rapide)

```bash
# Démarrer le serveur
npm start

# Scanner le QR code avec Expo Go sur votre téléphone
```

⚠️ **Limitation** : Expo Go peut avoir des restrictions avec les permissions caméra.

### Option B : Build Natif (Recommandé)

```bash
# Pour Android
npx expo run:android

# Pour iOS
npx expo run:ios
```

## 📱 Étape 2 : Scénarios de Test

### Test 1 : Première Utilisation (Permission Non Demandée)

**Objectif** : Vérifier la demande de permission

1. Désinstaller l'application si déjà installée
2. Réinstaller l'application
3. Se connecter en tant que médecin
4. Aller dans "Recherche Patient"
5. Cliquer sur le bouton **"Scanner QR"**

**✅ Résultat Attendu** :
- Un écran s'affiche avec :
  - 📷 Icône de caméra
  - Titre : "Autorisation requise"
  - Message explicatif
  - Bouton bleu : **"Autoriser la caméra"**
  - Bouton gris : "Annuler"

6. Cliquer sur **"Autoriser la caméra"**

**✅ Résultat Attendu** :
- Popup système demandant l'autorisation
- Après acceptation → La caméra s'ouvre immédiatement

---

### Test 2 : Permission Accordée (Utilisation Normale)

**Objectif** : Vérifier l'ouverture de la caméra

1. Cliquer sur **"Scanner QR"**

**✅ Résultat Attendu** :
- La caméra s'ouvre **immédiatement**
- Vous voyez :
  - ✅ Aperçu caméra en temps réel
  - ✅ Cadre de scan blanc au centre avec coins arrondis
  - ✅ Titre en haut : "Scanner le QR code patient"
  - ✅ Sous-titre : "Pointez la caméra vers le QR code du patient"
  - ✅ Instructions en bas : "Alignez le QR code dans le cadre..."
  - ✅ Bouton "X" en haut à gauche pour fermer

---

### Test 3 : Scanner un QR Code

**Objectif** : Vérifier le scan et la navigation

**Préparation** : Générer un QR code de test

Utilisez un générateur de QR code en ligne (ex: qr-code-generator.com) avec le texte :
```
MCB-p001-2025
```

**Étapes** :
1. Ouvrir le scanner
2. Pointer la caméra vers le QR code
3. Attendre la détection automatique

**✅ Résultat Attendu** :
- ✅ Feedback visuel immédiat :
  - Icône ✓ verte apparaît
  - Message "Scan réussi !"
  - Fond vert léger sur le cadre
- ✅ Après 300ms → Navigation automatique vers le dossier du patient
- ✅ Le modal se ferme
- ✅ Le dossier du patient "Alice Martin" s'affiche

---

### Test 4 : QR Code Invalide

**Objectif** : Vérifier la gestion des erreurs

**Préparation** : Générer un QR code avec un ID inexistant :
```
MCB-xyz999-2025
```

**Étapes** :
1. Scanner ce QR code

**✅ Résultat Attendu** :
- ✅ Le scanner se ferme
- ✅ Une alerte s'affiche :
  - Titre : "Patient non trouvé"
  - Message : "Aucun patient trouvé avec l'identifiant: xyz999"
  - Bouton "OK"

---

### Test 5 : Permission Refusée

**Objectif** : Vérifier le message pour ouvrir les paramètres

**Préparation** :
1. Aller dans les paramètres du téléphone
2. Trouver l'application MediCare
3. Désactiver la permission Caméra

**Étapes** :
1. Dans l'app, cliquer sur **"Scanner QR"**

**✅ Résultat Attendu** :
- Un écran s'affiche avec :
  - ❌ Icône de caméra barrée (rouge)
  - Titre : "Autorisation requise"
  - Message : "L'accès à la caméra est nécessaire... Veuillez autoriser l'accès dans les paramètres."
  - Bouton bleu : **"Ouvrir les paramètres"**
  - Bouton gris : "Annuler"

2. Cliquer sur **"Ouvrir les paramètres"**

**✅ Résultat Attendu** :
- ✅ Les paramètres système s'ouvrent
- ✅ Vous êtes dirigé vers les paramètres de l'app

---

### Test 6 : Fermer le Scanner

**Objectif** : Vérifier la fermeture

**Étapes** :
1. Ouvrir le scanner
2. Cliquer sur le bouton **"X"** en haut à gauche

**✅ Résultat Attendu** :
- ✅ Le modal se ferme immédiatement
- ✅ Retour à l'écran "Recherche Patient"
- ✅ La caméra s'arrête

---

### Test 7 : Scanner à Nouveau

**Objectif** : Vérifier le bouton "Scanner à nouveau"

**Étapes** :
1. Scanner un QR code valide
2. Après le feedback "Scan réussi !", **ne pas bouger**
3. Observer le bouton **"Scanner à nouveau"** qui apparaît

**✅ Résultat Attendu** :
- ✅ Bouton blanc avec texte bleu : "Scanner à nouveau"
- ✅ Icône de rafraîchissement

4. Cliquer sur **"Scanner à nouveau"**

**✅ Résultat Attendu** :
- ✅ Le feedback disparaît
- ✅ Le scanner redevient actif
- ✅ Vous pouvez scanner un autre code

---

## 🐛 Problèmes Courants et Solutions

### ❌ "Erreur de caméra" s'affiche

**Causes possibles** :
1. Une autre app utilise la caméra
2. Problème matériel
3. Bug système

**Solution** :
- Cliquer sur **"Réessayer"**
- Fermer les autres apps utilisant la caméra
- Redémarrer l'app

---

### ❌ La caméra ne s'ouvre pas

**Causes possibles** :
1. Permission non accordée
2. Build natif non à jour

**Solution** :
```bash
# Rebuild l'app
npx expo run:android
# ou
npx expo run:ios
```

---

### ❌ Le QR code n'est pas détecté

**Causes possibles** :
1. QR code trop petit
2. Mauvais éclairage
3. QR code flou

**Solution** :
- Rapprocher/éloigner le téléphone
- Améliorer l'éclairage
- Stabiliser le téléphone

---

### ❌ "Initialisation de la caméra..." reste bloqué

**Causes possibles** :
1. Permission en attente
2. Caméra occupée

**Solution** :
- Attendre 5 secondes
- Fermer et rouvrir le scanner
- Redémarrer l'app

---

## 📊 Checklist de Test Complète

Cochez chaque test réussi :

- [ ] Test 1 : Demande de permission (première fois)
- [ ] Test 2 : Ouverture caméra (permission accordée)
- [ ] Test 3 : Scan QR code valide + navigation
- [ ] Test 4 : Scan QR code invalide + alerte
- [ ] Test 5 : Permission refusée + ouvrir paramètres
- [ ] Test 6 : Fermeture du scanner
- [ ] Test 7 : Scanner à nouveau
- [ ] Test 8 : Bouton "X" ferme le modal
- [ ] Test 9 : Bouton "Annuler" ferme le modal
- [ ] Test 10 : Gestion erreur caméra + réessayer

---

## 🎯 QR Codes de Test

Voici les QR codes à tester (générez-les avec un générateur en ligne) :

### ✅ Patients Valides

```
MCB-p001-2025  → Alice Martin
MCB-p002-2025  → Bob Dupont
MCB-p003-2025  → Charlie Dubois
```

### ❌ Patients Invalides

```
MCB-xyz999-2025  → Patient non trouvé
MCB-test-2025    → Patient non trouvé
INVALID-CODE     → Patient non trouvé
```

---

## 📱 Plateformes Testées

- [ ] **Android** (version : _____)
- [ ] **iOS** (version : _____)

---

## 📝 Notes de Test

Utilisez cet espace pour noter vos observations :

```
Date : _______________
Appareil : _______________
OS Version : _______________

Observations :
- 
- 
- 

Bugs trouvés :
- 
- 
- 
```

---

## ✅ Validation Finale

Si tous les tests passent :
- ✅ Le scanner fonctionne correctement
- ✅ Les permissions sont bien gérées
- ✅ Les erreurs sont gérées proprement
- ✅ L'expérience utilisateur est fluide

**Status** : Prêt pour la production ! 🚀

---

**Besoin d'aide ?** Consultez `SCANNER_FIX_SUMMARY.md` pour plus de détails techniques.
