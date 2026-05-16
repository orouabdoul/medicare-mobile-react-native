import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

type ResponsiveCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'outlined' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
};

/**
 * Composant de carte responsive avec différentes variantes
 */
export const ResponsiveCard: React.FC<ResponsiveCardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
  padding = 'md',
}) => {
  const { spacing, borderRadius } = useResponsiveLayout();
  
  const paddingValue = {
    none: 0,
    sm: spacing.sm,
    md: spacing.lg,
    lg: spacing.xl,
  }[padding];
  
  const cardStyle: ViewStyle = {
    backgroundColor: COLORS.CARD,
    borderRadius: borderRadius.md,
    padding: paddingValue,
  };
  
  if (variant === 'outlined') {
    cardStyle.borderWidth = 1;
    cardStyle.borderColor = COLORS.BORDER;
  }
  
  if (variant === 'elevated') {
    cardStyle.shadowColor = COLORS.BLACK;
    cardStyle.shadowOffset = { width: 0, height: 2 };
    cardStyle.shadowOpacity = 0.1;
    cardStyle.shadowRadius = 8;
    cardStyle.elevation = 3;
  }
  
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          cardStyle,
          style,
          pressed && styles.pressed,
        ]}
      >
        {children}
      </Pressable>
    );
  }
  
  return <View style={[cardStyle, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
});
