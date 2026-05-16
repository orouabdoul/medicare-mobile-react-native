# 🎨 Système d'Alertes Moderne - README

## 🎯 Objectif

Remplacer les alertes natives `Alert.alert` par un système moderne, élégant et personnalisable avec animations fluides et design professionnel.

---

## ✨ Fonctionnalités

✅ **5 types d'alertes** : Success, Error, Warning, Info, Confirm  
✅ **Design moderne** : Coins arrondis, ombres élégantes, couleurs harmonieuses  
✅ **Animations fluides** : Entrée et sortie animées avec spring  
✅ **Auto-close** : Fermeture automatique optionnelle  
✅ **Responsive** : S'adapte à tous les smartphones  
✅ **TypeScript** : Typé et sécurisé  
✅ **Personnalisable** : Icônes, couleurs, boutons configurables  

---

## 🚀 Démarrage Rapide

### 1. Import

```typescript
import { useAlert } from '../../contexts/AlertContext';
```

### 2. Utilisation

```typescript
export default function MyScreen() {
  const alert = useAlert();
  
  // Alerte de succès
  alert.showSuccess('Succès', 'Opération réussie');
  
  // Alerte d'erreur
  alert.showError('Erreur', 'Une erreur est survenue');
  
  // Alerte de confirmation
  alert.showConfirm(
    'Confirmation',
    'Êtes-vous sûr ?',
    () => console.log('Confirmé')
  );
}
```

---

## 📖 Documentation

| Document | Description |
|----------|-------------|
| **ALERT_SYSTEM_GUIDE.md** | 📚 Guide complet avec tous les détails |
| **ALERT_MIGRATION_GUIDE.md** | 🔄 Guide de migration depuis Alert.alert |
| **ALERT_SYSTEM_README.md** | 📄 Ce fichier - Vue d'ensemble |

---

## 🎨 Types d'Alertes

### Success ✅
```typescript
alert.showSuccess('Succès', 'Opération réussie');
```
- Icône : ✅ check-circle verte
- Couleur : 🟢 Vert
- Auto-close : 2 secondes

### Error ❌
```typescript
alert.showError('Erreur', 'Une erreur est survenue');
```
- Icône : ❌ alert-circle rouge
- Couleur : 🔴 Rouge
- Bouton : OK

### Warning ⚠️
```typescript
alert.showWarning('Attention', 'Action irréversible');
```
- Icône : ⚠️ alert orange
- Couleur : 🟠 Orange
- Bouton : OK

### Info ℹ️
```typescript
alert.showInfo('Information', 'Session expire dans 5 min');
```
- Icône : ℹ️ information bleue
- Couleur : 🔵 Bleu
- Bouton : OK

### Confirm ❓
```typescript
alert.showConfirm(
  'Confirmation',
  'Êtes-vous sûr ?',
  () => console.log('Oui'),
  () => console.log('Non')
);
```
- Icône : ❓ help-circle bleue
- Couleur : 🔵 Bleu
- Boutons : Annuler + Confirmer

---

## 🔄 Migration

### Avant (Alert.alert)
```typescript
import { Alert } from 'react-native';
Alert.alert('Succès', 'Message');
```

### Après (CustomAlert)
```typescript
import { useAlert } from '../../contexts/AlertContext';
const alert = useAlert();
alert.showSuccess('Succès', 'Message');
```

---

## 📱 Aperçu Visuel

```
┌─────────────────────────────────┐
│                                 │
│         ┌─────────┐            │
│         │   ✅    │            │
│         └─────────┘            │
│                                 │
│         Succès                  │
│                                 │
│    Opération réussie            │
│                                 │
│      ┌──────────┐              │
│      │    OK    │              │
│      └──────────┘              │
│                                 │
└─────────────────────────────────┘
```

---

## 🎬 Animations

- **Entrée** : Scale 0.8 → 1 avec spring + Fade in
- **Sortie** : Scale 1 → 0.8 + Fade out
- **Durée** : 200ms entrée, 150ms sortie
- **Overlay** : Fade in/out synchronisé

---

## 📊 Comparaison

| Fonctionnalité | Alert.alert | CustomAlert |
|----------------|-------------|-------------|
| Design | ⚪ Basique | ✅ Moderne |
| Animations | ❌ | ✅ |
| Couleurs | ❌ | ✅ |
| Icônes | ❌ | ✅ |
| Auto-close | ❌ | ✅ |
| Responsive | ⚠️ | ✅ |

---

## 🛠️ Fichiers Créés

```
components/
  └── CustomAlert.tsx          # Composant d'alerte

contexts/
  └── AlertContext.tsx         # Provider + hook

app/
  └── _layout.tsx              # Modifié (AlertProvider ajouté)

Documentation/
  ├── ALERT_SYSTEM_GUIDE.md
  ├── ALERT_MIGRATION_GUIDE.md
  └── ALERT_SYSTEM_README.md
```

---

## ✅ Status

- [x] Composant CustomAlert créé
- [x] AlertContext et hook créés
- [x] AlertProvider ajouté dans _layout
- [x] Documentation complète
- [x] Exemple de migration (login_screen.tsx)
- [ ] Migration complète de tous les fichiers

---

## 🎯 Prochaines Étapes

1. **Tester** le système d'alertes
2. **Migrer** les autres fichiers (voir ALERT_MIGRATION_GUIDE.md)
3. **Vérifier** sur Android et iOS
4. **Valider** les animations et le responsive

---

## 📞 Utilisation

### Exemple Complet

```typescript
import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useAlert } from '../../contexts/AlertContext';

export default function ExampleScreen() {
  const alert = useAlert();
  
  const handleSuccess = () => {
    alert.showSuccess('Succès', 'Opération réussie');
  };
  
  const handleError = () => {
    alert.showError('Erreur', 'Une erreur est survenue');
  };
  
  const handleConfirm = () => {
    alert.showConfirm(
      'Confirmation',
      'Êtes-vous sûr de vouloir continuer ?',
      () => {
        console.log('Confirmé');
        alert.showSuccess('Confirmé', 'Action effectuée');
      },
      () => {
        console.log('Annulé');
      }
    );
  };
  
  return (
    <View>
      <TouchableOpacity onPress={handleSuccess}>
        <Text>Afficher Succès</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={handleError}>
        <Text>Afficher Erreur</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={handleConfirm}>
        <Text>Afficher Confirmation</Text>
      </TouchableOpacity>
    </View>
  );
}
```

---

## 🎨 Personnalisation Avancée

```typescript
// Alerte personnalisée avec icône et auto-close
alert.showAlert({
  type: 'success',
  title: 'Téléchargement terminé',
  message: 'Le fichier a été téléchargé avec succès',
  icon: 'download',
  autoClose: 3000,
  buttons: [
    { text: 'Ouvrir', onPress: () => openFile() },
    { text: 'OK', style: 'default' },
  ],
});
```

---

## 🏆 Avantages

1. **UX Premium** : Design moderne et professionnel
2. **Cohérence** : Style uniforme dans toute l'app
3. **Flexibilité** : Personnalisation complète
4. **Performance** : Animations natives optimisées
5. **Maintenabilité** : Code centralisé
6. **Accessibilité** : Support des lecteurs d'écran

---

**Créé le** : 16 mai 2026  
**Version** : 1.0.0  
**Status** : ✅ Prêt à l'emploi  
**Auteur** : Kiro AI Assistant
