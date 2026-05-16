/**
 * 🎨 ÉCRAN DE DÉMONSTRATION DES ALERTES
 * 
 * Ce fichier est un exemple de démonstration pour tester toutes les alertes.
 * Vous pouvez l'ajouter temporairement à votre navigation pour tester.
 * 
 * Pour l'utiliser :
 * 1. Copier ce fichier dans app/demo/
 * 2. Ajouter la route dans votre navigation
 * 3. Tester toutes les alertes
 * 4. Supprimer après validation
 */

import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useAlert } from '../contexts/AlertContext';
import { useResponsiveLayout } from '../hooks/use-responsive-layout';
import { COLORS } from '../theme/colors';

export default function AlertDemoScreen() {
  const alert = useAlert();
  const { spacing, typography, borderRadius } = useResponsiveLayout();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        { padding: spacing.lg, gap: spacing.md },
      ]}
    >
      <Text
        style={[
          styles.title,
          {
            fontSize: typography.h3,
            color: COLORS.TEXT,
            marginBottom: spacing.md,
          },
        ]}
      >
        🎨 Démonstration des Alertes
      </Text>

      <Text
        style={[
          styles.subtitle,
          {
            fontSize: typography.body,
            color: COLORS.TEXT_MUTED,
            marginBottom: spacing.lg,
          },
        ]}
      >
        Testez tous les types d'alertes disponibles
      </Text>

      {/* Success Alerts */}
      <Section title="✅ Alertes de Succès" spacing={spacing} typography={typography}>
        <DemoButton
          label="Succès Simple"
          onPress={() => alert.showSuccess('Succès', 'Opération réussie')}
          color={COLORS.SUCCESS}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Succès avec Auto-close 5s"
          onPress={() =>
            alert.showSuccess('Succès', 'Cette alerte se ferme dans 5 secondes', 5000)
          }
          color={COLORS.SUCCESS}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Succès sans Auto-close"
          onPress={() =>
            alert.showSuccess('Succès', 'Cette alerte reste ouverte', 0)
          }
          color={COLORS.SUCCESS}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      {/* Error Alerts */}
      <Section title="❌ Alertes d'Erreur" spacing={spacing} typography={typography}>
        <DemoButton
          label="Erreur Simple"
          onPress={() => alert.showError('Erreur', 'Une erreur est survenue')}
          color={COLORS.ERROR}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Erreur de Validation"
          onPress={() =>
            alert.showError(
              'Champs obligatoires',
              'Veuillez remplir tous les champs requis'
            )
          }
          color={COLORS.ERROR}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Erreur Réseau"
          onPress={() =>
            alert.showError(
              'Erreur de connexion',
              'Impossible de se connecter au serveur. Vérifiez votre connexion internet.'
            )
          }
          color={COLORS.ERROR}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      {/* Warning Alerts */}
      <Section title="⚠️ Alertes d'Avertissement" spacing={spacing} typography={typography}>
        <DemoButton
          label="Avertissement Simple"
          onPress={() =>
            alert.showWarning('Attention', 'Cette action est irréversible')
          }
          color={COLORS.WARNING}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Session Expire"
          onPress={() =>
            alert.showWarning(
              'Session',
              'Votre session expire dans 5 minutes'
            )
          }
          color={COLORS.WARNING}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      {/* Info Alerts */}
      <Section title="ℹ️ Alertes d'Information" spacing={spacing} typography={typography}>
        <DemoButton
          label="Information Simple"
          onPress={() =>
            alert.showInfo('Information', 'Nouvelle fonctionnalité disponible')
          }
          color={COLORS.INFO}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Mise à Jour"
          onPress={() =>
            alert.showInfo(
              'Mise à jour',
              'Une nouvelle version de l\'application est disponible'
            )
          }
          color={COLORS.INFO}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      {/* Confirm Alerts */}
      <Section title="❓ Alertes de Confirmation" spacing={spacing} typography={typography}>
        <DemoButton
          label="Confirmation Simple"
          onPress={() =>
            alert.showConfirm(
              'Confirmation',
              'Êtes-vous sûr de vouloir continuer ?',
              () => alert.showSuccess('Confirmé', 'Action effectuée'),
              () => alert.showInfo('Annulé', 'Action annulée')
            )
          }
          color={COLORS.PRIMARY}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Supprimer"
          onPress={() =>
            alert.showConfirm(
              'Supprimer',
              'Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible.',
              () => alert.showSuccess('Supprimé', 'Élément supprimé avec succès')
            )
          }
          color={COLORS.PRIMARY}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Déconnexion"
          onPress={() =>
            alert.showConfirm(
              'Déconnexion',
              'Voulez-vous vraiment vous déconnecter ?',
              () => alert.showSuccess('Déconnecté', 'À bientôt !')
            )
          }
          color={COLORS.PRIMARY}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      {/* Custom Alerts */}
      <Section title="🎨 Alertes Personnalisées" spacing={spacing} typography={typography}>
        <DemoButton
          label="Icône Personnalisée"
          onPress={() =>
            alert.showAlert({
              type: 'success',
              title: 'Téléchargement terminé',
              message: 'Le fichier a été téléchargé avec succès',
              icon: 'download',
              autoClose: 3000,
            })
          }
          color={COLORS.ACCENT}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Boutons Multiples"
          onPress={() =>
            alert.showAlert({
              type: 'info',
              title: 'Choisir une option',
              message: 'Sélectionnez une action à effectuer',
              buttons: [
                {
                  text: 'Option 1',
                  onPress: () => alert.showSuccess('Option 1', 'Vous avez choisi l\'option 1'),
                },
                {
                  text: 'Option 2',
                  onPress: () => alert.showSuccess('Option 2', 'Vous avez choisi l\'option 2'),
                },
                {
                  text: 'Option 3',
                  onPress: () => alert.showSuccess('Option 3', 'Vous avez choisi l\'option 3'),
                },
                {
                  text: 'Annuler',
                  style: 'cancel',
                },
              ],
            })
          }
          color={COLORS.ACCENT}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
        <DemoButton
          label="Bouton Destructif"
          onPress={() =>
            alert.showAlert({
              type: 'warning',
              title: 'Action dangereuse',
              message: 'Cette action supprimera toutes vos données',
              buttons: [
                {
                  text: 'Annuler',
                  style: 'cancel',
                },
                {
                  text: 'Supprimer tout',
                  style: 'destructive',
                  onPress: () => alert.showError('Supprimé', 'Toutes les données ont été supprimées'),
                },
              ],
            })
          }
          color={COLORS.ACCENT}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      {/* Test Sequence */}
      <Section title="🎬 Séquence de Test" spacing={spacing} typography={typography}>
        <DemoButton
          label="Tester Séquence"
          onPress={() => {
            alert.showInfo('Étape 1', 'Première alerte');
            setTimeout(() => {
              alert.showWarning('Étape 2', 'Deuxième alerte');
            }, 2500);
            setTimeout(() => {
              alert.showSuccess('Étape 3', 'Séquence terminée');
            }, 5000);
          }}
          color={COLORS.SECONDARY}
          spacing={spacing}
          borderRadius={borderRadius}
          typography={typography}
        />
      </Section>

      <View style={{ height: spacing.xl }} />
    </ScrollView>
  );
}

function Section({
  title,
  children,
  spacing,
  typography,
}: {
  title: string;
  children: React.ReactNode;
  spacing: any;
  typography: any;
}) {
  return (
    <View style={[styles.section, { gap: spacing.sm }]}>
      <Text
        style={[
          styles.sectionTitle,
          {
            fontSize: typography.h5,
            color: COLORS.TEXT,
            marginBottom: spacing.xs,
          },
        ]}
      >
        {title}
      </Text>
      {children}
    </View>
  );
}

function DemoButton({
  label,
  onPress,
  color,
  spacing,
  borderRadius,
  typography,
}: {
  label: string;
  onPress: () => void;
  color: string;
  spacing: any;
  borderRadius: any;
  typography: any;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: color,
          borderRadius: borderRadius.md,
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.lg,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.buttonText,
          {
            fontSize: typography.button,
            color: COLORS.WHITE,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  content: {
    flexGrow: 1,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    width: '100%',
  },
  sectionTitle: {
    fontWeight: '700',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: '700',
  },
});
