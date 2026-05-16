import React from 'react';
import { Text, TextStyle } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

type ResponsiveTextProps = {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'bodyLarge' | 'bodySmall' | 'caption' | 'button';
  color?: string;
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'left' | 'center' | 'right';
  style?: TextStyle;
  numberOfLines?: number;
};

/**
 * Composant de texte responsive avec typographie adaptative
 */
export const ResponsiveText: React.FC<ResponsiveTextProps> = ({
  children,
  variant = 'body',
  color = COLORS.TEXT,
  weight = 'normal',
  align = 'left',
  style,
  numberOfLines,
}) => {
  const { typography } = useResponsiveLayout();
  
  const fontWeight = {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  }[weight];
  
  const textStyle: TextStyle = {
    fontSize: typography[variant],
    color,
    fontWeight,
    textAlign: align,
  };
  
  return (
    <Text
      style={[textStyle, style]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
};
