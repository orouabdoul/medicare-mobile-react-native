import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import type { LucideIcon } from "lucide-react-native";
import {
  Bell,
  Camera,
  ChevronRight,
  Lock,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  Trash2,
  User,
} from "lucide-react-native";
import React, { useMemo, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// --- THEME ---
const COLORS = {
  primary: "#1A6B8A",
  background: "#F7F9FC",
  white: "#FFFFFF",
  border: "#E8EDF2",
  textHeader: "#1A2E35",
  textMuted: "#6B7280",
  red: "#E74C3C",
  green: "#27AE60",
  pillBg: "#E1F0F7",
};

type InputFieldProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  keyboardType?: "default" | "email-address" | "phone-pad";
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
};

type SettingRowProps = {
  label: string;
  subLabel?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  icon: LucideIcon;
};

export default function ProfilScreen() {
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width - 32, 960);

  const [formData, setFormData] = useState({
    nom: "Dossou",
    prenom: "Jean",
    phone: "+229 97 00 00 00",
    email: "jean.dossou@email.bj",
    address: "Cotonou, quartier Fidjrossè",
    currentPassword: "",
    newPassword: "",
  });
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [biometrics, setBiometrics] = useState(true);
  const [notifs, setNotifs] = useState({
    appts: true,
    results: true,
    prescriptions: false,
    newsletter: false,
  });

  const initials = useMemo(
    () => `${formData.prenom[0]}${formData.nom[0]}`.toUpperCase(),
    [formData.nom, formData.prenom],
  );

  const handleLogout = () => {
    Alert.alert("Déconnexion", "Voulez-vous vraiment vous déconnecter ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Se déconnecter",
        style: "destructive",
        onPress: () => {
          const parentNavigation = navigation.getParent();
          if (parentNavigation) {
            parentNavigation.reset({
              index: 0,
              routes: [{ name: "Auth" as never, params: { screen: "Login" } }],
            });
            return;
          }

          navigation.navigate("Login" as never);
        },
      },
    ]);
  };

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

    setAvatarUrl(result.assets[0].uri);
    Alert.alert("Photo de profil", "Photo de profil mise à jour.");
  };

  const save = () => {
    Alert.alert("Profil", "Profil mis à jour avec succès.");
  };

  const InputField = ({
    label,
    value,
    icon: Icon,
    keyboardType = "default",
    onChangeText,
    secureTextEntry = false,
  }: InputFieldProps) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Icon size={18} color={COLORS.primary} style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          placeholderTextColor={COLORS.textMuted}
        />
      </View>
    </View>
  );

  const SettingRow = ({
    label,
    subLabel,
    value,
    onValueChange,
    icon: Icon,
  }: SettingRowProps) => (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <Icon size={20} color={COLORS.primary} />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.settingLabel}>{label}</Text>
          {subLabel && <Text style={styles.settingSubLabel}>{subLabel}</Text>}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: "#D1D5DB", true: COLORS.primary }}
        thumbColor={
          Platform.OS === "ios" ? "#FFFFFF" : value ? COLORS.white : "#F4F4F4"
        }
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40, alignItems: "center" }}
        >
          <View style={{ width: contentWidth }}>
            {/* HEADER SECTION */}
            <View style={styles.header}>
              <View style={styles.avatarContainer}>
                {avatarUrl ? (
                  <Image
                    source={{ uri: avatarUrl }}
                    style={styles.avatarImage}
                  />
                ) : (
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{initials}</Text>
                  </View>
                )}
                <TouchableOpacity
                  style={styles.cameraBtn}
                  onPress={handlePhotoClick}
                >
                  <Camera size={16} color={COLORS.white} />
                </TouchableOpacity>
              </View>
              <Text style={styles.userName}>
                {formData.prenom} {formData.nom}
              </Text>
              <Text style={styles.userEmail}>{formData.email}</Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleText}>Patient</Text>
              </View>
              <TouchableOpacity
                style={styles.photoButton}
                onPress={handlePhotoClick}
                activeOpacity={0.85}
              >
                <Camera size={14} color={COLORS.primary} />
                <Text style={styles.photoButtonText}>Changer la photo</Text>
              </TouchableOpacity>
            </View>

            {/* SECTION 1: INFOS PERSONNELLES */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Informations personnelles</Text>
              <InputField
                label="Nom"
                value={formData.nom}
                icon={User}
                onChangeText={(value) =>
                  setFormData((current) => ({ ...current, nom: value }))
                }
              />
              <InputField
                label="Prénom"
                value={formData.prenom}
                icon={User}
                onChangeText={(value) =>
                  setFormData((current) => ({ ...current, prenom: value }))
                }
              />
              <InputField
                label="Téléphone"
                value={formData.phone}
                icon={Phone}
                keyboardType="phone-pad"
                onChangeText={(value) =>
                  setFormData((current) => ({ ...current, phone: value }))
                }
              />
              <InputField
                label="Email"
                value={formData.email}
                icon={Mail}
                keyboardType="email-address"
                onChangeText={(value) =>
                  setFormData((current) => ({ ...current, email: value }))
                }
              />
              <InputField
                label="Adresse"
                value={formData.address}
                icon={User}
                onChangeText={(value) =>
                  setFormData((current) => ({ ...current, address: value }))
                }
              />

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.saveBtn}
                onPress={save}
              >
                <Text style={styles.saveBtnText}>
                  Enregistrer les modifications
                </Text>
              </TouchableOpacity>
            </View>

            {/* SECTION 2: SÉCURITÉ */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Sécurité</Text>
              <TouchableOpacity style={styles.menuRow}>
                <View style={styles.settingInfo}>
                  <Lock size={20} color={COLORS.primary} />
                  <Text style={styles.settingLabel}>
                    Changer le mot de passe
                  </Text>
                </View>
                <ChevronRight size={20} color={COLORS.textMuted} />
              </TouchableOpacity>
              <View style={styles.divider} />
              <SettingRow
                label="Connexion biométrique"
                subLabel="Face ID ou empreinte digitale"
                value={biometrics}
                onValueChange={setBiometrics}
                icon={Smartphone}
              />
              <View style={styles.divider} />
              <InputField
                label="Mot de passe actuel"
                value={formData.currentPassword}
                icon={Lock}
                secureTextEntry
                onChangeText={(value) =>
                  setFormData((current) => ({
                    ...current,
                    currentPassword: value,
                  }))
                }
              />
              <InputField
                label="Nouveau mot de passe"
                value={formData.newPassword}
                icon={Lock}
                secureTextEntry
                onChangeText={(value) =>
                  setFormData((current) => ({ ...current, newPassword: value }))
                }
              />
            </View>

            {/* SECTION 3: NOTIFICATIONS */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Préférences Notifications</Text>
              <SettingRow
                label="Rendez-vous"
                value={notifs.appts}
                onValueChange={(v: boolean) =>
                  setNotifs({ ...notifs, appts: v })
                }
                icon={Bell}
              />
              <View style={styles.divider} />
              <SettingRow
                label="Résultats d’analyses"
                value={notifs.results}
                onValueChange={(v: boolean) =>
                  setNotifs({ ...notifs, results: v })
                }
                icon={ShieldCheck}
              />
              <View style={styles.divider} />
              <SettingRow
                label="Ordonnances"
                value={notifs.prescriptions}
                onValueChange={(v: boolean) =>
                  setNotifs({ ...notifs, prescriptions: v })
                }
                icon={Mail}
              />
              <View style={styles.divider} />
              <SettingRow
                label="Newsletter santé"
                subLabel="Conseils mensuels MediCare BJ"
                value={notifs.newsletter}
                onValueChange={(v: boolean) =>
                  setNotifs({ ...notifs, newsletter: v })
                }
                icon={Bell}
              />
            </View>

            {/* SECTION 4: COMPTE */}
            <View style={styles.card}>
              <TouchableOpacity style={styles.btnLogout} onPress={handleLogout}>
                <LogOut size={20} color={COLORS.white} />
                <Text style={styles.btnLogoutText}>Se déconnecter</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.btnDelete}>
                <Trash2 size={18} color={COLORS.red} />
                <Text style={styles.btnDeleteText}>Supprimer mon compte</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 2,
  },
  avatarContainer: { marginBottom: 15 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.pillBg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  avatarText: { fontSize: 28, fontWeight: "bold", color: COLORS.primary },
  cameraBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  userName: { fontSize: 22, fontWeight: "800", color: COLORS.textHeader },
  userEmail: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  roleBadge: {
    marginTop: 10,
    backgroundColor: COLORS.pillBg,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
  },
  roleText: { color: COLORS.primary, fontWeight: "bold", fontSize: 12 },
  photoButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: COLORS.pillBg,
  },
  photoButtonText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "700",
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginTop: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.textHeader,
    marginBottom: 20,
  },

  inputContainer: { marginBottom: 16 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: COLORS.textHeader, fontSize: 15 },

  saveBtn: {
    backgroundColor: COLORS.primary,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  saveBtnText: { color: COLORS.white, fontWeight: "700", fontSize: 16 },

  menuRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  settingInfo: { flexDirection: "row", alignItems: "center" },
  settingLabel: { fontSize: 15, fontWeight: "600", color: COLORS.textHeader },
  settingSubLabel: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 8 },

  btnLogout: {
    backgroundColor: COLORS.red,
    flexDirection: "row",
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  btnLogoutText: { color: COLORS.white, fontWeight: "700", fontSize: 16 },
  btnDelete: {
    marginTop: 15,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.red,
    flexDirection: "row",
    gap: 8,
  },
  btnDeleteText: { color: COLORS.red, fontWeight: "600" },
});
