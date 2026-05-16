# Guide de Test de Responsivité

## 🧪 Comment tester la responsivité de l'application

Ce guide explique comment tester efficacement la responsivité de l'application MediCare BJ sur différents appareils et tailles d'écran.

## 📱 Appareils de test recommandés

### Smartphones petits (320-375px)
- **iPhone SE (1ère et 2ème gen)** : 320x568
- **iPhone 6/7/8** : 375x667
- **Galaxy S5** : 360x640

### Smartphones moyens (375-414px)
- **iPhone 11/12/13** : 375x812
- **iPhone X/XS** : 375x812
- **Pixel 5** : 393x851
- **Galaxy S21** : 360x800

### Smartphones grands (414-430px)
- **iPhone 11 Pro Max** : 414x896
- **iPhone 14 Pro Max** : 430x932
- **Galaxy S21+** : 384x854
- **Pixel 6 Pro** : 412x915

### Tablettes (768px+)
- **iPad Mini** : 768x1024
- **iPad Air** : 820x1180
- **iPad Pro 11"** : 834x1194
- **iPad Pro 12.9"** : 1024x1366

## 🔧 Outils de test

### 1. Expo Go (Recommandé)
```bash
# Démarrer le serveur de développement
npx expo start

# Scanner le QR code avec :
# - Expo Go sur iOS
# - Expo Go sur Android
```

**Avantages :**
- Test sur appareil réel
- Hot reload
- Facile à utiliser

### 2. Simulateurs iOS (Mac uniquement)
```bash
# Lancer sur simulateur iOS
npx expo start --ios

# Changer de simulateur dans Xcode
# Xcode > Window > Devices and Simulators
```

**Simulateurs recommandés :**
- iPhone SE (3rd generation)
- iPhone 14
- iPhone 14 Pro Max
- iPad Mini (6th generation)

### 3. Émulateurs Android
```bash
# Lancer sur émulateur Android
npx expo start --android

# Créer des AVD dans Android Studio
# Tools > Device Manager > Create Device
```

**Émulateurs recommandés :**
- Pixel 5 (API 33)
- Pixel 6 Pro (API 33)
- Galaxy S21 (API 33)
- Nexus 7 (tablette)

### 4. React Native Debugger
```bash
# Installer
brew install --cask react-native-debugger

# Lancer
open "rndebugger://set-debugger-loc?host=localhost&port=8081"
```

## ✅ Checklist de test par écran

Pour chaque écran, vérifiez les points suivants :

### Layout général
- [ ] Pas de débordement horizontal (scrolling horizontal non désiré)
- [ ] Pas de débordement vertical excessif
- [ ] Tous les éléments sont visibles
- [ ] Les espacements sont cohérents
- [ ] Les marges sont appropriées

### Texte
- [ ] Tous les textes sont lisibles (taille minimale 11px)
- [ ] Pas de texte coupé ou tronqué
- [ ] Les titres sont bien hiérarchisés
- [ ] Les couleurs de texte ont un bon contraste
- [ ] Les textes longs sont bien gérés (ellipsis ou wrap)

### Boutons et éléments interactifs
- [ ] Taille minimale de 44x44 points (recommandation Apple/Google)
- [ ] Espacement suffisant entre les boutons
- [ ] Les boutons sont facilement cliquables
- [ ] Les états (pressed, disabled) sont visibles
- [ ] Les icônes sont bien alignées avec le texte

### Images et icônes
- [ ] Les images s'adaptent à la taille d'écran
- [ ] Les icônes ont une taille appropriée
- [ ] Pas de déformation d'image
- [ ] Les images se chargent correctement

### Grilles et listes
- [ ] Le nombre de colonnes s'adapte à la taille d'écran
- [ ] Les espacements entre les éléments sont cohérents
- [ ] Les cartes ont une largeur appropriée
- [ ] Les listes sont scrollables si nécessaire

### Safe Areas
- [ ] Le contenu ne passe pas sous l'encoche (iPhone X+)
- [ ] Le contenu ne passe pas sous la barre de statut
- [ ] Le contenu ne passe pas sous l'indicateur home
- [ ] Les boutons ne sont pas masqués par les barres système

### Orientation
- [ ] L'écran fonctionne en mode portrait
- [ ] L'écran fonctionne en mode paysage (si applicable)
- [ ] La transition entre orientations est fluide
- [ ] Le layout s'adapte correctement

## 🎯 Scénarios de test spécifiques

### Test 1 : Navigation complète
1. Ouvrir l'application
2. Naviguer vers chaque écran
3. Vérifier que chaque écran s'affiche correctement
4. Revenir en arrière
5. Vérifier que l'état est préservé

### Test 2 : Formulaires
1. Ouvrir un écran avec formulaire (login, register)
2. Taper dans chaque champ
3. Vérifier que le clavier ne masque pas les champs
4. Vérifier que le scroll fonctionne avec le clavier ouvert
5. Soumettre le formulaire
6. Vérifier les messages d'erreur

### Test 3 : Listes et grilles
1. Ouvrir un écran avec liste (dashboard, patients)
2. Scroller vers le bas
3. Vérifier que le scroll est fluide
4. Vérifier que les éléments se chargent correctement
5. Taper sur un élément
6. Vérifier la navigation

### Test 4 : Rotation d'écran
1. Ouvrir un écran
2. Tourner l'appareil en mode paysage
3. Vérifier que le layout s'adapte
4. Tourner en mode portrait
5. Vérifier que le layout revient à la normale

### Test 5 : Tailles d'écran extrêmes
1. Tester sur le plus petit appareil (iPhone SE)
2. Vérifier que tout est visible et utilisable
3. Tester sur le plus grand appareil (iPad Pro)
4. Vérifier que le layout utilise bien l'espace

## 📊 Matrice de test

Utilisez cette matrice pour suivre vos tests :

| Écran | iPhone SE | iPhone 11 | iPhone 14 PM | iPad | Notes |
|-------|-----------|-----------|--------------|------|-------|
| Splash | ✅ | ✅ | ✅ | ✅ | OK |
| Login | ✅ | ✅ | ✅ | ✅ | OK |
| Register | ⏳ | ⏳ | ⏳ | ⏳ | À tester |
| Dashboard Patient | ✅ | ✅ | ✅ | ✅ | OK |
| Dossier | ⏳ | ⏳ | ⏳ | ⏳ | À tester |
| ... | ... | ... | ... | ... | ... |

## 🐛 Problèmes courants et solutions

### Problème : Débordement horizontal
**Symptôme :** L'écran peut scroller horizontalement
**Solution :**
```typescript
// Vérifier que les largeurs ne dépassent pas 100%
<View style={{ width: '100%', maxWidth: contentWidth }}>
```

### Problème : Texte coupé
**Symptôme :** Le texte est tronqué ou coupé
**Solution :**
```typescript
// Utiliser numberOfLines ou ajuster la taille
<Text numberOfLines={2} ellipsizeMode="tail">
  {longText}
</Text>
```

### Problème : Boutons trop petits
**Symptôme :** Difficile de cliquer sur les boutons
**Solution :**
```typescript
// Utiliser componentHeights
<TouchableOpacity style={{ height: componentHeights.button }}>
```

### Problème : Espacement incohérent
**Symptôme :** Les espacements varient d'un écran à l'autre
**Solution :**
```typescript
// Utiliser le système spacing
<View style={{ gap: spacing.md, padding: spacing.lg }}>
```

### Problème : Images déformées
**Symptôme :** Les images sont étirées ou écrasées
**Solution :**
```typescript
<Image
  source={...}
  style={{ width: '100%', height: undefined, aspectRatio: 16/9 }}
  resizeMode="cover"
/>
```

### Problème : Clavier masque les champs
**Symptôme :** Le clavier cache les champs de saisie
**Solution :**
```typescript
<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
>
  <ScrollView keyboardShouldPersistTaps="handled">
    {/* Formulaire */}
  </ScrollView>
</KeyboardAvoidingView>
```

## 📸 Captures d'écran

Pour documenter les tests, prenez des captures d'écran :

```bash
# iOS Simulator
Cmd + S

# Android Emulator
Ctrl + S (Windows/Linux)
Cmd + S (Mac)

# Appareil réel
# Utiliser les boutons physiques de l'appareil
```

Organisez les captures par :
- Appareil (iPhone SE, iPad, etc.)
- Écran (Login, Dashboard, etc.)
- Orientation (Portrait, Paysage)

## 🔍 Outils d'inspection

### React DevTools
```bash
# Installer
npm install -g react-devtools

# Lancer
react-devtools
```

### Flipper (Recommandé)
```bash
# Télécharger depuis
https://fbflipper.com/

# Fonctionnalités :
# - Inspection des composants
# - Logs
# - Network
# - Layout Inspector
```

### Reactotron
```bash
# Installer
npm install --save-dev reactotron-react-native

# Configuration dans App.tsx
import Reactotron from 'reactotron-react-native';

Reactotron
  .configure()
  .useReactNative()
  .connect();
```

## 📝 Rapport de test

Après chaque session de test, documentez :

### Informations générales
- Date du test
- Version de l'application
- Appareils testés
- Testeur

### Résultats
- Écrans testés
- Problèmes trouvés
- Captures d'écran
- Priorité des corrections

### Template de rapport
```markdown
# Rapport de Test - [Date]

## Informations
- **Version** : 1.0.0
- **Testeur** : [Nom]
- **Appareils** : iPhone SE, iPad Mini

## Écrans testés
- [x] Login
- [x] Dashboard Patient
- [ ] Dossier

## Problèmes trouvés

### P1 - Critique
1. [Description du problème]
   - Écran : Login
   - Appareil : iPhone SE
   - Reproduction : [Étapes]
   - Capture : [Lien]

### P2 - Important
...

### P3 - Mineur
...

## Recommandations
- [Recommandation 1]
- [Recommandation 2]
```

## 🎓 Bonnes pratiques

### Avant de tester
1. ✅ Mettre à jour l'application sur tous les appareils
2. ✅ Vider le cache si nécessaire
3. ✅ Préparer une checklist
4. ✅ Avoir des appareils chargés

### Pendant le test
1. ✅ Tester méthodiquement écran par écran
2. ✅ Prendre des notes immédiatement
3. ✅ Faire des captures d'écran des problèmes
4. ✅ Tester les cas limites

### Après le test
1. ✅ Compiler les résultats
2. ✅ Prioriser les corrections
3. ✅ Créer des tickets pour les bugs
4. ✅ Partager le rapport avec l'équipe

## 🚀 Automatisation des tests

### Tests visuels avec Detox
```bash
# Installer Detox
npm install --save-dev detox

# Configuration dans package.json
{
  "detox": {
    "configurations": {
      "ios.sim.debug": {
        "device": {
          "type": "iPhone 14"
        }
      }
    }
  }
}

# Écrire des tests
describe('Login Screen', () => {
  it('should display login form', async () => {
    await expect(element(by.id('email-input'))).toBeVisible();
    await expect(element(by.id('password-input'))).toBeVisible();
    await expect(element(by.id('login-button'))).toBeVisible();
  });
});
```

### Tests de snapshot
```bash
# Installer
npm install --save-dev @testing-library/react-native

# Écrire des tests
import { render } from '@testing-library/react-native';

test('renders correctly', () => {
  const tree = render(<LoginScreen />).toJSON();
  expect(tree).toMatchSnapshot();
});
```

## 📚 Ressources

- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Detox](https://wix.github.io/Detox/)
- [Flipper](https://fbflipper.com/)
- [React DevTools](https://react-devtools-tutorial.vercel.app/)

---

**Bon testing ! 🧪**
