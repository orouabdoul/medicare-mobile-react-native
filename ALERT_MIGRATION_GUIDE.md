# 🔄 Guide de Migration des Alertes - Référence Rapide

## 📋 Tableau de Conversion

| Alert.alert (Ancien) | useAlert (Nouveau) | Type |
|---------------------|-------------------|------|
| `Alert.alert('Succès', 'Message')` | `alert.showSuccess('Succès', 'Message')` | Success ✅ |
| `Alert.alert('Erreur', 'Message')` | `alert.showError('Erreur', 'Message')` | Error ❌ |
| `Alert.alert('Attention', 'Message')` | `alert.showWarning('Attention', 'Message')` | Warning ⚠️ |
| `Alert.alert('Info', 'Message')` | `alert.showInfo('Info', 'Message')` | Info ℹ️ |

---

## 🔄 Patterns de Migration

### Pattern 1 : Alerte Simple

```typescript
// ❌ AVANT
import { Alert } from 'react-native';
Alert.alert('Succès', 'Opération réussie');

// ✅ APRÈS
import { useAlert } from '../../contexts/AlertContext';
const alert = useAlert();
alert.showSuccess('Succès', 'Opération réussie');
```

---

### Pattern 2 : Alerte avec Confirmation

```typescript
// ❌ AVANT
Alert.alert('Confirmation', 'Êtes-vous sûr ?', [
  { text: 'Annuler', style: 'cancel' },
  { text: 'OK', onPress: () => handleConfirm() },
]);

// ✅ APRÈS
alert.showConfirm(
  'Confirmation',
  'Êtes-vous sûr ?',
  () => handleConfirm(),
  () => console.log('Annulé') // Optionnel
);
```

---

### Pattern 3 : Alerte avec Boutons Multiples

```typescript
// ❌ AVANT
Alert.alert('Choisir', 'Sélectionnez une option', [
  { text: 'Option 1', onPress: () => option1() },
  { text: 'Option 2', onPress: () => option2() },
  { text: 'Annuler', style: 'cancel' },
]);

// ✅ APRÈS
alert.showAlert({
  type: 'info',
  title: 'Choisir',
  message: 'Sélectionnez une option',
  buttons: [
    { text: 'Option 1', onPress: () => option1() },
    { text: 'Option 2', onPress: () => option2() },
    { text: 'Annuler', style: 'cancel' },
  ],
});
```

---

### Pattern 4 : Alerte de Déconnexion

```typescript
// ❌ AVANT
Alert.alert('Déconnexion', 'Voulez-vous vous déconnecter ?', [
  { text: 'Annuler', style: 'cancel' },
  { text: 'Déconnexion', onPress: () => logout() },
]);

// ✅ APRÈS
alert.showConfirm(
  'Déconnexion',
  'Voulez-vous vous déconnecter ?',
  () => logout()
);
```

---

### Pattern 5 : Alerte d'Erreur de Validation

```typescript
// ❌ AVANT
if (!email || !password) {
  Alert.alert('Erreur', 'Veuillez remplir tous les champs');
  return;
}

// ✅ APRÈS
if (!email || !password) {
  alert.showError('Erreur', 'Veuillez remplir tous les champs');
  return;
}
```

---

### Pattern 6 : Alerte de Succès après Action

```typescript
// ❌ AVANT
try {
  await saveData();
  Alert.alert('Succès', 'Données sauvegardées');
} catch (error) {
  Alert.alert('Erreur', 'Échec de la sauvegarde');
}

// ✅ APRÈS
try {
  await saveData();
  alert.showSuccess('Succès', 'Données sauvegardées');
} catch (error) {
  alert.showError('Erreur', 'Échec de la sauvegarde');
}
```

---

## 📝 Fichiers à Migrer

Voici la liste des fichiers contenant des `Alert.alert` :

### 🔴 Priorité Haute (Écrans Principaux)

- [ ] `app/auth/login_screen.tsx` ✅ **MIGRÉ**
- [ ] `app/auth/register_screen.tsx`
- [ ] `app/auth/register_pro_screen.tsx`
- [ ] `app/patient/(tabs)/profil_screen.tsx`
- [ ] `app/medecin/(tabs)/profil_screen.tsx`

### 🟠 Priorité Moyenne (Fonctionnalités)

- [ ] `app/patient/(tabs)/appointment_screen.tsx`
- [ ] `app/patient/(tabs)/dossier_screen.tsx`
- [ ] `app/patient/(tabs)/qrcode_screen.tsx`
- [ ] `app/medecin/(tabs)/new_consultation_screen.tsx`
- [ ] `app/medecin/(tabs)/new_prescription_screen.tsx`
- [ ] `app/medecin/(tabs)/patient_search_screen.tsx`

### 🟢 Priorité Basse (Autres)

- [ ] `app/auth/landing.tsx`
- [ ] `app/patient/(tabs)/_layout_patient.tsx`
- [ ] `app/medecin/(tabs)/_layout_medecin.tsx`
- [ ] `app/medecin/(tabs)/qr_scanner_modal.tsx`
- [ ] `components/QRScanner.tsx`

---

## 🛠️ Étapes de Migration par Fichier

### 1. Ajouter l'Import

```typescript
// Ajouter en haut du fichier
import { useAlert } from '../../contexts/AlertContext';

// Supprimer (si présent)
import { Alert } from 'react-native';
```

### 2. Initialiser le Hook

```typescript
export default function MyScreen() {
  const alert = useAlert();
  // ... reste du code
}
```

### 3. Remplacer les Alert.alert

Utiliser le tableau de conversion ci-dessus pour remplacer chaque occurrence.

### 4. Tester

- Tester chaque alerte modifiée
- Vérifier les animations
- Tester sur Android et iOS

---

## 🎯 Exemples Complets de Migration

### Exemple 1 : login_screen.tsx

```typescript
// ❌ AVANT
import { Alert } from 'react-native';

export default function LoginScreen() {
  const submit = () => {
    if (!email || !password) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }
    
    if (password !== DEMO_PASSWORD) {
      Alert.alert("Connexion impossible", "Mot de passe invalide");
      return;
    }
    
    Alert.alert("Connexion réussie", "Bienvenue");
    router.replace("/dashboard");
  };
}

// ✅ APRÈS
import { useAlert } from '../../contexts/AlertContext';

export default function LoginScreen() {
  const alert = useAlert();
  
  const submit = () => {
    if (!email || !password) {
      alert.showError("Erreur", "Veuillez remplir tous les champs");
      return;
    }
    
    if (password !== DEMO_PASSWORD) {
      alert.showError("Connexion impossible", "Mot de passe invalide");
      return;
    }
    
    alert.showSuccess("Connexion réussie", "Bienvenue");
    router.replace("/dashboard");
  };
}
```

---

### Exemple 2 : profil_screen.tsx

```typescript
// ❌ AVANT
const handleLogout = () => {
  Alert.alert("Déconnexion", "Voulez-vous vous déconnecter ?", [
    { text: "Annuler", style: "cancel" },
    { text: "Déconnexion", onPress: () => logout() },
  ]);
};

const handleSave = () => {
  Alert.alert("Succès", "Profil mis à jour");
};

// ✅ APRÈS
const alert = useAlert();

const handleLogout = () => {
  alert.showConfirm(
    "Déconnexion",
    "Voulez-vous vous déconnecter ?",
    () => logout()
  );
};

const handleSave = () => {
  alert.showSuccess("Succès", "Profil mis à jour");
};
```

---

### Exemple 3 : appointment_screen.tsx

```typescript
// ❌ AVANT
const cancelAppointment = (id: string) => {
  Alert.alert("Rendez-vous", "Rendez-vous annulé");
};

const rescheduleAppointment = (id: string, newSlot: string) => {
  Alert.alert("Rendez-vous", `Rendez-vous reprogrammé à ${newSlot}`);
};

// ✅ APRÈS
const alert = useAlert();

const cancelAppointment = (id: string) => {
  alert.showSuccess("Rendez-vous", "Rendez-vous annulé");
};

const rescheduleAppointment = (id: string, newSlot: string) => {
  alert.showSuccess("Rendez-vous", `Rendez-vous reprogrammé à ${newSlot}`);
};
```

---

## 🔍 Recherche et Remplacement

### Commande de Recherche

Pour trouver tous les `Alert.alert` dans le projet :

```bash
# Dans le terminal
grep -r "Alert.alert" app/ components/
```

### Pattern de Remplacement

1. **Rechercher** : `Alert\.alert\(`
2. **Analyser** : Type d'alerte (succès, erreur, confirmation)
3. **Remplacer** : Par la méthode appropriée de `useAlert`

---

## ✅ Checklist de Migration Complète

### Préparation

- [x] `AlertProvider` ajouté dans `_layout.tsx`
- [x] `CustomAlert` component créé
- [x] `AlertContext` créé
- [x] Documentation créée

### Migration des Fichiers

#### Auth

- [x] `app/auth/login_screen.tsx` ✅
- [ ] `app/auth/register_screen.tsx`
- [ ] `app/auth/register_pro_screen.tsx`
- [ ] `app/auth/landing.tsx`

#### Patient

- [ ] `app/patient/(tabs)/profil_screen.tsx`
- [ ] `app/patient/(tabs)/appointment_screen.tsx`
- [ ] `app/patient/(tabs)/dossier_screen.tsx`
- [ ] `app/patient/(tabs)/qrcode_screen.tsx`
- [ ] `app/patient/(tabs)/_layout_patient.tsx`

#### Médecin

- [ ] `app/medecin/(tabs)/profil_screen.tsx`
- [ ] `app/medecin/(tabs)/new_consultation_screen.tsx`
- [ ] `app/medecin/(tabs)/new_prescription_screen.tsx`
- [ ] `app/medecin/(tabs)/patient_search_screen.tsx`
- [ ] `app/medecin/(tabs)/_layout_medecin.tsx`
- [ ] `app/medecin/(tabs)/qr_scanner_modal.tsx`

#### Components

- [ ] `components/QRScanner.tsx`

### Tests

- [ ] Tester toutes les alertes migrées
- [ ] Vérifier les animations
- [ ] Tester sur Android
- [ ] Tester sur iOS
- [ ] Vérifier la responsivité

---

## 🎨 Avantages de la Migration

| Aspect | Avant | Après |
|--------|-------|-------|
| Design | ⚪ Natif basique | ✅ Moderne et élégant |
| Animations | ❌ Aucune | ✅ Fluides |
| Personnalisation | ⚠️ Limitée | ✅ Complète |
| Cohérence | ⚠️ Variable | ✅ Uniforme |
| UX | ⚪ Standard | ✅ Premium |

---

## 📞 Support

Pour toute question sur la migration :

1. Consulter `ALERT_SYSTEM_GUIDE.md` pour la documentation complète
2. Voir les exemples dans `app/auth/login_screen.tsx`
3. Tester avec les différents types d'alertes

---

**Date de création** : 16 mai 2026  
**Status** : 🚀 En cours de migration  
**Progression** : 1/20 fichiers migrés (5%)
