import { Dimensions, PixelRatio, Platform } from 'react-native';

// Dimensions de référence (iPhone 11 Pro)
const REFERENCE_WIDTH = 375;
const REFERENCE_HEIGHT = 812;

/**
 * Obtient les dimensions actuelles de l'écran
 */
export const getScreenDimensions = () => {
  const { width, height } = Dimensions.get('window');
  return { width, height };
};

/**
 * Calcule une valeur responsive basée sur la largeur de l'écran
 */
export const wp = (percentage: number): number => {
  const { width } = getScreenDimensions();
  return PixelRatio.roundToNearestPixel((width * percentage) / 100);
};

/**
 * Calcule une valeur responsive basée sur la hauteur de l'écran
 */
export const hp = (percentage: number): number => {
  const { height } = getScreenDimensions();
  return PixelRatio.roundToNearestPixel((height * percentage) / 100);
};

/**
 * Mise à l'échelle responsive pour les tailles de police
 */
export const rfs = (size: number): number => {
  const { width } = getScreenDimensions();
  const scale = width / REFERENCE_WIDTH;
  const newSize = size * scale;
  
  // Limites pour éviter des tailles trop petites ou trop grandes
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
};

/**
 * Mise à l'échelle responsive pour les espacements
 */
export const rs = (size: number): number => {
  const { width } = getScreenDimensions();
  const scale = width / REFERENCE_WIDTH;
  return PixelRatio.roundToNearestPixel(size * scale);
};

/**
 * Breakpoints pour différentes tailles d'écran
 */
export const BREAKPOINTS = {
  SMALL: 320,
  MEDIUM: 375,
  LARGE: 414,
  TABLET: 768,
  DESKTOP: 1024,
} as const;

/**
 * Détecte le type d'appareil
 */
export const getDeviceType = () => {
  const { width } = getScreenDimensions();
  
  if (width < BREAKPOINTS.MEDIUM) return 'small';
  if (width < BREAKPOINTS.LARGE) return 'medium';
  if (width < BREAKPOINTS.TABLET) return 'large';
  if (width < BREAKPOINTS.DESKTOP) return 'tablet';
  return 'desktop';
};

/**
 * Vérifie si l'appareil est une tablette
 */
export const isTablet = (): boolean => {
  const { width } = getScreenDimensions();
  return width >= BREAKPOINTS.TABLET;
};

/**
 * Vérifie si l'appareil est un petit écran
 */
export const isSmallDevice = (): boolean => {
  const { width, height } = getScreenDimensions();
  return width < BREAKPOINTS.MEDIUM || height < 600;
};

/**
 * Système d'espacement responsive
 */
export const spacing = {
  xs: rs(4),
  sm: rs(8),
  md: rs(12),
  lg: rs(16),
  xl: rs(20),
  xxl: rs(24),
  xxxl: rs(32),
} as const;

/**
 * Système de typographie responsive
 */
export const typography = {
  h1: rfs(32),
  h2: rfs(28),
  h3: rfs(24),
  h4: rfs(20),
  h5: rfs(18),
  h6: rfs(16),
  body: rfs(14),
  bodyLarge: rfs(16),
  bodySmall: rfs(12),
  caption: rfs(11),
  button: rfs(15),
} as const;

/**
 * Tailles d'icônes responsive
 */
export const iconSizes = {
  xs: rs(12),
  sm: rs(16),
  md: rs(20),
  lg: rs(24),
  xl: rs(32),
  xxl: rs(40),
} as const;

/**
 * Rayons de bordure responsive
 */
export const borderRadius = {
  xs: rs(4),
  sm: rs(8),
  md: rs(12),
  lg: rs(16),
  xl: rs(20),
  xxl: rs(24),
  full: 9999,
} as const;

/**
 * Hauteurs de composants responsive
 */
export const componentHeights = {
  button: rs(48),
  buttonSmall: rs(40),
  buttonLarge: rs(56),
  input: rs(48),
  inputSmall: rs(40),
  inputLarge: rs(56),
  card: rs(120),
  header: rs(56),
  tabBar: rs(60),
} as const;

/**
 * Largeurs de conteneur responsive
 */
export const containerWidths = {
  small: wp(90),
  medium: wp(85),
  large: wp(80),
  full: wp(100),
  maxContent: 1120,
} as const;

/**
 * Padding horizontal responsive basé sur la taille de l'écran
 */
export const getHorizontalPadding = (): number => {
  const deviceType = getDeviceType();
  
  switch (deviceType) {
    case 'small':
      return spacing.md;
    case 'medium':
    case 'large':
      return spacing.lg;
    case 'tablet':
      return spacing.xxl;
    case 'desktop':
      return spacing.xxxl;
    default:
      return spacing.lg;
  }
};

/**
 * Padding vertical responsive basé sur la taille de l'écran
 */
export const getVerticalPadding = (): number => {
  const deviceType = getDeviceType();
  
  switch (deviceType) {
    case 'small':
      return spacing.md;
    case 'medium':
    case 'large':
      return spacing.lg;
    case 'tablet':
    case 'desktop':
      return spacing.xl;
    default:
      return spacing.lg;
  }
};

/**
 * Calcule le nombre de colonnes pour une grille responsive
 */
export const getGridColumns = (minColumnWidth: number = 150): number => {
  const { width } = getScreenDimensions();
  const padding = getHorizontalPadding() * 2;
  const availableWidth = width - padding;
  const columns = Math.floor(availableWidth / minColumnWidth);
  return Math.max(1, Math.min(columns, 4)); // Entre 1 et 4 colonnes
};

/**
 * Calcule la largeur d'une colonne dans une grille
 */
export const getColumnWidth = (columns: number, gap: number = spacing.md): number => {
  const { width } = getScreenDimensions();
  const padding = getHorizontalPadding() * 2;
  const totalGap = gap * (columns - 1);
  return (width - padding - totalGap) / columns;
};

/**
 * Utilitaire pour créer des styles conditionnels basés sur la taille d'écran
 */
export const responsiveStyle = <T extends Record<string, any>>(
  baseStyle: T,
  tabletStyle?: Partial<T>,
  desktopStyle?: Partial<T>
): T => {
  const deviceType = getDeviceType();
  
  if (deviceType === 'desktop' && desktopStyle) {
    return { ...baseStyle, ...desktopStyle };
  }
  
  if ((deviceType === 'tablet' || deviceType === 'desktop') && tabletStyle) {
    return { ...baseStyle, ...tabletStyle };
  }
  
  return baseStyle;
};

/**
 * Vérifie si l'orientation est paysage
 */
export const isLandscape = (): boolean => {
  const { width, height } = getScreenDimensions();
  return width > height;
};

/**
 * Obtient les dimensions de contenu sécurisées
 */
export const getSafeContentWidth = (): number => {
  const { width } = getScreenDimensions();
  const padding = getHorizontalPadding() * 2;
  const contentWidth = width - padding;
  return Math.min(contentWidth, containerWidths.maxContent);
};
