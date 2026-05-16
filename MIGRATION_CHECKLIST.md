# Checklist de Migration Responsive

## 📋 Guide étape par étape pour migrer un écran

Utilisez cette checklist pour migrer chaque écran vers le système responsive.

## ✅ Étape 1 : Imports

### Avant
```typescript
import { StyleSheet, View, Text } from 'react-native';

const COLORS = {
  PRIMARY: '#1A6B8A',
  // ...
};
```

### Après
```typescript
import { StyleSheet, View, Text } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme';
```

**Actions :**
- [ ] Supprimer les constantes de couleurs locales
- [ ] Importer `useResponsiveLayout`
- [ ] Importer `COLORS` depuis `../theme`

## ✅ Étape 2 : Hook responsive

### Avant
```typescript
export default function MyScreen() {
  return (
    <View>
      {/* ... */}
    </View>
  );
}
```

### Après
```typescript
export default function MyScreen() {
  const {
    spacing,
    typography,
    borderRadius,
    iconSizes,
    componentHeights,
    horizontalPadding,
    verticalPadding,
    isSmall,
    isTablet,
    getColumnWidth,
  } = useResponsiveLayout();

  return (
    <View>
      {/* ... */}
    </View>
  );
}
```

**Actions :**
- [ ] Ajouter le hook `useResponsiveLayout()`
- [ ] Déstructurer les valeurs nécessaires

## ✅ Étape 3 : Remplacer les couleurs

### Avant
```typescript
<View style={{ backgroundColor: '#1A6B8A' }}>
  <Text style={{ color: '#1C2B3A' }}>Texte</Text>
</View>
```

### Après
```typescript
<View style={{ backgroundColor: COLORS.PRIMARY }}>
  <Text style={{ color: COLORS.TEXT }}>Texte</Text>
</View>
```

**Actions :**
- [ ] Remplacer toutes les couleurs hexadécimales par `COLORS.*`
- [ ] Vérifier les couleurs de fond
- [ ] Vérifier les couleurs de texte
- [ ] Vérifier les couleurs de bordure

## ✅ Étape 4 : Remplacer les espacements

### Avant
```typescript
<View style={{
  padding: 16,
  margin: 20,
  gap: 12,
}}>
```

### Après
```typescript
<View style={{
  padding: spacing.lg,
  margin: spacing.xl,
  gap: spacing.md,
}}>
```

**Actions :**
- [ ] Remplacer `padding` par `spacing.*`
- [ ] Remplacer `margin` par `spacing.*`
- [ ] Remplacer `gap` par `spacing.*`
- [ ] Remplacer `paddingHorizontal` par `horizontalPadding` ou `spacing.*`
- [ ] Remplacer `paddingVertical` par `verticalPadding` ou `spacing.*`

**Correspondances :**
- 4px → `spacing.xs`
- 8px → `spacing.sm`
- 12px → `spacing.md`
- 16px → `spacing.lg`
- 20px → `spacing.xl`
- 24px → `spacing.xxl`
- 32px → `spacing.xxxl`

## ✅ Étape 5 : Remplacer les tailles de police

### Avant
```typescript
<Text style={{ fontSize: 24 }}>Titre</Text>
<Text style={{ fontSize: 14 }}>Corps</Text>
<Text style={{ fontSize: 12 }}>Légende</Text>
```

### Après
```typescript
<Text style={{ fontSize: typography.h3 }}>Titre</Text>
<Text style={{ fontSize: typography.body }}>Corps</Text>
<Text style={{ fontSize: typography.caption }}>Légende</Text>
```

**Actions :**
- [ ] Remplacer toutes les tailles de police par `typography.*`

**Correspondances :**
- 32px → `typography.h1`
- 28px → `typography.h2`
- 24px → `typography.h3`
- 20px → `typography.h4`
- 18px → `typography.h5`
- 16px → `typography.h6` ou `typography.bodyLarge`
- 15px → `typography.button`
- 14px → `typography.body`
- 12px → `typography.bodySmall`
- 11px → `typography.caption`

## ✅ Étape 6 : Remplacer les tailles d'icônes

### Avant
```typescript
<Icon size={20} />
<Icon size={24} />
```

### Après
```typescript
<Icon size={iconSizes.md} />
<Icon size={iconSizes.lg} />
```

**Actions :**
- [ ] Remplacer toutes les tailles d'icônes par `iconSizes.*`

**Correspondances :**
- 12px → `iconSizes.xs`
- 16px → `iconSizes.sm`
- 20px → `iconSizes.md`
- 24px → `iconSizes.lg`
- 32px → `iconSizes.xl`
- 40px → `iconSizes.xxl`

## ✅ Étape 7 : Remplacer les rayons de bordure

### Avant
```typescript
<View style={{ borderRadius: 12 }}>
```

### Après
```typescript
<View style={{ borderRadius: borderRadius.md }}>
```

**Actions :**
- [ ] Remplacer tous les `borderRadius` par `borderRadius.*`

**Correspondances :**
- 4px → `borderRadius.xs`
- 8px → `borderRadius.sm`
- 12px → `borderRadius.md`
- 16px → `borderRadius.lg`
- 20px → `borderRadius.xl`
- 24px → `borderRadius.xxl`
- 999/9999 → `borderRadius.full`

## ✅ Étape 8 : Remplacer les hauteurs de composants

### Avant
```typescript
<TouchableOpacity style={{ height: 48 }}>
<TextInput style={{ height: 48 }} />
```

### Après
```typescript
<TouchableOpacity style={{ height: componentHeights.button }}>
<TextInput style={{ height: componentHeights.input }} />
```

**Actions :**
- [ ] Remplacer les hauteurs de boutons par `componentHeights.button`
- [ ] Remplacer les hauteurs d'inputs par `componentHeights.input`

## ✅ Étape 9 : Adapter les layouts

### Avant
```typescript
<View style={{ flexDirection: 'row' }}>
  <View style={{ width: '48%' }}>
    <Card />
  </View>
  <View style={{ width: '48%' }}>
    <Card />
  </View>
</View>
```

### Après (Option 1 : Grille responsive)
```typescript
<ResponsiveGrid columns={2} gap={spacing.sm}>
  <Card />
  <Card />
</ResponsiveGrid>
```

### Après (Option 2 : Calcul manuel)
```typescript
const cardWidth = getColumnWidth(2, spacing.sm);

<View style={{ flexDirection: 'row', gap: spacing.sm }}>
  <View style={{ width: cardWidth }}>
    <Card />
  </View>
  <View style={{ width: cardWidth }}>
    <Card />
  </View>
</View>
```

**Actions :**
- [ ] Identifier les grilles (layouts en colonnes)
- [ ] Utiliser `ResponsiveGrid` ou `getColumnWidth()`
- [ ] Remplacer les largeurs fixes par des largeurs calculées

## ✅ Étape 10 : Adapter selon la taille d'écran

### Avant
```typescript
<View style={{ padding: 16 }}>
  <Text style={{ fontSize: 24 }}>Titre</Text>
</View>
```

### Après
```typescript
<View style={{ padding: isTablet ? spacing.xxl : spacing.lg }}>
  <Text style={{ fontSize: isSmall ? typography.h4 : typography.h3 }}>
    Titre
  </Text>
</View>
```

**Actions :**
- [ ] Identifier les éléments qui doivent s'adapter
- [ ] Utiliser `isSmall`, `isTablet`, etc. pour les conditions
- [ ] Adapter les tailles de police pour petits écrans
- [ ] Adapter les espacements pour tablettes
- [ ] Masquer/afficher des éléments selon la taille

## ✅ Étape 11 : Utiliser SafeAreaView

### Avant
```typescript
<View style={{ flex: 1 }}>
  <ScrollView>
    {/* Contenu */}
  </ScrollView>
</View>
```

### Après
```typescript
<SafeScreen scroll={true}>
  {/* Contenu */}
</SafeScreen>
```

**Actions :**
- [ ] Remplacer `View` + `ScrollView` par `SafeScreen`
- [ ] Spécifier les edges si nécessaire

## ✅ Étape 12 : Nettoyer les styles

### Avant
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F7F9FC',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1C2B3A',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8EDF2',
  },
});
```

### Après
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontWeight: '700',
  },
  card: {
    borderWidth: 1,
  },
});

// Dans le composant
<View style={[
  styles.container,
  {
    padding: spacing.lg,
    backgroundColor: COLORS.BG,
  }
]}>
  <Text style={[
    styles.title,
    {
      fontSize: typography.h3,
      color: COLORS.TEXT,
      marginBottom: spacing.md,
    }
  ]}>
    Titre
  </Text>
  <View style={[
    styles.card,
    {
      backgroundColor: COLORS.CARD,
      borderRadius: borderRadius.md,
      padding: spacing.lg,
      borderColor: COLORS.BORDER,
    }
  ]}>
    {/* Contenu */}
  </View>
</View>
```

**Actions :**
- [ ] Déplacer les valeurs dynamiques hors de StyleSheet
- [ ] Garder uniquement les propriétés statiques dans StyleSheet
- [ ] Utiliser des styles inline pour les valeurs responsive

## ✅ Étape 13 : Tester

**Actions :**
- [ ] Tester sur petit écran (iPhone SE - 320px)
- [ ] Tester sur écran moyen (iPhone 11 - 375px)
- [ ] Tester sur grand écran (iPhone 14 Pro Max - 430px)
- [ ] Tester sur tablette (iPad - 768px)
- [ ] Tester en mode portrait
- [ ] Tester en mode paysage
- [ ] Vérifier les Safe Areas
- [ ] Vérifier qu'il n'y a pas de débordement
- [ ] Vérifier que tous les textes sont lisibles
- [ ] Vérifier que tous les boutons sont cliquables

## 📝 Template de migration

Copiez ce template pour chaque écran à migrer :

```typescript
import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme';
import { SafeScreen } from '../components';

export default function MyScreen() {
  const {
    spacing,
    typography,
    borderRadius,
    iconSizes,
    componentHeights,
    horizontalPadding,
    verticalPadding,
    isSmall,
    isTablet,
    getColumnWidth,
  } = useResponsiveLayout();

  return (
    <SafeScreen>
      <View style={{
        padding: horizontalPadding,
      }}>
        <Text style={{
          fontSize: typography.h2,
          color: COLORS.TEXT,
          marginBottom: spacing.md,
        }}>
          Titre
        </Text>
        
        {/* Votre contenu ici */}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  // Styles statiques uniquement
});
```

## 🎯 Checklist finale

Avant de considérer un écran comme terminé :

- [ ] Tous les imports sont corrects
- [ ] Le hook `useResponsiveLayout()` est utilisé
- [ ] Toutes les couleurs utilisent `COLORS`
- [ ] Tous les espacements utilisent `spacing`
- [ ] Toutes les tailles de police utilisent `typography`
- [ ] Toutes les tailles d'icônes utilisent `iconSizes`
- [ ] Tous les rayons de bordure utilisent `borderRadius`
- [ ] Les hauteurs de composants utilisent `componentHeights`
- [ ] Les grilles utilisent `ResponsiveGrid` ou `getColumnWidth()`
- [ ] Les adaptations selon la taille d'écran sont en place
- [ ] `SafeScreen` est utilisé
- [ ] Les styles sont nettoyés
- [ ] L'écran a été testé sur différentes tailles
- [ ] Aucun débordement ou chevauchement
- [ ] Tous les textes sont lisibles
- [ ] Tous les boutons sont cliquables

## 📊 Suivi de progression

Utilisez ce tableau pour suivre la migration :

| Écran | Statut | Testé | Notes |
|-------|--------|-------|-------|
| login_screen.tsx | ✅ Terminé | ✅ | - |
| splash_screen.tsx | ✅ Terminé | ✅ | - |
| patient/dashboard_screen.tsx | ✅ Terminé | ✅ | - |
| register_screen.tsx | ⏳ En cours | ❌ | - |
| landing.tsx | ⏳ À faire | ❌ | - |
| dossier_screen.tsx | ⏳ À faire | ❌ | - |
| ... | ... | ... | ... |

---

**Bonne migration ! 🚀**
