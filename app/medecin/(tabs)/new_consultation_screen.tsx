import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { PATIENTS } from "../../../src/data/mock";

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
  white: "#FFFFFF",
};

const TYPES = [
  "Consultation générale",
  "Suivi chronique",
  "Urgence",
  "Téléconsultation",
  "Bilan annuel",
];

function initialsOf(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function NouvelleConsultation() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();

  const [selectedPatient, setSelectedPatient] = useState(
    route.params?.patientId ?? PATIENTS[0].id,
  );
  const [tension, setTension] = useState("");
  const [temperature, setTemperature] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [reason, setReason] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [type, setType] = useState(TYPES[0]);

  const patient = PATIENTS.find((p) => p.id === selectedPatient)!;

  const handleSubmit = (includePrescrip: boolean) => {
    if (!reason.trim() || !diagnosis.trim()) {
      Alert.alert("Erreur", "Veuillez remplir le motif et le diagnostic.");
      return;
    }

    const msg = includePrescrip
      ? "Consultation enregistrée. Créer prescription ?"
      : "Consultation enregistrée uniquement.";

    Alert.alert("Succès", msg, [
      {
        text: "OK",
        onPress: () => navigation.goBack(),
      },
    ]);
  };

  const today = new Date().toLocaleDateString("fr-FR");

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
          <Text style={styles.headerTitle}>Nouvelle consultation</Text>
          <Text style={styles.headerSubtitle}>
            Enregistrez les informations de la consultation.
          </Text>
        </View>

        {/* Patient Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Patient</Text>

          <View style={styles.patientGrid}>
            {PATIENTS.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[
                  styles.patientCard,
                  selectedPatient === p.id && styles.patientCardActive,
                ]}
                onPress={() => setSelectedPatient(p.id)}
              >
                <View style={styles.patientAvatar}>
                  <Text style={styles.patientAvatarText}>
                    {initialsOf(`${p.firstName} ${p.lastName}`)}
                  </Text>
                </View>
                <View style={styles.patientCardContent}>
                  <Text
                    style={[
                      styles.patientCardName,
                      selectedPatient === p.id && styles.patientCardNameActive,
                    ]}
                    numberOfLines={1}
                  >
                    {p.firstName} {p.lastName}
                  </Text>
                  <Text style={styles.patientCardGroup}>{p.bloodGroup}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Vital Signs */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <MaterialCommunityIcons
              name="heart-pulse"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Constantes vitales</Text>
          </View>

          <View style={styles.formGrid}>
            <VitalField
              label="Tension artérielle"
              placeholder="ex. 12/8"
              value={tension}
              onChange={setTension}
              icon="heart"
            />
            <VitalField
              label="Température (°C)"
              placeholder="ex. 37.2"
              value={temperature}
              onChange={setTemperature}
              icon="thermometer"
            />
            <VitalField
              label="Poids (kg)"
              placeholder="ex. 65"
              value={weight}
              onChange={setWeight}
              icon="weight"
            />
            <VitalField
              label="Taille (cm)"
              placeholder="ex. 168"
              value={height}
              onChange={setHeight}
              icon="human"
            />
          </View>
        </View>

        {/* Reason & Diagnosis */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Motif & diagnostic</Text>

          <View style={styles.formGroup}>
            <Text style={styles.fieldLabel}>Motif de consultation *</Text>
            <TextInput
              style={[styles.textInput, styles.textAreaInput]}
              placeholder="Décrivez le motif de la consultation…"
              placeholderTextColor={COLORS.muted}
              value={reason}
              onChangeText={setReason}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.fieldLabel}>Diagnostic *</Text>
            <TextInput
              style={[styles.textInput, styles.textAreaInput]}
              placeholder="Diagnostic établi…"
              placeholderTextColor={COLORS.muted}
              value={diagnosis}
              onChangeText={setDiagnosis}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.fieldLabel}>Observations & notes</Text>
            <TextInput
              style={[styles.textInput, styles.textAreaInput]}
              placeholder="Notes complémentaires, recommandations…"
              placeholderTextColor={COLORS.muted}
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Consultation Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Type de consultation</Text>

          <View style={styles.typeGrid}>
            {TYPES.map((t) => (
              <TouchableOpacity
                key={t}
                style={[
                  styles.typeButton,
                  type === t && styles.typeButtonActive,
                ]}
                onPress={() => setType(t)}
              >
                <Text
                  style={[
                    styles.typeButtonText,
                    type === t && styles.typeButtonTextActive,
                  ]}
                  numberOfLines={2}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Résumé</Text>

          <View style={styles.summaryRows}>
            <SummaryRow
              label="Patient"
              value={`${patient.firstName} ${patient.lastName}`}
            />
            <SummaryRow label="Date" value={today} />
            <SummaryRow label="Type" value={type} />
            {tension && <SummaryRow label="Tension" value={tension} />}
            {temperature && (
              <SummaryRow label="Température" value={`${temperature}°C`} />
            )}
            {weight && <SummaryRow label="Poids" value={`${weight} kg`} />}
          </View>

          <View style={styles.summaryButtons}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => handleSubmit(true)}
            >
              <Text style={styles.primaryButtonText}>
                Enregistrer et créer prescription
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => handleSubmit(false)}
            >
              <Text style={styles.secondaryButtonText}>
                Enregistrer uniquement
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function VitalField({
  label,
  placeholder,
  value,
  onChange,
  icon,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (text: string) => void;
  icon: string;
}) {
  return (
    <View style={styles.formGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputWithIcon}>
        <MaterialCommunityIcons
          name={icon as any}
          size={16}
          color={COLORS.muted}
          style={styles.inputIcon}
        />
        <TextInput
          style={styles.textInput}
          placeholder={placeholder}
          placeholderTextColor={COLORS.muted}
          value={value}
          onChangeText={onChange}
        />
      </View>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryRowLabel}>{label}</Text>
      <Text style={styles.summaryRowValue}>{value}</Text>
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
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },

  patientGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12,
  },
  patientCard: {
    flex: 1,
    minWidth: "30%",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  patientCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  patientAvatar: {
    height: 32,
    width: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  patientAvatarText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
  },
  patientCardContent: {
    flex: 1,
    minWidth: 0,
  },
  patientCardName: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },
  patientCardNameActive: {
    color: COLORS.primary,
  },
  patientCardGroup: {
    marginTop: 1,
    fontSize: 10,
    color: COLORS.muted,
  },

  formGrid: {
    gap: 12,
    marginTop: 12,
  },
  formGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 10,
  },
  inputIcon: {
    marginRight: 4,
  },
  textInput: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: COLORS.text,
  },
  textAreaInput: {
    height: 110,
    paddingVertical: 10,
  },

  typeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  typeButton: {
    flex: 1,
    minWidth: "45%",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  typeButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  typeButtonText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
  },
  typeButtonTextActive: {
    color: COLORS.primary,
  },

  summaryCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 16,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 12,
  },
  summaryRows: {
    gap: 8,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryRowLabel: {
    fontSize: 12,
    color: COLORS.muted,
  },
  summaryRowValue: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },

  summaryButtons: {
    gap: 8,
  },
  primaryButton: {
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.white,
  },
  secondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },
});
