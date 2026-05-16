/**
 * Palette de couleurs centralisée pour l'application MediCare BJ
 */
export const COLORS = {
  // Couleurs primaires
  PRIMARY: '#1A6B8A',
  PRIMARY_DARK: '#155974',
  PRIMARY_LIGHT: '#2A7B9A',
  PRIMARY_SOFT: '#EAF4F7',
  PRIMARY_PALE: '#F5F9FB',
  
  // Couleurs secondaires
  SECONDARY: '#2ECC8A',
  SECONDARY_DARK: '#26B077',
  SECONDARY_LIGHT: '#4DD99E',
  SECONDARY_SOFT: '#EAF8F1',
  
  // Couleurs d'accent
  ACCENT: '#F4A836',
  ACCENT_DARK: '#E09620',
  ACCENT_LIGHT: '#F6B84F',
  ACCENT_SOFT: '#FFF4E6',
  
  // Couleurs d'information
  INFO: '#3B82F6',
  INFO_DARK: '#2563EB',
  INFO_LIGHT: '#60A5FA',
  INFO_SOFT: '#EAF3FF',
  
  // Couleurs de succès
  SUCCESS: '#2ECC8A',
  SUCCESS_DARK: '#26B077',
  SUCCESS_LIGHT: '#4DD99E',
  SUCCESS_SOFT: '#E8F8EF',
  
  // Couleurs d'avertissement
  WARNING: '#F59E0B',
  WARNING_DARK: '#D97706',
  WARNING_LIGHT: '#FBBF24',
  WARNING_SOFT: '#FEF3C7',
  
  // Couleurs d'erreur
  ERROR: '#EF4444',
  ERROR_DARK: '#DC2626',
  ERROR_LIGHT: '#F87171',
  ERROR_SOFT: '#FEE2E2',
  
  // Couleurs de danger
  DANGER: '#C0392B',
  DANGER_DARK: '#A93226',
  DANGER_LIGHT: '#E74C3C',
  DANGER_SOFT: '#FDECEC',
  
  // Couleurs neutres
  WHITE: '#FFFFFF',
  BLACK: '#000000',
  
  // Couleurs de fond
  BG: '#F7F9FC',
  BG_LIGHT: '#FAFBFC',
  BG_DARK: '#F0F2F5',
  
  // Couleurs de carte
  CARD: '#FFFFFF',
  CARD_HOVER: '#FAFBFC',
  
  // Couleurs de texte
  TEXT: '#1C2B3A',
  TEXT_DARK: '#0F1419',
  TEXT_LIGHT: '#4A5568',
  TEXT_MUTED: '#8A9BB0',
  TEXT_DISABLED: '#CBD5E0',
  
  // Couleurs de bordure
  BORDER: '#E8EDF2',
  BORDER_LIGHT: '#F0F4F8',
  BORDER_DARK: '#D1D9E0',
  
  // Couleurs d'overlay
  OVERLAY: 'rgba(0, 0, 0, 0.5)',
  OVERLAY_LIGHT: 'rgba(0, 0, 0, 0.3)',
  OVERLAY_DARK: 'rgba(0, 0, 0, 0.7)',
  
  // Couleurs de statut
  STATUS_CONFIRMED: '#2ECC8A',
  STATUS_CONFIRMED_BG: '#E8F8EF',
  STATUS_PLANNED: '#3B82F6',
  STATUS_PLANNED_BG: '#EAF3FF',
  STATUS_COMPLETED: '#6B7280',
  STATUS_COMPLETED_BG: '#F0F2F5',
  STATUS_CANCELLED: '#C0392B',
  STATUS_CANCELLED_BG: '#FDECEC',
  STATUS_PENDING: '#F59E0B',
  STATUS_PENDING_BG: '#FEF3C7',
  
  // Couleurs de gradient
  GRADIENT_START: '#1A6B8A',
  GRADIENT_END: '#2A7B9A',
} as const;

/**
 * Obtient les couleurs de statut
 */
export const getStatusColors = (status: string) => {
  const statusMap: Record<string, { bg: string; text: string; label: string }> = {
    confirme: {
      bg: COLORS.STATUS_CONFIRMED_BG,
      text: COLORS.STATUS_CONFIRMED,
      label: 'Confirmé',
    },
    planifie: {
      bg: COLORS.STATUS_PLANNED_BG,
      text: COLORS.STATUS_PLANNED,
      label: 'Planifié',
    },
    termine: {
      bg: COLORS.STATUS_COMPLETED_BG,
      text: COLORS.STATUS_COMPLETED,
      label: 'Terminé',
    },
    annule: {
      bg: COLORS.STATUS_CANCELLED_BG,
      text: COLORS.STATUS_CANCELLED,
      label: 'Annulé',
    },
    en_attente: {
      bg: COLORS.STATUS_PENDING_BG,
      text: COLORS.STATUS_PENDING,
      label: 'En attente',
    },
    active: {
      bg: COLORS.SUCCESS_SOFT,
      text: COLORS.SUCCESS,
      label: 'Active',
    },
    terminee: {
      bg: COLORS.STATUS_COMPLETED_BG,
      text: COLORS.STATUS_COMPLETED,
      label: 'Terminée',
    },
    prete: {
      bg: COLORS.SUCCESS_SOFT,
      text: COLORS.SUCCESS,
      label: 'Prête',
    },
  };

  return statusMap[status.toLowerCase()] || {
    bg: COLORS.PRIMARY_SOFT,
    text: COLORS.PRIMARY,
    label: status,
  };
};

/**
 * Obtient les couleurs de tonalité
 */
export const getToneColors = (tone: 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error') => {
  const toneMap = {
    primary: {
      bg: COLORS.PRIMARY_SOFT,
      color: COLORS.PRIMARY,
    },
    secondary: {
      bg: COLORS.SECONDARY_SOFT,
      color: COLORS.SECONDARY,
    },
    accent: {
      bg: COLORS.ACCENT_SOFT,
      color: COLORS.ACCENT,
    },
    info: {
      bg: COLORS.INFO_SOFT,
      color: COLORS.INFO,
    },
    success: {
      bg: COLORS.SUCCESS_SOFT,
      color: COLORS.SUCCESS,
    },
    warning: {
      bg: COLORS.WARNING_SOFT,
      color: COLORS.WARNING,
    },
    error: {
      bg: COLORS.ERROR_SOFT,
      color: COLORS.ERROR,
    },
  };

  return toneMap[tone];
};
