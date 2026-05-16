# 🔐 Configuration des Permissions - Scan Caméra

## 📱 iOS Configuration

### 1. Modifier app.json

Ajoutez la description de la permission caméra dans `app.json` :

```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSCameraUsageDescription": "MediCare BJ a besoin d'accéder à votre caméra pour scanner les QR codes des patients et faciliter l'accès rapide aux dossiers médicaux."
      }
    }
  }
}
```

### 2. Build iOS

```bash
# Development build
npx expo run:ios

# Production build
eas build --platform ios
```

### 3. Tester sur simulateur

```bash
# Lancer sur simulateur
npx expo run:ios --device "iPhone 14"
```

**Note** : Le simulateur iOS ne peut pas utiliser la caméra réelle. Utilisez un appareil physique pour tester.

## 🤖 Android Configuration

### 1. Modifier app.json

Ajoutez la permission caméra dans `app.json` :

```json
{
  "expo": {
    "android": {
      "permissions": [
        "CAMERA"
      ]
    }
  }
}
```

### 2. AndroidManifest.xml (si nécessaire)

Si vous utilisez un build natif, ajoutez dans `android/app/src/main/AndroidManifest.xml` :

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-feature android:name="android.hardware.camera" android:required="false" />
    <uses-feature android:name="android.hardware.camera.autofocus" android:required="false" />
    
    <application>
        <!-- ... -->
    </application>
</manifest>
```

### 3. Build Android

```bash
# Development build
npx expo run:android

# Production build
eas build --platform android
```

### 4. Tester sur émulateur

```bash
# Lancer sur émulateur
npx expo run:android --device emulator-5554
```

**Note** : L'émulateur Android peut utiliser la webcam de votre ordinateur comme caméra.

## 🔧 Configuration complète app.json

Voici un exemple complet de configuration dans `app.json` :

```json
{
  "expo": {
    "name": "MediCare BJ",
    "slug": "medicare-bj",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "medicare",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/images/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#1A6B8A"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.medicare.bj",
      "infoPlist": {
        "NSCameraUsageDescription": "MediCare BJ a besoin d'accéder à votre caméra pour scanner les QR codes des patients et faciliter l'accès rapide aux dossiers médicaux.",
        "NSPhotoLibraryUsageDescription": "MediCare BJ a besoin d'accéder à vos photos pour vous permettre de choisir une photo de profil."
      }
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png",
        "backgroundColor": "#1A6B8A"
      },
      "package": "com.medicare.bj",
      "permissions": [
        "CAMERA",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE"
      ]
    },
    "plugins": [
      "expo-router",
      [
        "expo-camera",
        {
          "cameraPermission": "MediCare BJ a besoin d'accéder à votre caméra pour scanner les QR codes des patients."
        }
      ]
    ]
  }
}
```

## 🧪 Tester les permissions

### Test manuel

1. **Première ouverture du scanner**
   - L'app doit demander la permission
   - Accepter la permission
   - Le scanner doit s'ouvrir

2. **Permission refusée**
   - Refuser la permission
   - L'écran de permission doit s'afficher
   - Cliquer sur "Ouvrir les paramètres"
   - Les paramètres système doivent s'ouvrir

3. **Révoquer la permission**
   - Aller dans Paramètres > MediCare BJ
   - Désactiver la permission Caméra
   - Retourner à l'app
   - Cliquer sur "Scanner QR"
   - L'écran de permission doit s'afficher

### Test programmatique

```typescript
import { useCameraPermissions } from 'expo-camera';

function TestPermissions() {
  const [permission, requestPermission] = useCameraPermissions();

  console.log('Permission status:', permission?.status);
  console.log('Can ask again:', permission?.canAskAgain);
  console.log('Granted:', permission?.granted);

  return (
    <View>
      <Text>Status: {permission?.status}</Text>
      <Button title="Request" onPress={requestPermission} />
    </View>
  );
}
```

## 🔍 Vérifier les permissions

### iOS

```bash
# Vérifier Info.plist
cat ios/MediCareBJ/Info.plist | grep -A 1 "NSCameraUsageDescription"
```

### Android

```bash
# Vérifier AndroidManifest.xml
cat android/app/src/main/AndroidManifest.xml | grep "CAMERA"
```

## 🚨 Problèmes courants

### Problème 1 : Permission non demandée

**Symptôme** : L'app ne demande jamais la permission

**Solution** :
1. Vérifier que `expo-camera` est installé
2. Vérifier la configuration dans `app.json`
3. Rebuild l'app : `npx expo run:ios` ou `npx expo run:android`
4. Désinstaller et réinstaller l'app

### Problème 2 : Permission toujours refusée

**Symptôme** : Même après avoir accepté, la permission est refusée

**Solution** :
1. Aller dans Paramètres système
2. Trouver MediCare BJ
3. Activer manuellement la permission Caméra
4. Redémarrer l'app

### Problème 3 : Crash au démarrage du scanner

**Symptôme** : L'app crash quand on ouvre le scanner

**Solution** :
1. Vérifier les logs : `npx expo start`
2. Vérifier que la description de permission est présente
3. Vérifier que `expo-camera` est à jour
4. Nettoyer et rebuild : `npx expo start --clear`

### Problème 4 : "Camera not available"

**Symptôme** : Message d'erreur "Camera not available"

**Solution** :
1. Vérifier qu'aucune autre app n'utilise la caméra
2. Redémarrer l'appareil
3. Vérifier les permissions système
4. Tester avec l'app Caméra native

## 📋 Checklist de déploiement

Avant de déployer en production :

- [ ] Configuration iOS dans `app.json`
- [ ] Configuration Android dans `app.json`
- [ ] Description de permission claire et en français
- [ ] Test sur iPhone physique
- [ ] Test sur Android physique
- [ ] Test de refus de permission
- [ ] Test d'ouverture des paramètres
- [ ] Test de révocation de permission
- [ ] Vérification des builds de production
- [ ] Documentation utilisateur

## 📚 Ressources

- [Expo Camera Documentation](https://docs.expo.dev/versions/latest/sdk/camera/)
- [iOS Permissions Guide](https://developer.apple.com/documentation/avfoundation/cameras_and_media_capture/requesting_authorization_for_media_capture_on_ios)
- [Android Permissions Guide](https://developer.android.com/training/permissions/requesting)
- [Expo Config Plugins](https://docs.expo.dev/guides/config-plugins/)

## 🆘 Support

Si vous rencontrez des problèmes :

1. Vérifier cette documentation
2. Consulter les logs : `npx expo start`
3. Vérifier la version d'expo-camera : `npm list expo-camera`
4. Consulter les issues GitHub d'expo-camera
5. Contacter l'équipe de développement

---

**Dernière mise à jour** : Mai 2026
