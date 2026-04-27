import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import React, { useMemo, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";
import { useResponsiveLayout } from "../../hooks/use-responsive-layout";


type Role = "patient" | "medecin" | "admin";

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_DARK: "#155974",
  PRIMARY_LIGHT: "#EAF4F7",
  BG: "#F7FAFC",
  CARD: "#FFFFFF",
  TEXT: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  SUCCESS: "#2ECC8A",
};

const DEMO_PASSWORD = "demo";

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const { contentWidth, horizontalPadding, isTablet } = useResponsiveLayout();

  const [email, setEmail] = useState("patient@demo");
  const [password, setPassword] = useState(DEMO_PASSWORD);

  const destination = useMemo(() => {
    if (email.toLowerCase().includes("medecin")) return "Medecin";
    if (email.toLowerCase().includes("admin")) return "Admin";
    return "Patient";
  }, [email]);

  const submit = () => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      Alert.alert("Erreur", "Veuillez remplir l'email et le mot de passe.");
      return;
    }

    if (cleanPassword !== DEMO_PASSWORD) {
      Alert.alert("Connexion impossible", "Mot de passe invalide.");
      return;
    }

    Alert.alert("Connexion réussie", "Bienvenue sur MediCare BJ.");
    navigation.getParent()?.replace(destination);
  };

  const fillDemo = (role: Role) => {
    setEmail(`${role}@demo`);
    setPassword(DEMO_PASSWORD);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={[
          styles.page,
          { paddingHorizontal: horizontalPadding, paddingVertical: 20 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.shell,
            {
              width: contentWidth,
              maxWidth: 980,
              flexDirection: isTablet ? "row" : "column",
            },
          ]}
        >
          <View style={[styles.formPane, isTablet && styles.formPaneTablet]}>
            <View style={styles.logoRow}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoCross}>✚</Text>
              </View>
              <Text style={styles.logoText}>MediCare BJ</Text>
            </View>

            <Text style={styles.title}>Bienvenue</Text>
            <Text style={styles.subtitle}>
              Connectez-vous a votre carnet de soins.
            </Text>

            <View style={styles.form}>
              <View>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  placeholder="vous@email.com"
                  placeholderTextColor={COLORS.MUTED}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View>
                <View style={styles.passwordHeader}>
                  <Text style={styles.label}>Mot de passe</Text>
                  <Pressable>
                    <Text style={styles.forgot}>Oublie ?</Text>
                  </Pressable>
                </View>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              <TouchableOpacity
                style={styles.submitButton}
                activeOpacity={0.9}
                onPress={submit}
              >
                <Text style={styles.submitText}>Se connecter</Text>
                <MaterialCommunityIcons
                  name="arrow-right"
                  color={COLORS.CARD}
                  size={18}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.registerPrompt}>
              Pas encore de compte ?{" "}
              <Text
                style={styles.registerLink}
                onPress={() => navigation.navigate("Register")}
              >
                S&#39;inscrire
              </Text>
            </Text>

            <View style={styles.demoCard}>
              <Text style={styles.demoTitle}>COMPTES DEMO</Text>

              <View style={styles.demoGrid}>
                <DemoBtn
                  icon="account-outline"
                  label="Patient"
                  onPress={() => fillDemo("patient")}
                />
                <DemoBtn
                  icon="stethoscope"
                  label="Medecin"
                  onPress={() => fillDemo("medecin")}
                />
                <DemoBtn
                  icon="shield-check-outline"
                  label="Admin"
                  onPress={() => fillDemo("admin")}
                />
              </View>

              <Text style={styles.demoHint}>Mot de passe : demo</Text>
            </View>
          </View>

          <View
            style={[
              styles.illustrationPane,
              !isTablet && styles.illustrationMobile,
            ]}
          >
            <View style={styles.dotPattern} />

            <View style={styles.illustrationContent}>
              <View style={styles.svgWrap}>
                <View style={styles.glowLeft} />
                <View style={styles.glowRight} />

                <Svg width={220} height={220} viewBox="0 0 400 400">
                  <Circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="#FFFFFF"
                    opacity={0.1}
                  />
                  <Circle
                    cx="200"
                    cy="200"
                    r="140"
                    fill="#FFFFFF"
                    opacity={0.15}
                  />

                  <Rect
                    x="185"
                    y="140"
                    width="30"
                    height="120"
                    rx="8"
                    fill="#FFFFFF"
                  />
                  <Rect
                    x="140"
                    y="185"
                    width="120"
                    height="30"
                    rx="8"
                    fill="#FFFFFF"
                  />
                  <Circle cx="200" cy="200" r="28" fill={COLORS.PRIMARY} />
                  <Path
                    d="M190 200 L196 206 L210 192"
                    stroke="#FFFFFF"
                    strokeWidth={4}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <Circle
                    cx="80"
                    cy="100"
                    r="10"
                    fill="#FFFFFF"
                    opacity={0.4}
                  />
                  <Circle
                    cx="320"
                    cy="120"
                    r="8"
                    fill="#FFFFFF"
                    opacity={0.4}
                  />
                  <Circle
                    cx="100"
                    cy="300"
                    r="9"
                    fill="#FFFFFF"
                    opacity={0.4}
                  />
                  <Circle
                    cx="300"
                    cy="280"
                    r="11"
                    fill="#FFFFFF"
                    opacity={0.4}
                  />

                  <Line
                    x1="80"
                    y1="100"
                    x2="140"
                    y2="140"
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    opacity={0.2}
                    strokeDasharray="4 4"
                  />
                  <Line
                    x1="320"
                    y1="120"
                    x2="260"
                    y2="160"
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    opacity={0.2}
                    strokeDasharray="4 4"
                  />
                </Svg>
              </View>

              <Text style={styles.heroTitle}>Votre sante, simplifiee.</Text>
              <Text style={styles.heroText}>
                Un dossier medical securise, accessible partout, partage en un
                scan.
              </Text>

              <View style={styles.badgesRow}>
                <Badge icon="shield-check-outline" label="Securise" />
                <Badge icon="stethoscope" label="Professionnel" />
                <Badge icon="cellphone" label="Mobile" />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function DemoBtn({
  icon,
  label,
  onPress,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.demoBtn}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <MaterialCommunityIcons name={icon} size={18} color={COLORS.PRIMARY} />
      <Text style={styles.demoBtnLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

function Badge({
  icon,
  label,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
}) {
  return (
    <View style={styles.badge}>
      <MaterialCommunityIcons name={icon} size={14} color={COLORS.CARD} />
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  page: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  shell: {
    backgroundColor: COLORS.CARD,
    borderRadius: 26,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  formPane: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  formPaneTablet: {
    paddingHorizontal: 30,
    paddingVertical: 34,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  logoCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.PRIMARY_LIGHT,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  logoCross: {
    color: COLORS.PRIMARY,
    fontWeight: "700",
    fontSize: 16,
  },
  logoText: {
    color: COLORS.PRIMARY,
    fontWeight: "700",
    fontSize: 15,
  },
  title: {
    color: COLORS.TEXT,
    fontSize: 30,
    fontWeight: "700",
  },
  subtitle: {
    color: COLORS.MUTED,
    fontSize: 13,
    marginTop: 4,
  },
  form: {
    marginTop: 20,
    gap: 14,
  },
  label: {
    color: COLORS.TEXT,
    fontWeight: "600",
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: "#FBFDFE",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: COLORS.TEXT,
    fontSize: 14,
  },
  passwordHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  forgot: {
    fontSize: 12,
    color: COLORS.PRIMARY,
    fontWeight: "600",
  },
  submitButton: {
    marginTop: 4,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 14,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  submitText: {
    color: COLORS.CARD,
    fontWeight: "700",
    fontSize: 15,
  },
  registerPrompt: {
    marginTop: 16,
    fontSize: 13,
    color: COLORS.MUTED,
    textAlign: "center",
  },
  registerLink: {
    color: COLORS.PRIMARY,
    fontWeight: "700",
  },
  demoCard: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderStyle: "dashed",
    borderRadius: 16,
    padding: 12,
  },
  demoTitle: {
    color: COLORS.MUTED,
    fontWeight: "700",
    fontSize: 10,
    letterSpacing: 1,
    marginBottom: 10,
  },
  demoGrid: {
    flexDirection: "row",
    gap: 8,
  },
  demoBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: "#FAFCFD",
  },
  demoBtnLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.TEXT,
  },
  demoHint: {
    marginTop: 8,
    color: COLORS.MUTED,
    fontSize: 11,
  },
  illustrationPane: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_DARK,
    minHeight: 360,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  illustrationMobile: {
    minHeight: 320,
  },
  dotPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.08,
    backgroundColor: COLORS.PRIMARY,
  },
  illustrationContent: {
    alignItems: "center",
    zIndex: 2,
  },
  svgWrap: {
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  glowLeft: {
    position: "absolute",
    left: -22,
    top: -22,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  glowRight: {
    position: "absolute",
    right: -22,
    bottom: -22,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  heroTitle: {
    color: COLORS.CARD,
    fontWeight: "700",
    fontSize: 28,
    textAlign: "center",
  },
  heroText: {
    color: "rgba(255,255,255,0.88)",
    marginTop: 8,
    textAlign: "center",
    maxWidth: 320,
    lineHeight: 20,
    fontSize: 13,
  },
  badgesRow: {
    marginTop: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: COLORS.CARD,
    fontSize: 11,
    fontWeight: "600",
  },
});
