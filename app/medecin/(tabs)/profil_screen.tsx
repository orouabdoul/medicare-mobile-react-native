import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { DOCTORS } from "../../../src/data/mock";

const DOCTOR_ID = "d1";

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  secondary: "#2ECC8A",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
  white: "#FFFFFF",
};

function initialsOf(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function MedecinProfil() {
  const { contentWidth, horizontalPadding } = useResponsiveLayout();
  const doctor = DOCTORS.find((d) => d.id === DOCTOR_ID)!;

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [notificationsState, setNotificationsState] = useState({
    rdv: true,
    messages: true,
    acces: true,
    resumeDaily: false,
    updates: true,
  });

  const initials = initialsOf(`${doctor.firstName} ${doctor.lastName}`);

  const handlePhotoClick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Autorisation requise",
        "Veuillez autoriser l'accès à votre galerie pour choisir une photo.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.9,
    });

    if (result.canceled || !result.assets[0]) return;

    const file = result.assets[0];
    if (file.fileSize && file.fileSize > 5 * 1024 * 1024) {
      Alert.alert("Erreur", "L'image ne doit pas dépasser 5 Mo.");
      return;
    }

    setAvatarUrl(file.uri);
    Alert.alert("Succès", "Photo de profil mise à jour");
  };

  const handleSave = () => {
    Alert.alert("Succès", "Profil mis à jour avec succès");
  };

  const toggleNotification = (key: keyof typeof notificationsState) => {
    setNotificationsState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingHorizontal: horizontalPadding,
        paddingBottom: 26,
        alignItems: "center",
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ width: contentWidth, maxWidth: 1040 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mon profil</Text>
          <Text style={styles.headerSubtitle}>
            Gérez vos informations professionnelles et préférences.
          </Text>
        </View>

        {/* Avatar Card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarContainer}>
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.cameraButton}
              onPress={handlePhotoClick}
            >
              <MaterialCommunityIcons
                name="camera"
                size={16}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.doctorName}>
            Dr. {doctor.firstName} {doctor.lastName}
          </Text>
          <Text style={styles.specialty}>{doctor.specialty}</Text>

          <View style={styles.validatedBadge}>
            <MaterialCommunityIcons
              name="shield-check"
              size={12}
              color={COLORS.secondary}
            />
            <Text style={styles.validatedText}>Médecin validé</Text>
          </View>

          <Text style={styles.orderNumber}>
            N° Ordre: BJ-MED-{doctor.id.toUpperCase()}-2024
          </Text>

          <TouchableOpacity
            style={styles.changePhotoButton}
            onPress={handlePhotoClick}
          >
            <MaterialCommunityIcons
              name="camera"
              size={14}
              color={COLORS.primary}
            />
            <Text style={styles.changePhotoText}>Changer la photo</Text>
          </TouchableOpacity>
        </View>

        {/* Professional Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations professionnelles</Text>

          <View style={styles.formGrid}>
            <FormField label="Prénom" defaultValue={doctor.firstName} />
            <FormField label="Nom" defaultValue={doctor.lastName} />
            <FormField label="Spécialité" defaultValue={doctor.specialty} />
            <FormField label="Hôpital" defaultValue={doctor.hospital} />
            <FormField label="Téléphone" defaultValue="+229 97 00 11 22" />
            <FormField label="Email" defaultValue="medecin@demo" />
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations complémentaires</Text>

          <View style={styles.formGrid}>
            <FormField
              label="N° Ordre des Médecins"
              defaultValue={`BJ-MED-${doctor.id.toUpperCase()}-2024`}
              editable={false}
            />
            <FormField
              label="Année d'inscription"
              defaultValue="2024"
              editable={false}
            />
            <FormField
              label="Adresse du cabinet"
              defaultValue={doctor.hospital}
              style={{ minHeight: 80 }}
              multiline
            />
          </View>
        </View>

        {/* Security */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sécurité</Text>

          <View style={styles.formGrid}>
            <FormField
              label="Mot de passe actuel"
              secureTextEntry
              placeholder="••••••••"
            />
            <FormField
              label="Nouveau mot de passe"
              secureTextEntry
              placeholder="••••••••"
            />
          </View>
        </View>

        {/* Notifications Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Préférences de notifications</Text>

          <View style={styles.togglesList}>
            <NotificationToggle
              icon="calendar-check"
              label="Rappels de rendez-vous"
              hint="Recevoir un rappel 1h avant chaque consultation"
              value={notificationsState.rdv}
              onChange={() => toggleNotification("rdv")}
            />
            <NotificationToggle
              icon="message-outline"
              label="Nouveaux messages patients"
              hint="Notifications push instantanées"
              value={notificationsState.messages}
              onChange={() => toggleNotification("messages")}
            />
            <NotificationToggle
              icon="folder-lock"
              label="Demandes d'accès dossier"
              hint="Email lors d'une nouvelle demande"
              value={notificationsState.acces}
              onChange={() => toggleNotification("acces")}
            />
            <NotificationToggle
              icon="chart-box-outline"
              label="Résumé quotidien"
              hint="Rapport d'activité envoyé chaque soir"
              value={notificationsState.resumeDaily}
              onChange={() => toggleNotification("resumeDaily")}
            />
            <NotificationToggle
              icon="cog-outline"
              label="Mises à jour système"
              hint="Nouvelles fonctionnalités et améliorations"
              value={notificationsState.updates}
              onChange={() => toggleNotification("updates")}
            />
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            Sauvegarder les modifications
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function FormField({
  label,
  defaultValue,
  secureTextEntry,
  placeholder,
  editable = true,
  multiline = false,
  style,
}: {
  label: string;
  defaultValue?: string;
  secureTextEntry?: boolean;
  placeholder?: string;
  editable?: boolean;
  multiline?: boolean;
  style?: any;
}) {
  return (
    <View style={styles.fieldWrapper}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[
          styles.fieldInput,
          multiline && styles.fieldInputMultiline,
          style,
        ]}
        defaultValue={defaultValue}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        editable={editable}
        multiline={multiline}
        numberOfLines={multiline ? 4 : 1}
        placeholderTextColor={COLORS.muted}
      />
    </View>
  );
}

function NotificationToggle({
  icon,
  label,
  hint,
  value,
  onChange,
}: {
  icon: string;
  label: string;
  hint: string;
  value: boolean;
  onChange: () => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleContent}>
        <MaterialCommunityIcons
          name={icon as any}
          size={18}
          color={COLORS.primary}
          style={styles.toggleIcon}
        />
        <View style={styles.toggleText}>
          <Text style={styles.toggleLabel}>{label}</Text>
          <Text style={styles.toggleHint}>{hint}</Text>
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: "#D1D5DB", true: COLORS.primarySoft }}
        thumbColor={value ? COLORS.primary : "#F4F4F4"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 20,
  },

  avatarCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 18,
    alignItems: "center",
    marginBottom: 18,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatarImage: {
    height: 96,
    width: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  avatarPlaceholder: {
    height: 96,
    width: 96,
    borderRadius: 48,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.primary,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    height: 32,
    width: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  doctorName: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },
  specialty: {
    marginTop: 2,
    fontSize: 13,
    color: COLORS.muted,
  },
  validatedBadge: {
    marginTop: 8,
    borderRadius: 999,
    backgroundColor: `${COLORS.secondary}15`,
    paddingHorizontal: 10,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  validatedText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.secondary,
  },
  orderNumber: {
    marginTop: 6,
    fontSize: 11,
    color: COLORS.muted,
  },
  changePhotoButton: {
    marginTop: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  changePhotoText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
  },

  section: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 12,
  },

  formGrid: {
    gap: 12,
  },
  fieldWrapper: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  fieldInput: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.text,
  },
  fieldInputMultiline: {
    paddingTop: 10,
    textAlignVertical: "top",
  },

  togglesList: {
    gap: 10,
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  toggleContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  toggleIcon: {
    minWidth: 24,
  },
  toggleText: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },
  toggleHint: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.muted,
  },

  saveButton: {
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  saveButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.white,
  },
});
