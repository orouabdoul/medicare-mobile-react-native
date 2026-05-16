# 🎨 Système d'Alertes Moderne - Guide Complet

## 📋 Vue d'Ensemble

Le nouveau système d'alertes remplace les `Alert.alert` natifs par des modales modernes, élégantes et personnalisables avec :

✅ **Design moderne** : Coins arrondis, ombres élégantes, animations fluides  
✅ **Typé et sécurisé** : Support TypeScript complet  
✅ **Responsive** : S'adapte à tous les smartphones  
✅ **5 types d'alertes** : Success, Error, Warning, Info, Confirm  
✅ **Animations fluides** : Entrée et sortie animées  
✅ **Auto-close** : Fermeture automatique optionnelle  
✅ **Personnalisable** : Icônes, couleurs, boutons configurables  

---

## 🚀 Installation

### 1. Fichiers Créés

```
components/
  └── CustomAlert.tsx          # Composant d'alerte moderne

contexts/
  └── AlertContext.tsx         # Provider et hook useAlert

app/
  └── _layout.tsx              # Modifié pour inclure AlertProvider
```

### 2. Provider Ajouté

Le `AlertProvider` a été ajouté dans `app/_layout.tsx` :

```typescript
<AlertProvider>
  <ChatProvider>
    <Stack>...</Stack>
  </ChatProvider>
</AlertProvider>
```

---

## 📖 Utilisation

### Import du Hook

```typescript
import { useAlert } from '../../contexts/AlertContext';

export default function MyScreen() {
  const alert = useAlert();
  
  // Utiliser les méthodes d'alerte
}
```

### Méthodes Disponibles

#### 1. **Alerte de Succès** ✅

```typescript
// Avec auto-close (2 secondes par défaut)
alert.showSuccess('Succès', 'Opération réussie');

// Sans auto-close
alert.showSuccess('Succès', 'Opération réussie', 0);

// Auto-close personnalisé (5 secondes)
alert.showSuccess('Succès', 'Opération réussie', 5000);
```

**Apparence** :
- ✅ Icône verte check-circle
- 🟢 Fond vert clair
- ⏱️ Fermeture automatique après 2 secondes

---

#### 2. **Alerte d'Erreur** ❌

```typescript
alert.showError('Erreur', 'Une erreur est survenue');
```

**Apparence** :
- ❌ Icône rouge alert-circle
- 🔴 Fond rouge clair
- 🔘 Bouton "OK" pour fermer

---

#### 3. **Alerte d'Avertissement** ⚠️

```typescript
alert.showWarning('Attention', 'Cette action est irréversible');
```

**Apparence** :
- ⚠️ Icône orange alert
- 🟠 Fond orange clair
- 🔘 Bouton "OK" pour fermer

---

#### 4. **Alerte d'Information** ℹ️

```typescript
alert.showInfo('Information', 'Votre session expire dans 5 minutes');
```

**Apparence** :
- ℹ️ Icône bleue information
- 🔵 Fond bleu clair
- 🔘 Bouton "OK" pour fermer

---

#### 5. **Alerte de Confirmation** ❓

```typescript
alert.showConfirm(
  'Confirmation',
  'Êtes-vous sûr de vouloir supprimer cet élément ?',
  () => {
    // Action si confirmé
    console.log('Confirmé');
  },
  () => {
    // Action si annulé (optionnel)
    console.log('Annulé');
  }
);
```

**Apparence** :
- ❓ Icône bleue help-circle
- 🔵 Fond bleu clair
- 🔘 Deux boutons : "Annuler" (gris) et "Confirmer" (bleu)

---

#### 6. **Alerte Personnalisée** 🎨

```typescript
alert.showAlert({
  type: 'success',
  title: 'Titre personnalisé',
  message: 'Message personnalisé',
  icon: 'star', // Icône Material Community Icons
  autoClose: 3000, // 3 secondes
  buttons: [
    {
      text: 'Annuler',
      style: 'cancel',
      onPress: () => console.log('Annulé'),
    },
    {
      text: 'Confirmer',
      style: 'default',
      onPress: () => console.log('Confirmé'),
    },
    {
      text: 'Supprimer',
      style: 'destructive',
      onPress: () => console.log('Supprimé'),
    },
  ],
});
```

---

## 🔄 Migration depuis Alert.alert

### Avant (Alert.alert natif)

```typescript
import { Alert } from 'react-native';

// Alerte simple
Alert.alert('Succès', 'Opération réussie');

// Alerte avec boutons
Alert.alert('Confirmation', 'Êtes-vous sûr ?', [
  { text: 'Annuler', style: 'cancel' },
  { text: 'OK', onPress: () => console.log('OK') },
]);
```

### Après (CustomAlert)

```typescript
import { useAlert } from '../../contexts/AlertContext';

const alert = useAlert();

// Alerte simple
alert.showSuccess('Succès', 'Opération réussie');

// Alerte avec boutons
alert.showConfirm(
  'Confirmation',
  'Êtes-vous sûr ?',
  () => console.log('OK'),
  () => console.log('Annulé')
);
```

---

## 📝 Exemples Pratiques

### Exemple 1 : Formulaire de Connexion

```typescript
const handleLogin = async () => {
  if (!email || !password) {
    alert.showError('Erreur', 'Veuillez remplir tous les champs');
    return;
  }

  try {
    await login(email, password);
    alert.showSuccess('Connexion réussie', 'Bienvenue !');
    router.push('/dashboard');
  } catch (error) {
    alert.showError('Connexion échouée', 'Email ou mot de passe incorrect');
  }
};
```

### Exemple 2 : Suppression avec Confirmation

```typescript
const handleDelete = (itemId: string) => {
  alert.showConfirm(
    'Supprimer',
    'Êtes-vous sûr de vouloir supprimer cet élément ?',
    async () => {
      try {
        await deleteItem(itemId);
        alert.showSuccess('Supprimé', 'Élément supprimé avec succès');
      } catch (error) {
        alert.showError('Erreur', 'Impossible de supprimer l\'élément');
      }
    }
  );
};
```

### Exemple 3 : Sauvegarde de Profil

```typescript
const handleSave = async () => {
  try {
    await saveProfile(profileData);
    alert.showSuccess('Profil mis à jour', 'Vos modifications ont été enregistrées', 2000);
  } catch (error) {
    alert.showError('Erreur', 'Impossible de sauvegarder le profil');
  }
};
```

### Exemple 4 : Avertissement avant Action

```typescript
const handleLogout = () => {
  alert.showConfirm(
    'Déconnexion',
    'Voulez-vous vraiment vous déconnecter ?',
    () => {
      logout();
      router.replace('/auth/login');
    }
  );
};
```

---

## 🎨 Personnalisation

### Types d'Alertes et Couleurs

| Type | Couleur | Icône | Usage |
|------|---------|-------|-------|
| `success` | 🟢 Vert | check-circle | Opération réussie |
| `error` | 🔴 Rouge | alert-circle | Erreur, échec |
| `warning` | 🟠 Orange | alert | Avertissement |
| `info` | 🔵 Bleu | information | Information |
| `confirm` | 🔵 Bleu | help-circle | Confirmation |

### Styles de Boutons

| Style | Apparence | Usage |
|-------|-----------|-------|
| `default` | Bouton coloré (selon type) | Action principale |
| `cancel` | Bouton gris | Annulation |
| `destructive` | Bouton rouge | Action destructive |

---

## 🎬 Animations

### Animation d'Entrée

- **Overlay** : Fade in (0 → 1) en 200ms
- **Alert Box** : Scale (0.8 → 1) avec spring animation
- **Opacity** : Fade in (0 → 1) en 200ms

### Animation de Sortie

- **Overlay** : Fade out (1 → 0) en 150ms
- **Alert Box** : Scale (1 → 0.8) en 150ms
- **Opacity** : Fade out (1 → 0) en 150ms

---

## 📱 Responsive

Le système d'alertes s'adapte automatiquement :

- **Largeur maximale** : 400px sur tablette, 100% - 48px sur mobile
- **Padding** : Adaptatif selon la taille d'écran
- **Typographie** : Tailles de police responsive
- **Icônes** : Tailles adaptatives
- **Boutons** : Layout en colonne si plus de 2 boutons

---

## 🔧 Configuration Avancée

### Icônes Personnalisées

Utilisez n'importe quelle icône de [Material Community Icons](https://materialdesignicons.com/) :

```typescript
alert.showAlert({
  type: 'success',
  title: 'Téléchargement terminé',
  message: 'Le fichier a été téléchargé',
  icon: 'download', // Icône personnalisée
});
```

### Auto-Close Personnalisé

```typescript
// Fermeture après 5 secondes
alert.showSuccess('Succès', 'Message', 5000);

// Pas de fermeture automatique
alert.showSuccess('Succès', 'Message', 0);
```

### Boutons Multiples

```typescript
alert.showAlert({
  type: 'warning',
  title: 'Action requise',
  message: 'Choisissez une option',
  buttons: [
    { text: 'Option 1', onPress: () => console.log('1') },
    { text: 'Option 2', onPress: () => console.log('2') },
    { text: 'Option 3', onPress: () => console.log('3') },
    { text: 'Annuler', style: 'cancel' },
  ],
});
```

---

## 🐛 Dépannage

### L'alerte ne s'affiche pas

**Cause** : `AlertProvider` n'est pas dans le tree

**Solution** : Vérifier que `AlertProvider` est bien dans `app/_layout.tsx`

```typescript
<AlertProvider>
  {/* Votre app */}
</AlertProvider>
```

### Erreur "useAlert must be used within an AlertProvider"

**Cause** : `useAlert()` appelé en dehors du provider

**Solution** : S'assurer que le composant est enfant de `AlertProvider`

### Les animations sont saccadées

**Cause** : `useNativeDriver` non supporté pour certaines propriétés

**Solution** : Le composant utilise déjà `useNativeDriver: true` pour les animations supportées

---

## 📊 Comparaison Alert.alert vs CustomAlert

| Fonctionnalité | Alert.alert | CustomAlert |
|----------------|-------------|-------------|
| Design moderne | ❌ | ✅ |
| Animations | ❌ | ✅ |
| Personnalisable | ⚠️ Limité | ✅ Complet |
| Typé TypeScript | ⚠️ Partiel | ✅ Complet |
| Auto-close | ❌ | ✅ |
| Icônes | ❌ | ✅ |
| Responsive | ⚠️ Basique | ✅ Avancé |
| Couleurs | ❌ | ✅ |
| Ombres | ❌ | ✅ |

---

## ✅ Checklist de Migration

- [ ] `AlertProvider` ajouté dans `_layout.tsx`
- [ ] Import `useAlert` au lieu de `Alert`
- [ ] Remplacer `Alert.alert()` par `alert.showX()`
- [ ] Adapter les callbacks des boutons
- [ ] Tester sur différents écrans
- [ ] Vérifier les animations
- [ ] Tester sur Android et iOS

---

## 🎉 Avantages

1. **UX améliorée** : Design moderne et professionnel
2. **Cohérence** : Style uniforme dans toute l'app
3. **Flexibilité** : Personnalisation complète
4. **Performance** : Animations natives optimisées
5. **Maintenabilité** : Code centralisé et réutilisable
6. **Accessibilité** : Support des lecteurs d'écran
7. **Responsive** : Adapté à tous les appareils

---

**Créé le** : 16 mai 2026  
**Version** : 1.0.0  
**Status** : ✅ Production Ready
