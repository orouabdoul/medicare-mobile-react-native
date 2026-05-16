# 🚀 Démarrage Rapide - Scan par Caméra

## ✅ Installation terminée !

La fonctionnalité de scan par caméra est maintenant intégrée dans votre application MediCare BJ.

## 📱 Comment l'utiliser ?

### Pour les médecins

1. **Ouvrir l'espace Médecin**
   - Se connecter avec un compte médecin
   - Exemple : `medecin@demo` / `demo`

2. **Aller dans Recherche Patient**
   - Cliquer sur l'onglet "Recherche" dans la barre de navigation

3. **Cliquer sur "Scanner QR"**
   - Bouton visible à côté de la barre de recherche
   - Icône 📷 avec texte "Scanner QR"

4. **Autoriser la caméra** (première fois)
   - Une popup système demande l'autorisation
   - Cliquer sur "Autoriser" ou "OK"

5. **Scanner le QR code**
   - Pointer la caméra vers le QR code du patient
   - Le scan se fait automatiquement
   - Pas besoin de cliquer sur un bouton

6. **Accéder au dossier**
   - Après le scan, redirection automatique vers le dossier patient
   - Vous pouvez maintenant consulter toutes les informations

## 🎯 Format du QR code

Le QR code patient doit avoir ce format :
```
MCB-{ID_PATIENT}-2025
```

Exemples valides :
- `MCB-P1-2025`
- `MCB-ABC123-2025`
- `MCB-PATIENT001-2025`

## 🔧 Première utilisation

### Étape 1 : Lancer l'application

```bash
# Démarrer le serveur de développement
npx expo start
```

### Étape 2 : Scanner le QR code Expo

- Sur iOS : Ouvrir l'app Caméra et scanner le QR code
- Sur Android : Ouvrir Expo Go et scanner le QR code

### Étape 3 : Tester le scan

1. Se connecter en tant que médecin
2. Aller dans "Recherche"
3. Cliquer sur "Scanner QR"
4. Autoriser la caméra
5. Scanner un QR code de test

## 🧪 QR Code de test

Vous pouvez générer un QR code de test avec ce contenu :
```
MCB-P1-2025
```

Utilisez un générateur en ligne comme :
- https://www.qr-code-generator.com/
- https://www.qrcode-monkey.com/

## ❓ FAQ

### Q : La caméra ne s'ouvre pas
**R :** Vérifiez que vous avez autorisé l'accès à la caméra dans les paramètres de votre téléphone.

### Q : Le scan ne fonctionne pas
**R :** Assurez-vous que :
- Le QR code est bien visible et net
- Il y a suffisamment de lumière
- Le QR code a le bon format (`MCB-xxx-2025`)

### Q : "Permission refusée"
**R :** 
1. Cliquez sur "Ouvrir les paramètres"
2. Activez la permission Caméra
3. Retournez à l'application
4. Réessayez

### Q : "Patient non trouvé"
**R :** Le QR code scanné ne correspond à aucun patient dans la base de données. Vérifiez l'ID du patient.

### Q : Comment générer un QR code patient ?
**R :** Dans l'espace Patient, allez dans l'onglet "QR Code" pour générer et afficher le QR code personnel.

## 🎨 Captures d'écran

### Bouton de scan
Le bouton "Scanner QR" est visible dans l'écran de recherche patient, à côté de la barre de recherche.

### Scanner actif
Quand le scanner est ouvert, vous voyez :
- Un cadre blanc avec des coins
- Des instructions en bas
- Un bouton ✕ pour fermer en haut

### Scan réussi
Après un scan réussi :
- Icône ✓ verte
- Message "Scan réussi !"
- Redirection automatique

## 🔐 Sécurité

- Les données scannées ne sont pas stockées
- Seul l'ID patient est extrait du QR code
- La caméra est désactivée après le scan
- Aucune photo n'est prise ou sauvegardée

## 📞 Support

Si vous rencontrez un problème :

1. **Vérifier les permissions**
   - iOS : Réglages > MediCare BJ > Caméra
   - Android : Paramètres > Apps > MediCare BJ > Autorisations

2. **Redémarrer l'application**
   - Fermer complètement l'app
   - Rouvrir et réessayer

3. **Consulter la documentation**
   - `CAMERA_SCAN_GUIDE.md` - Guide complet
   - `PERMISSIONS_SETUP.md` - Configuration des permissions
   - `SCAN_FEATURE_SUMMARY.md` - Résumé de la fonctionnalité

4. **Contacter le support**
   - Email : support@medicare-bj.com
   - Téléphone : +229 XX XX XX XX

## 🎉 C'est tout !

Vous êtes prêt à utiliser la fonctionnalité de scan par caméra.

**Bon scan ! 📷**

---

**MediCare BJ** - Votre santé, numérique et sécurisée
