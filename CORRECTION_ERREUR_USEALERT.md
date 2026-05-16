# 🔧 Correction de l'Erreur "useAlert is not defined"

## ❌ Erreur Rencontrée

```
Uncaught Error: useAlert is not defined
```

**Fichier** : `app/patient/(tabs)/qrcode_screen.tsx`

---

## 🔍 Cause du Problème

L'import de `useAlert` était **manquant** dans le fichier. Le hook était utilisé dans le code mais n'était pas importé.

### Code Problématique

```typescript
// ❌ Import manquant
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useMemo, useState } from "react";
import {
    Modal,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { SafeScreen } from "../../../components/SafeScreen";
// ❌ useAlert n'est pas importé !

export default function QRCodeScreen() {
  const alert = useAlert(); // ❌ Erreur : useAlert is not defined
  // ...
}
```

---

## ✅ Solution Appliquée

Ajout de l'import manquant :

```typescript
// ✅ Import ajouté
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useMemo, useState } from "react";
import {
    Modal,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { SafeScreen } from "../../../components/SafeScreen";
import { useAlert } from "../../../contexts/AlertContext"; // ✅ Import ajouté

export default function QRCodeScreen() {
  const alert = useAlert(); // ✅ Fonctionne maintenant
  // ...
}
```

---

## 📝 Checklist de Migration

Lors de la migration d'un fichier, **toujours suivre ces étapes** :

### ✅ Étape 1 : Ajouter l'Import

```typescript
import { useAlert } from '../../../contexts/AlertContext';
```

**Note** : Le chemin dépend de la profondeur du fichier :
- `app/auth/login.tsx` → `../../contexts/AlertContext`
- `app/patient/(tabs)/screen.tsx` → `../../../contexts/AlertContext`
- `app/medecin/(tabs)/screen.tsx` → `../../../contexts/AlertContext`

### ✅ Étape 2 : Supprimer l'Import Alert (si présent)

```typescript
// ❌ Supprimer
import { Alert } from 'react-native';
```

### ✅ Étape 3 : Initialiser le Hook

```typescript
export default function MyScreen() {
  const alert = useAlert(); // ← Ajouter cette ligne
  // ...
}
```

### ✅ Étape 4 : Remplacer Alert.alert

```typescript
// ❌ Avant
Alert.alert('Titre', 'Message');

// ✅ Après
alert.showSuccess('Titre', 'Message');
// ou
alert.showError('Titre', 'Message');
// ou
alert.showWarning('Titre', 'Message');
```

### ✅ Étape 5 : Vérifier la Compilation

```bash
# Vérifier qu'il n'y a pas d'erreurs
npm start
```

---

## 🎯 Chemins d'Import Corrects

### Structure du Projet

```
medicare-mobile-react-native/
├── contexts/
│   └── AlertContext.tsx          ← Le fichier source
├── app/
│   ├── auth/
│   │   └── login.tsx             → import { useAlert } from '../../contexts/AlertContext'
│   ├── patient/
│   │   └── (tabs)/
│   │       └── screen.tsx        → import { useAlert } from '../../../contexts/AlertContext'
│   └── medecin/
│       └── (tabs)/
│           └── screen.tsx        → import { useAlert } from '../../../contexts/AlertContext'
```

### Règle Simple

Comptez le nombre de niveaux à remonter :
- `app/auth/` → 2 niveaux → `../../contexts/AlertContext`
- `app/patient/(tabs)/` → 3 niveaux → `../../../contexts/AlertContext`
- `app/medecin/(tabs)/` → 3 niveaux → `../../../contexts/AlertContext`

---

## 🧪 Test de Validation

### 1. Vérifier l'Import

```typescript
// ✅ Bon
import { useAlert } from '../../../contexts/AlertContext';

// ❌ Mauvais (chemin incorrect)
import { useAlert } from '../../contexts/AlertContext';

// ❌ Mauvais (fichier incorrect)
import { useAlert } from '../../../context/AlertContext';
```

### 2. Vérifier l'Initialisation

```typescript
export default function MyScreen() {
  const alert = useAlert(); // ✅ Doit être dans le composant
  
  // ❌ Pas en dehors du composant
}

// ❌ Pas ici
const alert = useAlert();
```

### 3. Vérifier l'Utilisation

```typescript
// ✅ Bon
const handleClick = () => {
  alert.showSuccess('Succès', 'Message');
};

// ❌ Mauvais (Alert.alert au lieu de alert.show...)
const handleClick = () => {
  Alert.alert('Succès', 'Message');
};
```

---

## 🔄 Commandes de Test

### Redémarrer l'Application

```bash
# Arrêter le serveur (Ctrl+C)
npm start
```

### Nettoyer le Cache (si nécessaire)

```bash
npx expo start --clear
```

### Vérifier les Erreurs

```bash
# Les erreurs s'afficheront dans le terminal
# ou dans le navigateur/app
```

---

## 📊 Résumé de la Correction

| Aspect | Avant | Après |
|--------|-------|-------|
| **Import useAlert** | ❌ Manquant | ✅ Ajouté |
| **Erreur** | ❌ "useAlert is not defined" | ✅ Aucune erreur |
| **Compilation** | ❌ Échec | ✅ Succès |
| **Fonctionnement** | ❌ Crash | ✅ Fonctionne |

---

## 💡 Conseils pour Éviter Cette Erreur

### 1. Toujours Vérifier les Imports

Avant de sauvegarder, vérifier que tous les imports sont présents :

```typescript
// ✅ Checklist
import { useAlert } from '../../../contexts/AlertContext'; // ← Import
const alert = useAlert(); // ← Initialisation
alert.showSuccess(...); // ← Utilisation
```

### 2. Utiliser l'Auto-Import de l'IDE

La plupart des IDE (VS Code, WebStorm) peuvent auto-importer :
- Taper `useAlert`
- Attendre la suggestion
- Appuyer sur Tab/Enter

### 3. Copier-Coller depuis un Fichier Migré

Utiliser `app/auth/login_screen.tsx` comme référence :

```typescript
// Copier ces lignes depuis login_screen.tsx
import { useAlert } from '../../contexts/AlertContext';
const alert = useAlert();
```

---

## ✅ Validation Finale

### Checklist

- [x] Import `useAlert` ajouté
- [x] Chemin d'import correct
- [x] Hook initialisé dans le composant
- [x] `Alert.alert` remplacés par `alert.show...`
- [x] Aucune erreur de compilation
- [ ] Testé sur appareil réel

---

## 🎉 Résultat

**Avant** : ❌ Erreur "useAlert is not defined"  
**Après** : ✅ Fonctionne correctement

Le fichier `qrcode_screen.tsx` est maintenant **complètement migré** et **fonctionnel** !

---

**Date de correction** : 16 mai 2026  
**Fichier corrigé** : `app/patient/(tabs)/qrcode_screen.tsx`  
**Type d'erreur** : Import manquant  
**Status** : ✅ Corrigé
