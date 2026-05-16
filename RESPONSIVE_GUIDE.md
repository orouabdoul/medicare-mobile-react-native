# Guide de Responsivité - MediCare BJ

## 📱 Vue d'ensemble

Ce guide explique comment utiliser le système de responsivité mis en place dans l'application MediCare BJ pour garantir une expérience utilisateur optimale sur tous les smartphones (Android et iPhone), quelle que soit leur taille d'écran.

## 🎯 Objectifs

- ✅ Adaptation automatique à toutes les tailles d'écran (petits, moyens, grands smartphones et tablettes)
- ✅ Utilisation de dimensions dynamiques au lieu de valeurs fixes
- ✅ Optimisation des marges, espacements, tailles de police et boutons
- ✅ Compatibilité mode portrait et paysage
- ✅ Respect des Safe Areas (encoche, barre de statut, bas d'écran)
- ✅ Expérience utilisateur fluide et cohérente

## 📦 Structure du système

### 1. Utilitaires responsive (`utils/responsive.ts`)

Fonctions et constantes pour gérer la responsivité :

```typescript
import { wp, hp, rfs, rs, spacing, typography, iconSizes, borderRadius } from '../utils/responsive';

// Pourcentage de la largeur d'écran
const width = wp(50); // 50% de la largeur

// Pourcentage de la hauteur d'écran
const height = hp(30); // 30% de la hauteur

// Taille de police responsive
const fontSize = rfs(16); // S'adapte à la taille d'écran

// Espacement responsive
const margin = rs(12); // S'adapte à la taille d'écran

// Système d'espacement prédéfini
const padding = spacing.md; // 12px adapté à l'écran

// Système de typographie
const titleSize = typography.h2; // Taille h2 adaptée

// Tailles d'icônes
const iconSize = iconSizes.md; // Icône moyenne adaptée

// Rayons de bordure
const radius = borderRadius.md; // Rayon moyen adapté
```

### 2. Hook responsive (`hooks/use-responsive-layout.ts`)

Hook React pour accéder aux valeurs responsive :

```typescript
import { useResponsiveLayout } from '../hooks/use-responsive-layout';

function MyComponent() {
  const {
    // Dimensions
    screenWidth,
    screenHeight,
    contentWidth,
    
    // Types d'appareils
    isSmall,      // < 375px
    isMedium,     // 375-414px
    isLarge,      // 414-768px
    isTablet,     // 768-1024px
    isDesktop,    // > 1024px
    isMobile,     // !isTablet && !isDesktop
    landscape,    // Mode paysage
    
    // Espacements
    horizontalPadding,
    verticalPadding,
    spacing,
    
    // Typographie
    typography,
    
    // Icônes
    iconSizes,
    
    // Bordures
    borderRadius,
    
    // Hauteurs de composants
    componentHeights,
    
    // Grille
    columns,
    getColumnWidth,
  } = useResponsiveLayout();
  
  return (
    <View style={{ padding: horizontalPadding }}>
      <Text style={{ fontSize: typography.h2 }}>Titre</Text>
    </View>
  );
}
```

### 3. Thème de couleurs (`theme/colors.ts`)

Palette de couleurs centralisée :

```typescript
import { COLORS, getStatusColors, getToneColors } from '../theme/colors';

// Utilisation des couleurs
<View style={{ backgroundColor: COLORS.PRIMARY }}>
  <Text style={{ color: COLORS.TEXT }}>Texte</Text>
</View>

// Couleurs de statut
const statusColors = getStatusColors('planifie');
// { bg: '#EAF3FF', text: '#3B82F6', label: 'Planifié' }

// Couleurs de tonalité
const toneColors = getToneColors('primary');
// { bg: '#EAF4F7', color: '#1A6B8A' }
```

### 4. Composants responsive

#### SafeScreen
Wrapper avec SafeAreaView et padding responsive :

```typescript
import { SafeScreen } from '../components/SafeScreen';

<SafeScreen 
  scroll={true}
  centered={false}
  backgroundColor={COLORS.BG}
  edges={['top', 'bottom']}
>
  {/* Contenu */}
</SafeScreen>
```

#### ResponsiveButton
Bouton avec tailles et variantes adaptatives :

```typescript
import { ResponsiveButton } from '../components/ResponsiveButton';

<ResponsiveButton
  title="Se connecter"
  onPress={handleLogin}
  variant="primary" // primary | secondary | outline | ghost
  size="medium"     // small | medium | large
  fullWidth={true}
  loading={false}
  disabled={false}
  icon={<Icon />}
/>
```

#### ResponsiveCard
Carte avec padding et variantes adaptatives :

```typescript
import { ResponsiveCard } from '../components/ResponsiveCard';

<ResponsiveCard
  variant="elevated"  // default | outlined | elevated
  padding="md"        // none | sm | md | lg
  onPress={handlePress}
>
  {/* Contenu */}
</ResponsiveCard>
```

#### ResponsiveGrid
Grille qui s'adapte automatiquement :

```typescript
import { ResponsiveGrid } from '../components/ResponsiveGrid';

<ResponsiveGrid
  columns={2}           // Nombre de colonnes (optionnel, auto si omis)
  gap={spacing.md}      // Espacement entre éléments
  minColumnWidth={150}  // Largeur minimale d'une colonne
>
  <Card />
  <Card />
  <Card />
  <Card />
</ResponsiveGrid>
```

#### ResponsiveInput
Input avec label et gestion d'erreur :

```typescript
import { ResponsiveInput } from '../components/ResponsiveInput';

<ResponsiveInput
  label="Email"
  placeholder="vous@email.com"
  value={email}
  onChangeText={setEmail}
  error={emailError}
  size="medium"  // small | medium | large
  icon={<Icon />}
/>
```

#### ResponsiveText
Texte avec typographie adaptative :

```typescript
import { ResponsiveText } from '../components/ResponsiveText';

<ResponsiveText
  variant="h2"      // h1-h6 | body | bodyLarge | bodySmall | caption | button
  color={COLORS.TEXT}
  weight="bold"     // normal | medium | semibold | bold
  align="center"    // left | center | right
>
  Mon texte
</ResponsiveText>
```

## 🎨 Breakpoints

```typescript
BREAKPOINTS = {
  SMALL: 320,    // Petits smartphones
  MEDIUM: 375,   // iPhone standard
  LARGE: 414,    // Grands smartphones
  TABLET: 768,   // Tablettes
  DESKTOP: 1024, // Desktop
}
```

## 📏 Système d'espacement

```typescript
spacing = {
  xs: 4px,    // Très petit
  sm: 8px,    // Petit
  md: 12px,   // Moyen
  lg: 16px,   // Grand
  xl: 20px,   // Très grand
  xxl: 24px,  // Extra grand
  xxxl: 32px, // Maximum
}
```

## 🔤 Système de typographie

```typescript
typography = {
  h1: 32px,        // Titre principal
  h2: 28px,        // Sous-titre principal
  h3: 24px,        // Titre de section
  h4: 20px,        // Sous-titre de section
  h5: 18px,        // Titre de carte
  h6: 16px,        // Petit titre
  body: 14px,      // Texte normal
  bodyLarge: 16px, // Texte large
  bodySmall: 12px, // Petit texte
  caption: 11px,   // Légende
  button: 15px,    // Texte de bouton
}
```

## 🎯 Bonnes pratiques

### ✅ À FAIRE

```typescript
// Utiliser le hook responsive
const { spacing, typography, isSmall } = useResponsiveLayout();

// Utiliser les valeurs du système
<View style={{ padding: spacing.md }}>
  <Text style={{ fontSize: typography.body }}>Texte</Text>
</View>

// Adapter selon la taille d'écran
<Text style={{ fontSize: isSmall ? typography.body : typography.bodyLarge }}>
  Texte adaptatif
</Text>

// Utiliser les composants responsive
<ResponsiveButton title="Action" onPress={handlePress} />

// Utiliser les couleurs du thème
<View style={{ backgroundColor: COLORS.PRIMARY }} />
```

### ❌ À ÉVITER

```typescript
// ❌ Valeurs fixes en dur
<View style={{ padding: 16 }}>
  <Text style={{ fontSize: 14 }}>Texte</Text>
</View>

// ❌ Couleurs en dur
<View style={{ backgroundColor: '#1A6B8A' }} />

// ❌ Largeurs fixes
<View style={{ width: 200 }} />

// ❌ Hauteurs fixes pour les composants
<TouchableOpacity style={{ height: 48 }} />
```

## 📱 Exemples d'implémentation

### Écran de connexion responsive

```typescript
import { useResponsiveLayout } from '../../hooks/use-responsive-layout';
import { COLORS } from '../../theme/colors';
import { ResponsiveButton, ResponsiveInput } from '../../components';

export default function LoginScreen() {
  const {
    spacing,
    typography,
    borderRadius,
    isTablet,
    horizontalPadding,
  } = useResponsiveLayout();

  return (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: horizontalPadding,
        paddingVertical: spacing.xl,
      }}
    >
      <View style={{
        flexDirection: isTablet ? 'row' : 'column',
        gap: spacing.lg,
      }}>
        {/* Formulaire */}
        <View style={{ flex: 1 }}>
          <Text style={{
            fontSize: typography.h2,
            color: COLORS.TEXT,
            marginBottom: spacing.md,
          }}>
            Connexion
          </Text>
          
          <ResponsiveInput
            label="Email"
            value={email}
            onChangeText={setEmail}
          />
          
          <ResponsiveInput
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <ResponsiveButton
            title="Se connecter"
            onPress={handleLogin}
            fullWidth
          />
        </View>
        
        {/* Illustration (tablette uniquement) */}
        {isTablet && (
          <View style={{ flex: 1 }}>
            {/* Illustration */}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
```

### Dashboard avec grille responsive

```typescript
import { ResponsiveGrid, ResponsiveCard } from '../../components';

export default function DashboardScreen() {
  const { spacing, typography } = useResponsiveLayout();

  return (
    <SafeScreen>
      <ResponsiveGrid gap={spacing.sm}>
        {kpis.map((kpi) => (
          <ResponsiveCard key={kpi.id} padding="md">
            <Text style={{ fontSize: typography.caption }}>
              {kpi.label}
            </Text>
            <Text style={{ fontSize: typography.h3 }}>
              {kpi.value}
            </Text>
          </ResponsiveCard>
        ))}
      </ResponsiveGrid>
    </SafeScreen>
  );
}
```

## 🔧 Migration d'un écran existant

### Avant (non responsive)

```typescript
export default function MyScreen() {
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 24, color: '#1A6B8A' }}>
        Titre
      </Text>
      <View style={{ width: '48%', height: 120 }}>
        <Text style={{ fontSize: 14 }}>Contenu</Text>
      </View>
    </View>
  );
}
```

### Après (responsive)

```typescript
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

export default function MyScreen() {
  const { spacing, typography, getColumnWidth } = useResponsiveLayout();

  return (
    <View style={{ padding: spacing.lg }}>
      <Text style={{ 
        fontSize: typography.h3, 
        color: COLORS.PRIMARY 
      }}>
        Titre
      </Text>
      <View style={{ 
        width: getColumnWidth(2),
        minHeight: spacing.xxxl * 4,
      }}>
        <Text style={{ fontSize: typography.body }}>
          Contenu
        </Text>
      </View>
    </View>
  );
}
```

## 🧪 Tests sur différents appareils

### Tailles d'écran à tester

- **Petits smartphones** : iPhone SE (320x568), Galaxy S5 (360x640)
- **Smartphones moyens** : iPhone 11 (375x812), Pixel 5 (393x851)
- **Grands smartphones** : iPhone 14 Pro Max (430x932), Galaxy S21+ (384x854)
- **Tablettes** : iPad Mini (768x1024), iPad Pro (1024x1366)

### Points de vérification

- ✅ Tous les textes sont lisibles
- ✅ Tous les boutons sont cliquables (taille minimale 44x44)
- ✅ Pas de débordement horizontal
- ✅ Pas de chevauchement d'éléments
- ✅ Les espacements sont cohérents
- ✅ Les images s'adaptent correctement
- ✅ Le mode paysage fonctionne
- ✅ Les Safe Areas sont respectées

## 📚 Ressources

- [React Native Dimensions](https://reactnative.dev/docs/dimensions)
- [React Native PixelRatio](https://reactnative.dev/docs/pixelratio)
- [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)
- [Responsive Design Best Practices](https://reactnative.dev/docs/height-and-width)

## 🆘 Support

Pour toute question ou problème lié à la responsivité :

1. Vérifiez que vous utilisez le hook `useResponsiveLayout()`
2. Utilisez les composants responsive fournis
3. Consultez les exemples dans ce guide
4. Testez sur plusieurs tailles d'écran

---

**Dernière mise à jour** : Mai 2026
**Version** : 1.0.0
