import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import {
    Alert,
    Animated,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useResponsiveLayout } from "../../hooks/use-responsive-layout";


type StepItem = {
  label: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
};

type Sex = "F" | "M";

type FormData = {
  firstName: string;
  lastName: string;
  birthDate: string;
  sex: Sex;
  phone: string;
  email: string;
  password: string;
  confirm: string;
};

const STEPS: StepItem[] = [
  { label: "Informations", icon: "account-outline" },
  { label: "Compte", icon: "lock-outline" },
  { label: "Confirmation", icon: "clipboard-text-outline" },
];

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_SOFT: "#EAF4F7",
  SECONDARY: "#2ECC8A",
  BG: "#F7FAFC",
  WHITE: "#FFFFFF",
  DARK: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  WARNING_SOFT: "#ECFAF2",
};

const TOTAL_STEPS = STEPS.length;

export default function RegisterScreen() {
  const navigation = useNavigation<any>();
  const { contentWidth, horizontalPadding, isTablet } = useResponsiveLayout();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    birthDate: "",
    sex: "F",
    phone: "",
    email: "",
    password: "",
    confirm: "",
  });

  const transition = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    transition.setValue(0);
    Animated.timing(transition, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [step, transition]);

  const progressWidth = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  const setField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const next = () => {
    if (step === 1 && (!form.firstName || !form.lastName || !form.phone)) {
      Alert.alert(
        "Champs obligatoires",
        "Veuillez remplir tous les champs obligatoires.",
      );
      return;
    }

    if (step === 2 && (!form.email || !form.password)) {
      Alert.alert("Informations manquantes", "Email et mot de passe requis.");
      return;
    }

    if (step === 2 && form.password !== form.confirm) {
      Alert.alert("Erreur", "Les mots de passe ne correspondent pas.");
      return;
    }

    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const previous = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const submit = () => {
    Alert.alert("Compte créé avec succès", "Bienvenue sur MediCare BJ.", [
      {
        text: "Continuer",
        onPress: () => navigation.getParent()?.replace("Patient"),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingHorizontal: horizontalPadding, paddingVertical: 16 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.inner, { width: contentWidth, maxWidth: 860 }]}>
          <View style={styles.header}>
            <View style={styles.logoWrap}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoCross}>✚</Text>
              </View>
              <Text style={styles.logoText}>MediCare BJ</Text>
            </View>
            <Text style={[styles.title, isTablet && styles.titleLarge]}>
              Creer un compte patient
            </Text>
            <Text style={styles.subtitle}>
              Rejoignez MediCare BJ gratuitement.
            </Text>
          </View>

          <View style={styles.stepperRow}>
            {STEPS.map((item, index) => {
              const n = index + 1;
              const done = step > n;
              const active = step === n;

              return (
                <View key={item.label} style={styles.stepperItemWrap}>
                  <View style={styles.stepNodeWrap}>
                    <View
                      style={[
                        styles.stepNode,
                        done && styles.stepNodeDone,
                        active && styles.stepNodeActive,
                      ]}
                    >
                      {done ? (
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={16}
                          color={COLORS.WHITE}
                        />
                      ) : (
                        <MaterialCommunityIcons
                          name={item.icon}
                          size={14}
                          color={active ? COLORS.WHITE : COLORS.MUTED}
                        />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.stepLabel,
                        active && styles.stepLabelActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </View>

                  {index < STEPS.length - 1 && (
                    <View
                      style={[styles.stepLine, step > n && styles.stepLineDone]}
                    />
                  )}
                </View>
              );
            })}
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progressWidth}%` }]}
            />
          </View>

          <View style={styles.card}>
            <Animated.View
              style={{
                opacity: transition,
                transform: [
                  {
                    translateX: transition.interpolate({
                      inputRange: [0, 1],
                      outputRange: [18, 0],
                    }),
                  },
                ],
              }}
            >
              {step === 1 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>
                    Informations personnelles
                  </Text>

                  <View style={[styles.grid, isTablet && styles.gridTablet]}>
                    <Field
                      label="Prenom *"
                      value={form.firstName}
                      onChange={(v) => setField("firstName", v)}
                      placeholder="Adjoa"
                    />
                    <Field
                      label="Nom *"
                      value={form.lastName}
                      onChange={(v) => setField("lastName", v)}
                      placeholder="Hounkpatin"
                    />
                  </View>

                  <Field
                    label="Date de naissance"
                    value={form.birthDate}
                    onChange={(v) => setField("birthDate", v)}
                    placeholder="JJ/MM/AAAA"
                  />

                  <View>
                    <Text style={styles.fieldLabel}>Sexe</Text>
                    <View style={styles.radioRow}>
                      <SexOption
                        label="Femme"
                        selected={form.sex === "F"}
                        onPress={() => setField("sex", "F")}
                      />
                      <SexOption
                        label="Homme"
                        selected={form.sex === "M"}
                        onPress={() => setField("sex", "M")}
                      />
                    </View>
                  </View>

                  <Field
                    label="Telephone *"
                    value={form.phone}
                    onChange={(v) => setField("phone", v)}
                    placeholder="+229 97 XX XX XX"
                    keyboardType="phone-pad"
                  />
                </View>
              )}

              {step === 2 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>
                    Informations de connexion
                  </Text>

                  <Field
                    label="Email *"
                    value={form.email}
                    onChange={(v) => setField("email", v)}
                    placeholder="vous@email.com"
                    keyboardType="email-address"
                  />
                  <Field
                    label="Mot de passe *"
                    value={form.password}
                    onChange={(v) => setField("password", v)}
                    placeholder="••••••••"
                    secureTextEntry
                  />
                  <Field
                    label="Confirmer le mot de passe *"
                    value={form.confirm}
                    onChange={(v) => setField("confirm", v)}
                    placeholder="••••••••"
                    secureTextEntry
                  />
                </View>
              )}

              {step === 3 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Recapitulatif</Text>

                  <View style={styles.summaryCard}>
                    <Row label="Prenom" value={form.firstName || "-"} />
                    <Row label="Nom" value={form.lastName || "-"} />
                    <Row
                      label="Sexe"
                      value={form.sex === "F" ? "Femme" : "Homme"}
                    />
                    <Row label="Telephone" value={form.phone || "-"} />
                    <Row label="Email" value={form.email || "-"} />
                  </View>

                  <View style={styles.noticeBox}>
                    <MaterialCommunityIcons
                      name="check-circle"
                      size={16}
                      color={COLORS.SECONDARY}
                      style={{ marginTop: 1 }}
                    />
                    <Text style={styles.noticeText}>
                      En creant votre compte, vous acceptez les conditions
                      d&apos;utilisation et la politique de confidentialite de
                      MediCare BJ.
                    </Text>
                  </View>
                </View>
              )}
            </Animated.View>

            <View style={styles.actionsRow}>
              {step > 1 ? (
                <TouchableOpacity
                  style={[styles.btn, styles.btnOutline]}
                  onPress={previous}
                  activeOpacity={0.85}
                >
                  <MaterialCommunityIcons
                    name="arrow-left"
                    size={15}
                    color={COLORS.DARK}
                  />
                  <Text style={styles.btnOutlineText}>Precedent</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.btn, styles.btnGhost]}
                  onPress={() => navigation.navigate("Login")}
                  activeOpacity={0.85}
                >
                  <Text style={styles.btnGhostText}>Deja un compte ?</Text>
                </TouchableOpacity>
              )}

              {step < TOTAL_STEPS ? (
                <TouchableOpacity
                  style={[styles.btn, styles.btnPrimary]}
                  onPress={next}
                  activeOpacity={0.9}
                >
                  <Text style={styles.btnPrimaryText}>Suivant</Text>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={15}
                    color={COLORS.WHITE}
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.btn, styles.btnPrimary]}
                  onPress={submit}
                  activeOpacity={0.9}
                >
                  <Text style={styles.btnPrimaryText}>Creer mon compte</Text>
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={15}
                    color={COLORS.WHITE}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <Text style={styles.footerText}>
            Vous etes Medecin ?{" "}
            <Text
              style={styles.footerLink}
              onPress={() => navigation.navigate("RegisterPro")}
            >
              Inscription Medecin / Technicien
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  keyboardType,
  secureTextEntry,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
  secureTextEntry?: boolean;
}) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.MUTED}
        keyboardType={keyboardType ?? "default"}
        autoCapitalize="none"
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

function SexOption({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.sexOption, selected && styles.sexOptionActive]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text
        style={[styles.sexOptionText, selected && styles.sexOptionTextActive]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  inner: {
    width: "100%",
  },
  header: {
    alignItems: "center",
    marginBottom: 14,
  },
  logoWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  logoCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  logoCross: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.PRIMARY,
  },
  logoText: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.PRIMARY,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.DARK,
    textAlign: "center",
  },
  titleLarge: {
    fontSize: 24,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.MUTED,
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  stepperItemWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  stepNodeWrap: {
    alignItems: "center",
    minWidth: 70,
  },
  stepNode: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.WHITE,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNodeDone: {
    borderColor: COLORS.SECONDARY,
    backgroundColor: COLORS.SECONDARY,
  },
  stepNodeActive: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: COLORS.PRIMARY,
  },
  stepLabel: {
    marginTop: 4,
    fontSize: 10,
    color: COLORS.MUTED,
    fontWeight: "600",
    textAlign: "center",
  },
  stepLabelActive: {
    color: COLORS.PRIMARY,
  },
  stepLine: {
    height: 2,
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: COLORS.BORDER,
    marginBottom: 15,
  },
  stepLineDone: {
    backgroundColor: COLORS.SECONDARY,
  },
  progressTrack: {
    height: 4,
    borderRadius: 99,
    backgroundColor: COLORS.BORDER,
    overflow: "hidden",
    marginBottom: 12,
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 99,
  },
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 24,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.DARK,
    marginBottom: 2,
  },
  grid: {
    gap: 10,
  },
  gridTablet: {
    flexDirection: "row",
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.DARK,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    fontSize: 14,
    color: COLORS.DARK,
    backgroundColor: "#FBFDFE",
  },
  radioRow: {
    flexDirection: "row",
    gap: 10,
  },
  sexOption: {
    flex: 1,
    borderWidth: 2,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: COLORS.WHITE,
  },
  sexOptionActive: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: COLORS.PRIMARY_SOFT,
  },
  sexOptionText: {
    color: COLORS.DARK,
    fontWeight: "600",
    fontSize: 13,
  },
  sexOptionTextActive: {
    color: COLORS.PRIMARY,
  },
  summaryCard: {
    borderRadius: 14,
    backgroundColor: COLORS.PRIMARY_SOFT,
    padding: 12,
    gap: 8,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLabel: {
    color: COLORS.MUTED,
    fontSize: 12,
  },
  rowValue: {
    color: COLORS.DARK,
    fontWeight: "600",
    fontSize: 12,
  },
  noticeBox: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: COLORS.WARNING_SOFT,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(46,204,138,0.35)",
  },
  noticeText: {
    color: COLORS.SECONDARY,
    fontSize: 12,
    flex: 1,
    lineHeight: 17,
  },
  actionsRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  btn: {
    minHeight: 38,
    borderRadius: 999,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  btnOutline: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.WHITE,
  },
  btnOutlineText: {
    color: COLORS.DARK,
    fontSize: 13,
    fontWeight: "600",
  },
  btnGhost: {
    backgroundColor: "transparent",
  },
  btnGhostText: {
    color: COLORS.MUTED,
    fontSize: 13,
    fontWeight: "600",
  },
  btnPrimary: {
    backgroundColor: COLORS.PRIMARY,
  },
  btnPrimaryText: {
    color: COLORS.WHITE,
    fontSize: 13,
    fontWeight: "700",
  },
  footerText: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 12,
    color: COLORS.MUTED,
  },
  footerLink: {
    color: COLORS.PRIMARY,
    fontWeight: "700",
  },
});
