import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert } from 'react-native';
import { QRScanner } from '../../../components/QRScanner';

/**
 * Écran modal pour le scanner QR
 */
export default function QRScannerModal() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const handleScanSuccess = (data: string) => {
    try {
      // Parser les données du QR code
      // Format attendu: "MCB-{patientId}-2025" ou juste l'ID patient
      let patientId = data;

      // Si le format est MCB-xxx-2025, extraire l'ID
      const match = data.match(/MCB-([a-zA-Z0-9]+)-\d{4}/i);
      if (match) {
        patientId = match[1].toLowerCase();
      }

      // Fermer le scanner
      router.back();

      // Naviguer vers le dossier patient après un court délai
      setTimeout(() => {
        router.push(`/medecin/(tabs)/patient_file_screen?patientId=${patientId}`);
      }, 300);
    } catch (error) {
      console.error('Error processing QR code:', error);
      Alert.alert(
        'Erreur',
        'Impossible de lire le QR code. Veuillez réessayer.',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    }
  };

  const handleClose = () => {
    router.back();
  };

  return (
    <QRScanner
      onScanSuccess={handleScanSuccess}
      onClose={handleClose}
      title="Scanner le QR code patient"
      subtitle="Pointez la caméra vers le QR code du patient"
    />
  );
}
