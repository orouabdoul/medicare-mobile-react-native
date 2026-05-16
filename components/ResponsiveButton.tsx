import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

type ResponsiveButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
};

/**
 * Composant de bouton responsive avec différentes variantes et tailles
 */
export const ResponsiveButton: React.FC<ResponsiveButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  style,
}) => {
  const { spacing, borderRadius, componentHeights, typography } = useResponsiveLayout();
  
  const height = {
    small: componentHeights.buttonSmall,
    medium: componentHeights.button,
    large: componentHeights.buttonLarge,
  }[size];
  
  const paddingHorizontal = {
    small: spacing.lg,
    medium: spacing.xl,
    large: spacing.xxl,
  }[size];
  
  const fontSize = {
    small: typography.bodySmall,
    medium: typography.button,
    large: typography.bodyLarge,
  }[size];
  
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      height,
      paddingHorizontal,
      borderRadius: borderRadius.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      ...(fullWidth && { width: '100%' }),
    };
    
    if (disabled || loading) {
      return {
        ...baseStyle,
        backgroundColor: COLORS.BORDER,
        opacity: 0.6,
      };
    }
    
    switch (variant) {
      case 'primary':
        return {
          ...baseStyle,
          backgroundColor: COLORS.PRIMARY,
        };
      case 'secondary':
        return {
          ...baseStyle,
          backgroundColor: COLORS.SECONDARY,
        };
      case 'outline':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: COLORS.PRIMARY,
        };
      case 'ghost':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
        };
      default:
        return baseStyle;
    }
  };
  
  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize,
      fontWeight: '600',
    };
    
    if (disabled || loading) {
      return {
        ...baseStyle,
        color: COLORS.TEXT_DISABLED,
      };
    }
    
    switch (variant) {
      case 'primary':
      case 'secondary':
        return {
          ...baseStyle,
          color: COLORS.WHITE,
        };
      case 'outline':
      case 'ghost':
        return {
          ...baseStyle,
          color: COLORS.PRIMARY,
        };
      default:
        return baseStyle;
    }
  };
  
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        getButtonStyle(),
        style,
        pressed && !disabled && !loading && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' || variant === 'secondary' ? COLORS.WHITE : COLORS.PRIMARY}
          size="small"
        />
      ) : (
        <>
          {icon}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
