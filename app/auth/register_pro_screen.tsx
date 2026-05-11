import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    Alert,
    Animated,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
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

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  confirm: string;
  orderNumber: string;
  specialty: string;
  hospital: string;
  publicProfile: boolean;
};

const SPECIALTIES = [
  "Medecin generaliste",
  "Cardiologue",
  "Pediatre",
  "Radiologue",
  "Neurologue",
  "Gynecologue",
  "Dermatologue",
  "Ophtalmologue",
  "Technicien de laboratoire",
  "Technicien de radiologie",
];

const HOSPITALS = [
  "CHU Hubert K. Maga",
  "CNHU Cotonou",
  "CHD Atlantique",
  "CHD Oueme-Plateau",
  "Clinique Mahouna",
  "Clinique Bon Pasteur",
];

const STEPS: StepItem[] = [
  { label: "Identite", icon: "account-outline" },
  { label: "Compte", icon: "lock-outline" },
  { label: "Professionnel", icon: "stethoscope" },
  { label: "Confirmation", icon: "check-circle-outline" },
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
  ACCENT: "#F4A836",
  ACCENT_SOFT: "#FFF6E8",
};

const TOTAL_STEPS = STEPS.length;

export default function RegisterProScreen() {
  const router = useRouter();
  const { contentWidth, horizontalPadding, isTablet } = useResponsiveLayout();

  const [step, setStep] = useState(1);
  const [pickerType, setPickerType] = useState<"specialty" | "hospital" | null>(
    null,
  );
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    confirm: "",
    orderNumber: "",
    specialty: "",
    hospital: "",
    publicProfile: true,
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

  const pickerOptions = useMemo(() => {
    if (pickerType === "specialty") return SPECIALTIES;
    if (pickerType === "hospital") return HOSPITALS;
    return [];
  }, [pickerType]);

  const setField = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const next = () => {
    if (step === 1 && (!form.firstName || !form.lastName)) {
      Alert.alert("Champs requis", "Prenom et nom requis.");
      return;
    }

    if (step === 2 && (!form.email || !form.password)) {
      Alert.alert("Champs requis", "Email et mot de passe requis.");
      return;
    }

    if (step === 2 && form.password !== form.confirm) {
      Alert.alert("Erreur", "Mots de passe differents.");
      return;
    }

    if (
      step === 3 &&
      (!form.orderNumber || !form.specialty || !form.hospital)
    ) {
      Alert.alert(
        "Champs requis",
        "Tous les champs professionnels sont requis.",
      );
      return;
    }

    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const previous = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const submit = () => {
    Alert.alert(
      "Inscription soumise",
      "Votre dossier est en cours de validation par l'equipe MediCare BJ.",
      [{ text: "OK", onPress: () => router.replace("/auth/login_screen") }],
    );
  };

  const chooseOption = (value: string) => {
    if (pickerType === "specialty") setField("specialty", value);
    if (pickerType === "hospital") setField("hospital", value);
    setPickerType(null);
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
          { paddingHorizontal: horizontalPadding, paddingVertical: 20 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.inner, { width: contentWidth, maxWidth: 760 }]}>
          <View style={styles.header}>
            <View style={styles.logoWrap}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoCross}>✚</Text>
              </View>
              <Text style={styles.logoText}>MediCare BJ</Text>
            </View>

            <Text style={[styles.title, isTablet && styles.titleLarge]}>
              Inscription professionnel de sante
            </Text>
            <Text style={styles.subtitle}>
              Medecin, specialiste ou technicien.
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
                      outputRange: [20, 0],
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
                      placeholder="Kossi"
                    />
                    <Field
                      label="Nom *"
                      value={form.lastName}
                      onChange={(v) => setField("lastName", v)}
                      placeholder="Adoukonou"
                    />
                  </View>

                  <Field
                    label="Telephone"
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
                    label="Email professionnel *"
                    value={form.email}
                    onChange={(v) => setField("email", v)}
                    placeholder="dr.nom@hopital.bj"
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
                    label="Confirmer *"
                    value={form.confirm}
                    onChange={(v) => setField("confirm", v)}
                    placeholder="••••••••"
                    secureTextEntry
                  />
                </View>
              )}

              {step === 3 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>
                    Informations professionnelles
                  </Text>

                  <Field
                    label="N ordre professionnel *"
                    value={form.orderNumber}
                    onChange={(v) => setField("orderNumber", v)}
                    placeholder="BJ-MED-2025-XXXX"
                  />

                  <PickerField
                    label="Specialite *"
                    value={form.specialty}
                    placeholder="Choisir une specialite"
                    onPress={() => setPickerType("specialty")}
                  />

                  <PickerField
                    label="Hopital d'exercice *"
                    value={form.hospital}
                    placeholder="Choisir un etablissement"
                    onPress={() => setPickerType("hospital")}
                  />

                  <View style={styles.switchRow}>
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={styles.switchTitle}>Profil public</Text>
                      <Text style={styles.switchHint}>
                        Visible dans la recherche de medecins
                      </Text>
                    </View>
                    <Switch
                      value={form.publicProfile}
                      onValueChange={(v) => setField("publicProfile", v)}
                      thumbColor={
                        Platform.OS === "android" ? COLORS.WHITE : undefined
                      }
                      trackColor={{
                        false: "#D5DEE7",
                        true: "#8CC8DA",
                      }}
                    />
                  </View>
                </View>
              )}

              {step === 4 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Recapitulatif</Text>

                  <View style={styles.summaryCard}>
                    <Row
                      label="Nom"
                      value={`Dr. ${form.firstName} ${form.lastName}`.trim()}
                    />
                    <Row label="Email" value={form.email || "-"} />
                    <Row label="Specialite" value={form.specialty || "-"} />
                    <Row label="Hopital" value={form.hospital || "-"} />
                    <Row label="N ordre" value={form.orderNumber || "-"} />
                  </View>

                  <View style={styles.pendingBox}>
                    <MaterialCommunityIcons
                      name="clock-outline"
                      size={28}
                      color={COLORS.ACCENT}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.pendingTitle}>
                        En attente de validation
                      </Text>
                      <Text style={styles.pendingText}>
                        Votre dossier sera examine par l&apos;equipe MediCare BJ
                        sous 24-48h. Vous recevrez un email de confirmation.
                      </Text>
                    </View>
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
                  onPress={() => router.push("/auth/login_screen")}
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
                  <Text style={styles.btnPrimaryText}>Soumettre</Text>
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
            Vous etes patient ?{" "}
            <Text
              style={styles.footerLink}
              onPress={() => router.push("/auth/register_screen")}
            >
              Inscription patient
            </Text>
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={pickerType !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerType(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {pickerType === "specialty"
                ? "Choisir une specialite"
                : "Choisir un etablissement"}
            </Text>

            <ScrollView style={{ maxHeight: 300 }}>
              {pickerOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.modalOption}
                  onPress={() => chooseOption(option)}
                >
                  <Text style={styles.modalOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={[styles.btn, styles.btnOutline, { marginTop: 10 }]}
              onPress={() => setPickerType(null)}
            >
              <Text style={styles.btnOutlineText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
        autoCapitalize="none"
        keyboardType={keyboardType ?? "default"}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

function PickerField({
  label,
  value,
  placeholder,
  onPress,
}: {
  label: string;
  value: string;
  placeholder: string;
  onPress: () => void;
}) {
  return (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.pickerField}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <Text style={[styles.pickerText, !value && styles.pickerPlaceholder]}>
          {value || placeholder}
        </Text>
        <MaterialCommunityIcons
          name="chevron-down"
          size={18}
          color={COLORS.MUTED}
        />
      </TouchableOpacity>
    </View>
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
    justifyContent: "center",
    alignItems: "center",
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
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  logoCross: {
    color: COLORS.PRIMARY,
    fontSize: 16,
    fontWeight: "700",
  },
  logoText: {
    color: COLORS.PRIMARY,
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    fontSize: 24,
    color: COLORS.DARK,
    fontWeight: "700",
    textAlign: "center",
  },
  titleLarge: {
    fontSize: 26,
  },
  subtitle: {
    marginTop: 3,
    fontSize: 13,
    color: COLORS.MUTED,
    textAlign: "center",
  },
  stepperRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  stepperItemWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  stepNodeWrap: {
    alignItems: "center",
    minWidth: 58,
  },
  stepNode: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
  },
  stepLabelActive: {
    color: COLORS.PRIMARY,
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.BORDER,
    marginHorizontal: 4,
    marginBottom: 16,
    maxWidth: 88,
  },
  stepLineDone: {
    backgroundColor: COLORS.SECONDARY,
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: COLORS.BORDER,
    overflow: "hidden",
    marginBottom: 14,
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 999,
  },
  card: {
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
    padding: 18,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.DARK,
  },
  grid: {
    gap: 10,
  },
  gridTablet: {
    flexDirection: "row",
  },
  fieldLabel: {
    marginBottom: 6,
    color: COLORS.DARK,
    fontWeight: "600",
    fontSize: 13,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 11,
    color: COLORS.DARK,
    backgroundColor: "#FBFDFE",
    fontSize: 14,
  },
  pickerField: {
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    backgroundColor: "#FBFDFE",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pickerText: {
    color: COLORS.DARK,
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  pickerPlaceholder: {
    color: COLORS.MUTED,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.WHITE,
  },
  switchTitle: {
    color: COLORS.DARK,
    fontWeight: "600",
    fontSize: 13,
  },
  switchHint: {
    color: COLORS.MUTED,
    fontSize: 11,
    marginTop: 2,
  },
  summaryCard: {
    borderRadius: 12,
    backgroundColor: COLORS.PRIMARY_SOFT,
    padding: 12,
    gap: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  rowLabel: {
    color: COLORS.MUTED,
    fontSize: 13,
  },
  rowValue: {
    color: COLORS.DARK,
    fontWeight: "600",
    fontSize: 13,
    flexShrink: 1,
    textAlign: "right",
  },
  pendingBox: {
    flexDirection: "row",
    gap: 10,
    borderRadius: 12,
    backgroundColor: COLORS.ACCENT_SOFT,
    borderWidth: 1,
    borderColor: "rgba(244,168,54,0.35)",
    padding: 12,
  },
  pendingTitle: {
    color: "#A46A11",
    fontWeight: "700",
    fontSize: 13,
  },
  pendingText: {
    marginTop: 2,
    color: COLORS.MUTED,
    fontSize: 12,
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
    fontWeight: "600",
    fontSize: 13,
  },
  btnGhost: {
    backgroundColor: "transparent",
  },
  btnGhostText: {
    color: COLORS.MUTED,
    fontWeight: "600",
    fontSize: 13,
  },
  btnPrimary: {
    backgroundColor: COLORS.PRIMARY,
  },
  btnPrimaryText: {
    color: COLORS.WHITE,
    fontWeight: "700",
    fontSize: 13,
  },
  footerText: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 13,
    color: COLORS.MUTED,
  },
  footerLink: {
    color: COLORS.PRIMARY,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 16,
    backgroundColor: COLORS.WHITE,
    padding: 14,
  },
  modalTitle: {
    color: COLORS.DARK,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
  },
  modalOption: {
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  modalOptionText: {
    color: COLORS.DARK,
    fontSize: 14,
  },
});
