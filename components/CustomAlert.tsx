import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export type AlertType = 'success' | 'error' | 'warning' | 'info' | 'confirm';

export interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

export interface CustomAlertProps {
  visible: boolean;
  type?: AlertType;
  title: string;
  message?: string;
  buttons?: AlertButton[];
  onClose?: () => void;
  icon?: string;
  autoClose?: number; // Auto-close after X milliseconds
}

/**
 * Composant d'alerte moderne et personnalisé
 * Remplace Alert.alert natif avec un design plus élégant
 */
export const CustomAlert: React.FC<CustomAlertProps> = ({
  visible,
  type = 'info',
  title,
  message,
  buttons = [{ text: 'OK', style: 'default' }],
  onClose,
  icon,
  autoClose,
}) => {
  const { spacing, typography, borderRadius, iconSizes } = useResponsiveLayout();
  
  // Animations
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const alertScale = useRef(new Animated.Value(0.8)).current;
  const alertOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Animation d'entrée
      Animated.parallel([
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(alertScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(alertOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto-close si spécifié
      if (autoClose) {
        const timer = setTimeout(() => {
          handleClose();
        }, autoClose);
        return () => clearTimeout(timer);
      }
    } else {
      // Animation de sortie
      Animated.parallel([
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(alertScale, {
          toValue: 0.8,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(alertOpacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, autoClose]);

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  const handleButtonPress = (button: AlertButton) => {
    if (button.onPress) {
      button.onPress();
    }
    handleClose();
  };

  // Configuration des couleurs et icônes selon le type
  const getAlertConfig = () => {
    switch (type) {
      case 'success':
        return {
          color: COLORS.SUCCESS,
          bgColor: COLORS.SUCCESS_SOFT,
          icon: icon || 'check-circle',
        };
      case 'error':
        return {
          color: COLORS.ERROR,
          bgColor: COLORS.ERROR_SOFT,
          icon: icon || 'alert-circle',
        };
      case 'warning':
        return {
          color: COLORS.WARNING,
          bgColor: COLORS.WARNING_SOFT,
          icon: icon || 'alert',
        };
      case 'confirm':
        return {
          color: COLORS.PRIMARY,
          bgColor: COLORS.PRIMARY_SOFT,
          icon: icon || 'help-circle',
        };
      default: // info
        return {
          color: COLORS.INFO,
          bgColor: COLORS.INFO_SOFT,
          icon: icon || 'information',
        };
    }
  };

  const config = getAlertConfig();

  if (!visible) return null;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <View style={styles.container}>
        {/* Overlay avec animation */}
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: overlayOpacity,
            },
          ]}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        </Animated.View>

        {/* Alert Box avec animation */}
        <Animated.View
          style={[
            styles.alertContainer,
            {
              opacity: alertOpacity,
              transform: [{ scale: alertScale }],
            },
          ]}
        >
          <View
            style={[
              styles.alertBox,
              {
                borderRadius: borderRadius.xl,
                padding: spacing.xl,
                maxWidth: Math.min(SCREEN_WIDTH - 48, 400),
              },
            ]}
          >
            {/* Icône */}
            <View
              style={[
                styles.iconContainer,
                {
                  backgroundColor: config.bgColor,
                  width: iconSizes.xxl * 1.5,
                  height: iconSizes.xxl * 1.5,
                  borderRadius: iconSizes.xxl * 0.75,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <MaterialCommunityIcons
                name={config.icon as any}
                size={iconSizes.xl}
                color={config.color}
              />
            </View>

            {/* Titre */}
            <Text
              style={[
                styles.title,
                {
                  fontSize: typography.h4,
                  color: COLORS.TEXT,
                  marginBottom: message ? spacing.sm : spacing.lg,
                },
              ]}
            >
              {title}
            </Text>

            {/* Message */}
            {message && (
              <Text
                style={[
                  styles.message,
                  {
                    fontSize: typography.body,
                    color: COLORS.TEXT_MUTED,
                    marginBottom: spacing.lg,
                  },
                ]}
              >
                {message}
              </Text>
            )}

            {/* Boutons */}
            <View
              style={[
                styles.buttonsContainer,
                buttons.length > 2 ? styles.buttonsColumn : styles.buttonsRow,
                { gap: spacing.sm },
              ]}
            >
              {buttons.map((button, index) => {
                const isDestructive = button.style === 'destructive';
                const isCancel = button.style === 'cancel';
                const isPrimary = button.style === 'default' && buttons.length === 1;

                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.button,
                      {
                        borderRadius: borderRadius.md,
                        paddingVertical: spacing.md,
                        paddingHorizontal: spacing.lg,
                        backgroundColor: isPrimary
                          ? config.color
                          : isDestructive
                          ? COLORS.ERROR
                          : isCancel
                          ? COLORS.BORDER
                          : COLORS.PRIMARY,
                        flex: buttons.length === 2 ? 1 : undefined,
                        minWidth: buttons.length > 2 ? '100%' : undefined,
                      },
                    ]}
                    onPress={() => handleButtonPress(button)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.buttonText,
                        {
                          fontSize: typography.button,
                          color: isCancel ? COLORS.TEXT : COLORS.WHITE,
                          fontWeight: isPrimary || isDestructive ? '700' : '600',
                        },
                      ]}
                    >
                      {button.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  alertContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  alertBox: {
    backgroundColor: COLORS.WHITE,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonsContainer: {
    width: '100%',
  },
  buttonsRow: {
    flexDirection: 'row',
  },
  buttonsColumn: {
    flexDirection: 'column',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    textAlign: 'center',
  },
});
