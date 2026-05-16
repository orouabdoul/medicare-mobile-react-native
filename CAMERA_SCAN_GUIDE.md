# 📷 Guide de Scan par Caméra - MediCare BJ

## 🎯 Vue d'ensemble

Fonctionnalité complète de scan par caméra pour l'espace Médecin, permettant de scanner rapidement les QR codes des patients pour accéder à leurs dossiers médicaux.

## ✨ Fonctionnalités

- ✅ **Scan QR code** - Scan automatique des QR codes patients
- ✅ **Scan codes-barres** - Support EAN13, EAN8, Code128, Code39
- ✅ **Gestion des permissions** - Demande et gestion automatique des permissions caméra
- ✅ **Interface intuitive** - Cadre de scan visible avec coins animés
- ✅ **Feedback visuel** - Animation de scan et confirmation visuelle
- ✅ **Gestion d'erreurs** - Messages clairs pour tous les cas d'erreur
- ✅ **Compatible iOS & Android** - Fonctionne sur tous les appareils
- ✅ **Responsive** - S'adapte à toutes les tailles d'écran
- ✅ **Safe Areas** - Respect des zones sécurisées (encoche, etc.)

## 📦 Installation

### Dépendances requises

```bash
# Installer expo-camera
npx expo install expo-camera
```

### Configuration

#### iOS (ios/Info.plist)
```xml
<key>NSCameraUsageDescription</key>
<string>MediCare BJ a besoin d'accéder à votre caméra pour scanner les QR codes des patients.</string>
```

#### Android (android/app/src/main/AndroidManifest.xml)
```xml
<uses-permission android:name="android.permission.CAMERA" />
```

## 🚀 Utilisation

### 1. Composant QRScanner

Le composant principal pour scanner les QR codes :

```typescript
import { QRScanner } from '../components/QRScanner';

function MyScreen() {
  const [scanOpen, setScanOpen] = useState(false);

  const handleScanSuccess = (data: string) => {
    console.log('QR Code scanné:', data);
    // Traiter les données du QR code
    setScanOpen(false);
  };

  const handleClose = () => {
    setScanOpen(false);
  };

  return (
    <>
      <Button onPress={() => setScanOpen(true)}>
        Scanner QR Code
      </Button>

      <Modal visible={scanOpen} animationType="slide" presentationStyle="fullScreen">
        <QRScanner
          onScanSuccess={handleScanSuccess}
          onClose={handleClose}
          title="Scanner le QR code patient"
          subtitle="Pointez la caméra vers le QR code"
        />
      </Modal>
    </>
  );
}
```

### 2. Props du composant QRScanner

| Prop | Type | Requis | Description |
|------|------|--------|-------------|
| `onScanSuccess` | `(data: string) => void` | ✅ | Callback appelé après un scan réussi |
| `onClose` | `() => void` | ✅ | Callback pour fermer le scanner |
| `title` | `string` | ❌ | Titre affiché en haut (défaut: "Scanner le QR code") |
| `subtitle` | `string` | ❌ | Sous-titre avec instructions (défaut: "Pointez la caméra...") |

### 3. Intégration dans l'écran de recherche patient

```typescript
import { QRScanner } from '../../../components/QRScanner';
import { PATIENTS } from '../../../src/data/mock';

export default function PatientSearchScreen() {
  const [scanOpen, setScanOpen] = useState(false);

  const handleScanSuccess = (data: string) => {
    try {
      // Parser les données du QR code
      // Format attendu: "MCB-{patientId}-2025"
      let patientId = data;

      const match = data.match(/MCB-([a-zA-Z0-9]+)-\d{4}/i);
      if (match) {
        patientId = match[1].toLowerCase();
      }

      // Vérifier si le patient existe
      const patient = PATIENTS.find(p => p.id === patientId);
      
      if (patient) {
        setScanOpen(false);
        // Naviguer vers le dossier patient
        navigation.navigate('PatientFile', { patientId });
      } else {
        Alert.alert('Patient non trouvé', `Aucun patient avec l'ID: ${patientId}`);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de lire le QR code');
    }
  };

  return (
    <View>
      <TouchableOpacity onPress={() => setScanOpen(true)}>
        <Text>Scanner QR</Text>
      </TouchableOpacity>

      <Modal visible={scanOpen} animationType="slide" presentationStyle="fullScreen">
        <QRScanner
          onScanSuccess={handleScanSuccess}
          onClose={() => setScanOpen(false)}
        />
      </Modal>
    </View>
  );
}
```

## 🎨 Interface utilisateur

### États du scanner

#### 1. État de chargement
- Affiche un spinner
- Message "Initialisation de la caméra..."
- Bouton de fermeture disponible

#### 2. Permission refusée
- Icône de caméra barrée
- Message explicatif
- Bouton "Ouvrir les paramètres"
- Bouton "Annuler"

#### 3. Scanner actif
- Vue caméra en plein écran
- Overlay sombre semi-transparent
- Cadre de scan avec coins animés
- Instructions en bas
- Bouton de fermeture en haut

#### 4. Scan réussi
- Overlay vert avec icône de validation
- Message "Scan réussi !"
- Redirection automatique après 300ms

### Éléments visuels

```
┌─────────────────────────────────┐
│  ✕  Scanner le QR code patient  │  ← Header
├─────────────────────────────────┤
│                                 │
│         ┌─────────┐             │
│         │         │             │  ← Zone de scan
│         │    📷   │             │     avec cadre
│         │         │             │
│         └─────────┘             │
│                                 │
├─────────────────────────────────┤
│  ℹ️  Alignez le QR code dans    │  ← Instructions
│     le cadre pour scanner       │
└─────────────────────────────────┘
```

## 🔧 Gestion des permissions

### Flux de permissions

```
┌─────────────────┐
│  Ouvrir scanner │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Permission ?    │
└────┬────────┬───┘
     │        │
     │        └─────────────┐
     │                      │
     ▼                      ▼
┌─────────────┐    ┌──────────────────┐
│  Accordée   │    │  Non accordée    │
└──────┬──────┘    └────────┬─────────┘
       │                    │
       │                    ▼
       │           ┌──────────────────┐
       │           │ Peut demander ?  │
       │           └────┬────────┬────┘
       │                │        │
       │                │        └──────────┐
       │                ▼                   ▼
       │       ┌─────────────────┐  ┌──────────────┐
       │       │ Demander        │  │ Refusée      │
       │       │ permission      │  │ définitivement│
       │       └────────┬────────┘  └──────┬───────┘
       │                │                   │
       │                ▼                   │
       │       ┌─────────────────┐          │
       │       │ Accordée ?      │          │
       │       └────┬────────┬───┘          │
       │            │        │              │
       │            │        └──────────────┤
       │            ▼                       │
       │    ┌──────────────┐               │
       │    │   Accordée   │               │
       │    └──────┬───────┘               │
       │           │                       │
       ▼           ▼                       ▼
┌──────────────────────────┐    ┌──────────────────┐
│  Afficher scanner        │    │ Afficher écran   │
│  avec caméra active      │    │ de permission    │
└──────────────────────────┘    └──────────────────┘
```

### Codes de gestion

```typescript
// Vérifier la permission
const [permission, requestPermission] = useCameraPermissions();

// États possibles
if (!permission) {
  // Chargement initial
}

if (permission.granted) {
  // Permission accordée - afficher le scanner
}

if (permission.canAskAgain) {
  // Peut demander la permission
  await requestPermission();
}

if (!permission.granted && !permission.canAskAgain) {
  // Permission refusée définitivement
  // Afficher l'écran pour ouvrir les paramètres
}
```

## 📱 Types de codes supportés

Le scanner supporte plusieurs types de codes :

| Type | Description | Exemple d'usage |
|------|-------------|-----------------|
| **QR Code** | Code 2D carré | QR code patient principal |
| **EAN-13** | Code-barres 13 chiffres | Médicaments |
| **EAN-8** | Code-barres 8 chiffres | Petits produits |
| **Code 128** | Code-barres alphanumérique | Documents médicaux |
| **Code 39** | Code-barres alphanumérique | Équipements |

### Configuration des types de codes

```typescript
<CameraView
  barcodeScannerSettings={{
    barcodeTypes: ['qr', 'ean13', 'ean8', 'code128', 'code39'],
  }}
/>
```

## 🎯 Format des QR codes patients

### Format standard
```
MCB-{patientId}-2025
```

### Exemples
```
MCB-P1-2025
MCB-ABC123-2025
MCB-PATIENT001-2025
```

### Parsing du QR code

```typescript
function parsePatientQR(data: string): string | null {
  // Extraire l'ID du format MCB-xxx-2025
  const match = data.match(/MCB-([a-zA-Z0-9]+)-\d{4}/i);
  
  if (match) {
    return match[1].toLowerCase();
  }
  
  // Si pas de match, retourner les données brutes
  return data;
}
```

## 🐛 Gestion des erreurs

### Erreurs courantes

#### 1. Permission refusée
```typescript
if (!permission.granted && !permission.canAskAgain) {
  // Afficher l'écran de permission avec bouton vers paramètres
  return <PermissionDeniedScreen />;
}
```

#### 2. Caméra indisponible
```typescript
try {
  // Initialiser la caméra
} catch (error) {
  Alert.alert(
    'Caméra indisponible',
    'Impossible d\'accéder à la caméra. Vérifiez qu\'aucune autre application ne l\'utilise.'
  );
}
```

#### 3. QR code invalide
```typescript
const handleScanSuccess = (data: string) => {
  try {
    const patientId = parsePatientQR(data);
    
    if (!patientId) {
      throw new Error('Format invalide');
    }
    
    // Vérifier que le patient existe
    const patient = findPatient(patientId);
    
    if (!patient) {
      Alert.alert('Patient non trouvé', `ID: ${patientId}`);
      return;
    }
    
    // Succès
    navigateToPatient(patientId);
  } catch (error) {
    Alert.alert('Erreur', 'QR code invalide');
  }
};
```

#### 4. Échec du scan
```typescript
// Bouton pour réessayer
{hasScanned && (
  <TouchableOpacity onPress={() => setHasScanned(false)}>
    <Text>Scanner à nouveau</Text>
  </TouchableOpacity>
)}
```

## 🔒 Sécurité et confidentialité

### Bonnes pratiques

1. **Demander la permission au bon moment**
   - Ne pas demander au lancement de l'app
   - Demander quand l'utilisateur clique sur "Scanner"
   - Expliquer pourquoi la permission est nécessaire

2. **Respecter le refus de l'utilisateur**
   - Ne pas redemander constamment
   - Proposer une alternative (saisie manuelle)
   - Permettre d'ouvrir les paramètres

3. **Sécuriser les données scannées**
   - Valider le format du QR code
   - Vérifier que le patient existe
   - Ne pas stocker les données du QR code

4. **Feedback utilisateur**
   - Indiquer clairement quand le scan est en cours
   - Confirmer visuellement le succès du scan
   - Afficher des messages d'erreur clairs

## 🧪 Tests

### Test sur différents appareils

#### iOS
```bash
# Simulateur iOS
npx expo run:ios

# Appareil physique
# Scanner le QR code avec Expo Go
```

#### Android
```bash
# Émulateur Android
npx expo run:android

# Appareil physique
# Scanner le QR code avec Expo Go
```

### Scénarios de test

- [ ] Scanner un QR code valide
- [ ] Scanner un QR code invalide
- [ ] Refuser la permission caméra
- [ ] Accorder la permission caméra
- [ ] Ouvrir les paramètres depuis l'écran de permission
- [ ] Fermer le scanner pendant le scan
- [ ] Scanner plusieurs QR codes successivement
- [ ] Tester en mode portrait
- [ ] Tester en mode paysage
- [ ] Tester sur petit écran (iPhone SE)
- [ ] Tester sur grand écran (iPad)

## 📚 Ressources

### Documentation
- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [React Native Permissions](https://reactnative.dev/docs/permissionsandroid)
- [QR Code Format](https://en.wikipedia.org/wiki/QR_code)

### Exemples
- [Expo Camera Example](https://github.com/expo/expo/tree/main/apps/native-component-list/src/screens/Camera)
- [Barcode Scanner Tutorial](https://docs.expo.dev/tutorial/barcode-scanner/)

## 🆘 Dépannage

### Problème : La caméra ne s'ouvre pas

**Solution :**
1. Vérifier que `expo-camera` est installé
2. Vérifier les permissions dans Info.plist (iOS) ou AndroidManifest.xml (Android)
3. Redémarrer l'application
4. Vérifier qu'aucune autre app n'utilise la caméra

### Problème : Permission toujours refusée

**Solution :**
1. Aller dans Paramètres > MediCare BJ > Permissions
2. Activer la permission Caméra
3. Redémarrer l'application

### Problème : Le scan ne fonctionne pas

**Solution :**
1. Vérifier que le QR code est bien visible
2. Améliorer l'éclairage
3. Nettoyer l'objectif de la caméra
4. Vérifier le format du QR code

### Problème : L'app crash au scan

**Solution :**
1. Vérifier les logs : `npx expo start`
2. Vérifier que tous les imports sont corrects
3. Vérifier que le callback `onScanSuccess` ne fait pas d'erreur
4. Ajouter des try/catch dans les handlers

## 📝 Changelog

### Version 1.0.0 (Mai 2026)
- ✨ Première version du scanner QR
- ✨ Support QR code et codes-barres
- ✨ Gestion complète des permissions
- ✨ Interface responsive
- ✨ Feedback visuel
- ✨ Gestion d'erreurs

---

**Développé avec ❤️ pour MediCare BJ**
