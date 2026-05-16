import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

type ResponsiveInputProps = TextInputProps & {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  size?: 'small' | 'medium' | 'large';
};

/**
 * Composant d'input responsive avec label et gestion d'erreur
 */
export const ResponsiveInput: React.FC<ResponsiveInputProps> = ({
  label,
  error,
  icon,
  containerStyle,
  size = 'medium',
  style,
  ...props
}) => {
  const { spacing, borderRadius, componentHeights, typography } = useResponsiveLayout();
  
  const height = {
    small: componentHeights.inputSmall,
    medium: componentHeights.input,
    large: componentHeights.inputLarge,
  }[size];
  
  const fontSize = {
    small: typography.bodySmall,
    medium: typography.body,
    large: typography.bodyLarge,
  }[size];
  
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              fontSize: typography.bodySmall,
              marginBottom: spacing.xs,
              color: COLORS.TEXT,
            },
          ]}
        >
          {label}
        </Text>
      )}
      
      <View
        style={[
          styles.inputContainer,
          {
            height,
            borderRadius: borderRadius.md,
            paddingHorizontal: spacing.lg,
            borderColor: error ? COLORS.ERROR : COLORS.BORDER,
          },
        ]}
      >
        {icon && <View style={{ marginRight: spacing.sm }}>{icon}</View>}
        
        <TextInput
          style={[
            styles.input,
            {
              fontSize,
              color: COLORS.TEXT,
            },
            style,
          ]}
          placeholderTextColor={COLORS.TEXT_MUTED}
          {...props}
        />
      </View>
      
      {error && (
        <Text
          style={[
            styles.error,
            {
              fontSize: typography.caption,
              marginTop: spacing.xs,
              color: COLORS.ERROR,
            },
          ]}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    height: '100%',
  },
  error: {
    fontWeight: '500',
  },
});
