import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    Linking,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface QRScannerProps {
  onScanSuccess: (data: string) => void;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}

/**
 * Composant de scan QR avec caméra
 */
export const QRScanner: React.FC<QRScannerProps> = ({
  onScanSuccess,
  onClose,
  title = 'Scanner le QR code',
  subtitle = 'Pointez la caméra vers le QR code du patient',
}) => {
  const { spacing, typography, borderRadius, iconSizes } = useResponsiveLayout();
  const [permission, requestPermission] = useCameraPermissions();
  const [hasScanned, setHasScanned] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);

  useEffect(() => {
    initializeCamera();
  }, [permission]);

  const initializeCamera = async () => {
    try {
      if (!permission) {
        return;
      }
      
      if (!permission.granted && permission.canAskAgain && !isRequesting) {
        setIsRequesting(true);
        const result = await requestPermission();
        setIsRequesting(false);
        
        if (!result.granted) {
          console.log('Permission refusée par l\'utilisateur');
        }
      }
    } catch (error) {
      console.error('Erreur lors de l\'initialisation de la caméra:', error);
      setIsRequesting(false);
    }
  };

  const openSettings = async () => {
    if (Platform.OS === 'ios') {
      await Linking.openURL('app-settings:');
    } else {
      await Linking.openSettings();
    }
  };

  const handleBarCodeScanned = ({ type, data }: BarcodeScanningResult) => {
    if (hasScanned) return;

    console.log('QR Code scanné:', { type, data });
    setHasScanned(true);

    // Délai pour permettre à l'utilisateur de voir le feedback
    setTimeout(() => {
      onScanSuccess(data);
    }, 300);
  };

  const handleRetry = () => {
    setHasScanned(false);
    setIsCameraReady(false);
  };

  const handleRequestPermission = async () => {
    try {
      setIsRequesting(true);
      const result = await requestPermission();
      setIsRequesting(false);
      
      if (!result.granted && !result.canAskAgain) {
        // Permission refusée définitivement, ouvrir les paramètres
        Alert.alert(
          'Permission refusée',
          'Vous avez refusé l\'accès à la caméra. Veuillez l\'activer dans les paramètres.',
          [
            { text: 'Annuler', style: 'cancel' },
            { text: 'Ouvrir les paramètres', onPress: openSettings },
          ]
        );
      }
    } catch (error) {
      console.error('Erreur lors de la demande de permission:', error);
      setIsRequesting(false);
      Alert.alert(
        'Erreur',
        'Impossible de demander l\'autorisation. Veuillez réessayer.',
        [{ text: 'OK' }]
      );
    }
  };

  // Déterminer le statut de la permission
  const status = permission?.granted ? 'granted' : permission?.canAskAgain ? 'undetermined' : 'denied';

  // Fonction de rendu pour l'écran de chargement
  const renderLoading = () => (
    <View style={[styles.container, { backgroundColor: COLORS.BG }]}>
      <View style={[styles.header, { padding: spacing.lg }]}>
        <TouchableOpacity
          onPress={onClose}
          style={[
            styles.closeButton,
            {
              width: iconSizes.xl,
              height: iconSizes.xl,
              borderRadius: iconSizes.xl / 2,
              backgroundColor: COLORS.CARD,
            },
          ]}
        >
          <MaterialCommunityIcons name="close" size={iconSizes.md} color={COLORS.TEXT} />
        </TouchableOpacity>
      </View>

      <View style={styles.centerContent}>
        <ActivityIndicator size="large" color={COLORS.PRIMARY} />
        <Text
          style={[
            styles.loadingText,
            {
              fontSize: typography.body,
              color: COLORS.TEXT_MUTED,
              marginTop: spacing.md,
            },
          ]}
        >
          Initialisation de la caméra...
        </Text>
      </View>
    </View>
  );

  // Fonction de rendu pour l'écran de permission refusée
  const renderPermissionDenied = () => (
    <View style={[styles.container, { backgroundColor: COLORS.BG }]}>
      <View style={[styles.header, { padding: spacing.lg }]}>
        <TouchableOpacity
          onPress={onClose}
          style={[
            styles.closeButton,
            {
              width: iconSizes.xl,
              height: iconSizes.xl,
              borderRadius: iconSizes.xl / 2,
              backgroundColor: COLORS.CARD,
            },
          ]}
        >
          <MaterialCommunityIcons name="close" size={iconSizes.md} color={COLORS.TEXT} />
        </TouchableOpacity>
      </View>

      <View style={[styles.centerContent, { padding: spacing.xl }]}>
        <View
          style={[
            styles.iconCircle,
            {
              width: iconSizes.xxl * 2,
              height: iconSizes.xxl * 2,
              borderRadius: iconSizes.xxl,
              backgroundColor: COLORS.ERROR_SOFT,
              marginBottom: spacing.lg,
            },
          ]}
        >
          <MaterialCommunityIcons
            name="camera-off"
            size={iconSizes.xxl}
            color={COLORS.ERROR}
          />
        </View>

        <Text
          style={[
            styles.title,
            {
              fontSize: typography.h4,
              color: COLORS.TEXT,
              marginBottom: spacing.sm,
            },
          ]}
        >
          Autorisation requise
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              fontSize: typography.body,
              color: COLORS.TEXT_MUTED,
              marginBottom: spacing.xl,
            },
          ]}
        >
          L'accès à la caméra est nécessaire pour scanner les QR codes. Veuillez autoriser
          l'accès dans les paramètres.
        </Text>

        <TouchableOpacity
          style={[
            styles.primaryButton,
            {
              backgroundColor: COLORS.PRIMARY,
              borderRadius: borderRadius.md,
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.xl,
              marginBottom: spacing.sm,
            },
          ]}
          onPress={status === 'undetermined' ? handleRequestPermission : openSettings}
        >
          <MaterialCommunityIcons 
            name={status === 'undetermined' ? "camera" : "cog"} 
            size={iconSizes.md} 
            color={COLORS.WHITE} 
          />
          <Text
            style={[
              styles.buttonText,
              {
                fontSize: typography.button,
                color: COLORS.WHITE,
                marginLeft: spacing.sm,
              },
            ]}
          >
            {status === 'undetermined' ? 'Autoriser la caméra' : 'Ouvrir les paramètres'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.secondaryButton,
            {
              borderRadius: borderRadius.md,
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.xl,
            },
          ]}
          onPress={onClose}
        >
          <Text
            style={[
              styles.buttonText,
              {
                fontSize: typography.button,
                color: COLORS.TEXT,
              },
            ]}
          >
            Annuler
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Fonction de rendu pour le scanner
  const renderScanner = () => {
    try {
      return (
        <View style={styles.container}>
          <CameraView
            style={styles.camera}
            facing="back"
            onBarcodeScanned={hasScanned ? undefined : handleBarCodeScanned}
            barcodeScannerSettings={{
              barcodeTypes: ['qr', 'ean13', 'ean8', 'code128', 'code39'],
            }}
            onCameraReady={() => {
              console.log('Caméra prête');
              setIsCameraReady(true);
            }}
          >
            {/* Overlay sombre */}
            <View style={styles.overlay}>
              {/* Header */}
              <View style={[styles.header, { padding: spacing.lg }]}>
                <TouchableOpacity
                  onPress={onClose}
                  style={[
                    styles.closeButton,
                    {
                      width: iconSizes.xl,
                      height: iconSizes.xl,
                      borderRadius: iconSizes.xl / 2,
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    },
                  ]}
                >
                  <MaterialCommunityIcons name="close" size={iconSizes.md} color={COLORS.WHITE} />
                </TouchableOpacity>

                <View style={[styles.headerContent, { marginLeft: spacing.md }]}>
                  <Text
                    style={[
                      styles.headerTitle,
                      {
                        fontSize: typography.h5,
                        color: COLORS.WHITE,
                      },
                    ]}
                  >
                    {title}
                  </Text>
                  <Text
                    style={[
                      styles.headerSubtitle,
                      {
                        fontSize: typography.bodySmall,
                        color: 'rgba(255, 255, 255, 0.8)',
                      },
                    ]}
                  >
                    {subtitle}
                  </Text>
                </View>
              </View>

              {/* Zone de scan */}
              <View style={styles.scanArea}>
                <View
                  style={[
                    styles.scanFrame,
                    {
                      borderRadius: borderRadius.lg,
                    },
                  ]}
                >
                  {/* Coins du cadre */}
                  <View style={[styles.corner, styles.cornerTL]} />
                  <View style={[styles.corner, styles.cornerTR]} />
                  <View style={[styles.corner, styles.cornerBL]} />
                  <View style={[styles.corner, styles.cornerBR]} />

                  {/* Animation de scan */}
                  {!hasScanned && isCameraReady && (
                    <View style={styles.scanLine} />
                  )}

                  {/* Feedback de scan réussi */}
                  {hasScanned && (
                    <View style={styles.successOverlay}>
                      <View
                        style={[
                          styles.successIcon,
                          {
                            width: iconSizes.xxl * 1.5,
                            height: iconSizes.xxl * 1.5,
                            borderRadius: iconSizes.xxl * 0.75,
                            backgroundColor: COLORS.SUCCESS,
                          },
                        ]}
                      >
                        <MaterialCommunityIcons
                          name="check"
                          size={iconSizes.xl}
                          color={COLORS.WHITE}
                        />
                      </View>
                      <Text
                        style={[
                          styles.successText,
                          {
                            fontSize: typography.body,
                            color: COLORS.WHITE,
                            marginTop: spacing.md,
                          },
                        ]}
                      >
                        Scan réussi !
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Footer avec instructions */}
              <View style={[styles.footer, { padding: spacing.xl }]}>
                <View
                  style={[
                    styles.instructionCard,
                    {
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      borderRadius: borderRadius.md,
                      padding: spacing.lg,
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name="information"
                    size={iconSizes.md}
                    color={COLORS.WHITE}
                  />
                  <Text
                    style={[
                      styles.instructionText,
                      {
                        fontSize: typography.bodySmall,
                        color: COLORS.WHITE,
                        marginLeft: spacing.sm,
                      },
                    ]}
                  >
                    Alignez le QR code dans le cadre pour le scanner automatiquement
                  </Text>
                </View>

                {hasScanned && (
                  <TouchableOpacity
                    style={[
                      styles.retryButton,
                      {
                        backgroundColor: COLORS.WHITE,
                        borderRadius: borderRadius.md,
                        paddingVertical: spacing.md,
                        marginTop: spacing.md,
                      },
                    ]}
                    onPress={handleRetry}
                  >
                    <MaterialCommunityIcons
                      name="refresh"
                      size={iconSizes.md}
                      color={COLORS.PRIMARY}
                    />
                    <Text
                      style={[
                        styles.retryButtonText,
                        {
                          fontSize: typography.button,
                          color: COLORS.PRIMARY,
                          marginLeft: spacing.sm,
                        },
                      ]}
                    >
                      Scanner à nouveau
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </CameraView>
        </View>
      );
    } catch (error) {
      console.error('Erreur lors du rendu de la caméra:', error);
      return (
        <View style={[styles.container, { backgroundColor: COLORS.BG }]}>
          <View style={[styles.header, { padding: spacing.lg }]}>
            <TouchableOpacity
              onPress={onClose}
              style={[
                styles.closeButton,
                {
                  width: iconSizes.xl,
                  height: iconSizes.xl,
                  borderRadius: iconSizes.xl / 2,
                  backgroundColor: COLORS.CARD,
                },
              ]}
            >
              <MaterialCommunityIcons name="close" size={iconSizes.md} color={COLORS.TEXT} />
            </TouchableOpacity>
          </View>

          <View style={[styles.centerContent, { padding: spacing.xl }]}>
            <View
              style={[
                styles.iconCircle,
                {
                  width: iconSizes.xxl * 2,
                  height: iconSizes.xxl * 2,
                  borderRadius: iconSizes.xxl,
                  backgroundColor: COLORS.ERROR_SOFT,
                  marginBottom: spacing.lg,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="camera-off"
                size={iconSizes.xxl}
                color={COLORS.ERROR}
              />
            </View>

            <Text
              style={[
                styles.title,
                {
                  fontSize: typography.h4,
                  color: COLORS.TEXT,
                  marginBottom: spacing.sm,
                },
              ]}
            >
              Erreur de caméra
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  fontSize: typography.body,
                  color: COLORS.TEXT_MUTED,
                  marginBottom: spacing.xl,
                },
              ]}
            >
              Une erreur s'est produite lors de l'initialisation de la caméra. Veuillez réessayer.
            </Text>

            <TouchableOpacity
              style={[
                styles.primaryButton,
                {
                  backgroundColor: COLORS.PRIMARY,
                  borderRadius: borderRadius.md,
                  paddingVertical: spacing.md,
                  paddingHorizontal: spacing.xl,
                  marginBottom: spacing.sm,
                },
              ]}
              onPress={handleRetry}
            >
              <MaterialCommunityIcons name="refresh" size={iconSizes.md} color={COLORS.WHITE} />
              <Text
                style={[
                  styles.buttonText,
                  {
                    fontSize: typography.button,
                    color: COLORS.WHITE,
                    marginLeft: spacing.sm,
                  },
                ]}
              >
                Réessayer
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.secondaryButton,
                {
                  borderRadius: borderRadius.md,
                  paddingVertical: spacing.md,
                  paddingHorizontal: spacing.xl,
                },
              ]}
              onPress={onClose}
            >
              <Text
                style={[
                  styles.buttonText,
                  {
                    fontSize: typography.button,
                    color: COLORS.TEXT,
                  },
                ]}
              >
                Fermer
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }
  };

  // Rendu principal basé sur l'état des permissions
  if (!permission || isRequesting) {
    return renderLoading();
  }

  if (!permission.granted) {
    return renderPermissionDenied();
  }

  return renderScanner();
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  closeButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontWeight: '700',
  },
  headerSubtitle: {
    marginTop: 2,
  },
  scanArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  scanFrame: {
    width: Math.min(SCREEN_WIDTH - 80, 300),
    height: Math.min(SCREEN_WIDTH - 80, 300),
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: COLORS.WHITE,
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 8,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 8,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 8,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 8,
  },
  scanLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: COLORS.PRIMARY,
    opacity: 0.8,
  },
  successOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(46, 204, 138, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  successIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  successText: {
    fontWeight: '700',
  },
  footer: {
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  instructionText: {
    flex: 1,
    lineHeight: 18,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryButtonText: {
    fontWeight: '700',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  buttonText: {
    fontWeight: '700',
  },
  loadingText: {
    textAlign: 'center',
  },
});
