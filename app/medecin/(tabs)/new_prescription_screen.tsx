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
  destructive: "#E74C3C",
};

const FORMS = [
  "Comprimé",
  "Gélule",
  "Sirop",
  "Injection",
  "Pommade",
  "Suppositoire",
  "Ampoule",
];
const FREQUENCIES = [
  "1 fois/jour",
  "2 fois/jour",
  "3 fois/jour",
  "Si douleur",
  "1 fois/semaine",
  "1 fois/mois",
];
const DURATIONS = [
  "3 jours",
  "5 jours",
  "7 jours",
  "10 jours",
  "14 jours",
  "30 jours",
  "3 mois",
  "6 mois",
];

interface Med {
  id: string;
  name: string;
  dosage: string;
  form: string;
  frequency: string;
  duration: string;
}

function initialsOf(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function DropdownPicker({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.fieldWrapper}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setOpen(!open)}
      >
        <Text style={styles.dropdownValue}>{value}</Text>
        <MaterialCommunityIcons
          name={open ? "chevron-up" : "chevron-down"}
          size={16}
          color={COLORS.muted}
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.dropdownMenu}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.dropdownItem,
                value === option && styles.dropdownItemActive,
              ]}
              onPress={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              <Text
                style={[
                  styles.dropdownItemText,
                  value === option && styles.dropdownItemTextActive,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default function NouvellePrescription() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();

  const [selectedPatient, setSelectedPatient] = useState(
    route.params?.patientId ?? PATIENTS[0].id,
  );
  const [meds, setMeds] = useState<Med[]>([]);
  const [instructions, setInstructions] = useState("");
  const [newMed, setNewMed] = useState<Omit<Med, "id">>({
    name: "",
    dosage: "",
    form: "Comprimé",
    frequency: "1 fois/jour",
    duration: "7 jours",
  });

  const patient = PATIENTS.find((p) => p.id === selectedPatient)!;

  const handleAddMed = () => {
    if (!newMed.name.trim() || !newMed.dosage.trim()) {
      Alert.alert("Erreur", "Nom et dosage requis.");
      return;
    }

    setMeds((m) => [...m, { ...newMed, id: `med-${Date.now()}` }]);
    setNewMed({
      name: "",
      dosage: "",
      form: "Comprimé",
      frequency: "1 fois/jour",
      duration: "7 jours",
    });
  };

  const handleRemoveMed = (id: string) => {
    setMeds((m) => m.filter((x) => x.id !== id));
  };

  const handleSubmit = () => {
    if (meds.length === 0) {
      Alert.alert("Erreur", "Ajoutez au moins un médicament.");
      return;
    }

    Alert.alert(
      "Succès",
      `Prescription envoyée au patient (${meds.length} médicament${meds.length > 1 ? "s" : ""})`,
    );
    navigation.goBack();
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
          <Text style={styles.headerTitle}>Nouvelle prescription</Text>
          <Text style={styles.headerSubtitle}>
            Rédigez et envoyez une ordonnance au patient.
          </Text>
        </View>

        {/* Patient Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Patient</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.patientList}
          >
            {PATIENTS.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[
                  styles.patientButton,
                  selectedPatient === p.id && styles.patientButtonActive,
                ]}
                onPress={() => setSelectedPatient(p.id)}
              >
                <View style={styles.patientAvatar}>
                  <Text style={styles.patientAvatarText}>
                    {initialsOf(`${p.firstName} ${p.lastName}`)}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.patientButtonText,
                    selectedPatient === p.id && styles.patientButtonTextActive,
                  ]}
                  numberOfLines={1}
                >
                  {p.firstName} {p.lastName}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Add Medication Form */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <MaterialCommunityIcons
              name="pill"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.sectionTitle}>Ajouter un médicament</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.fieldLabel}>Nom du médicament *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="ex. Amlodipine 5mg"
              placeholderTextColor={COLORS.muted}
              value={newMed.name}
              onChangeText={(text) => setNewMed({ ...newMed, name: text })}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.fieldLabel}>Dosage *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="ex. 1 comprimé"
              placeholderTextColor={COLORS.muted}
              value={newMed.dosage}
              onChangeText={(text) => setNewMed({ ...newMed, dosage: text })}
            />
          </View>

          <View style={styles.formRow}>
            <View style={styles.formRowItem}>
              <DropdownPicker
                label="Forme"
                value={newMed.form}
                options={FORMS}
                onChange={(v) => setNewMed({ ...newMed, form: v })}
              />
            </View>
            <View style={styles.formRowItem}>
              <DropdownPicker
                label="Fréquence"
                value={newMed.frequency}
                options={FREQUENCIES}
                onChange={(v) => setNewMed({ ...newMed, frequency: v })}
              />
            </View>
            <View style={styles.formRowItem}>
              <DropdownPicker
                label="Durée"
                value={newMed.duration}
                options={DURATIONS}
                onChange={(v) => setNewMed({ ...newMed, duration: v })}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddMed}>
            <MaterialCommunityIcons
              name="plus"
              size={16}
              color={COLORS.white}
              style={{ marginRight: 6 }}
            />
            <Text style={styles.addButtonText}>Ajouter</Text>
          </TouchableOpacity>
        </View>

        {/* Medications List */}
        {meds.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Médicaments ({meds.length})</Text>

            <View style={styles.medsList}>
              {meds.map((m) => (
                <View key={m.id} style={styles.medCard}>
                  <View style={styles.medContent}>
                    <MaterialCommunityIcons
                      name="pill"
                      size={16}
                      color={COLORS.primary}
                      style={{ marginRight: 8 }}
                    />
                    <View style={styles.medInfo}>
                      <Text style={styles.medName}>{m.name}</Text>
                      <Text style={styles.medDetails}>
                        {m.dosage} · {m.form} · {m.frequency} · {m.duration}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveMed(m.id)}
                  >
                    <MaterialCommunityIcons
                      name="trash-can-outline"
                      size={16}
                      color={COLORS.destructive}
                    />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.fieldLabel}>Instructions générales</Text>
          <TextInput
            style={[styles.textInput, styles.textAreaInput]}
            placeholder="Conseils, précautions, mode de prise…"
            placeholderTextColor={COLORS.muted}
            value={instructions}
            onChangeText={setInstructions}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* Preview Card */}
        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <MaterialCommunityIcons
              name="file-document-outline"
              size={18}
              color={COLORS.primary}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.previewTitle}>Aperçu de l&apos;ordonnance</Text>
          </View>

          <Text style={styles.previewMeta}>MediCare BJ · {today}</Text>
          <Text style={styles.previewPatient}>
            {patient.firstName} {patient.lastName}
          </Text>

          <View style={styles.previewContent}>
            {meds.length === 0 ? (
              <Text style={styles.previewEmpty}>Aucun médicament ajouté</Text>
            ) : (
              <View>
                {meds.map((m, i) => (
                  <View key={m.id} style={styles.previewMed}>
                    <Text style={styles.previewMedNumber}>{i + 1}.</Text>
                    <View>
                      <Text style={styles.previewMedName}>{m.name}</Text>
                      <Text style={styles.previewMedDose}>
                        {m.dosage} — {m.frequency} — {m.duration}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {instructions && (
              <View style={styles.previewInstructions}>
                <Text style={styles.previewInstructionsLabel}>
                  Instructions :
                </Text>
                <Text style={styles.previewInstructionsText}>
                  {instructions}
                </Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[
              styles.submitButton,
              meds.length === 0 && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={meds.length === 0}
          >
            <Text style={styles.submitButtonText}>
              Valider et envoyer au patient
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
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

  patientList: {
    marginTop: 10,
    flexGrow: 0,
  },
  patientButton: {
    marginRight: 10,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  patientButtonActive: {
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
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
  },
  patientButtonText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.text,
    maxWidth: 80,
  },
  patientButtonTextActive: {
    color: COLORS.primary,
    fontWeight: "700",
  },

  formGroup: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  textInput: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.text,
  },
  textAreaInput: {
    paddingTop: 10,
    minHeight: 100,
    textAlignVertical: "top",
  },

  formRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  formRowItem: {
    flex: 1,
  },

  fieldWrapper: {
    gap: 6,
  },
  dropdownButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownValue: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "500",
  },
  dropdownMenu: {
    marginTop: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    overflow: "hidden",
    zIndex: 10,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  dropdownItemActive: {
    backgroundColor: COLORS.primarySoft,
  },
  dropdownItemText: {
    fontSize: 13,
    color: COLORS.text,
  },
  dropdownItemTextActive: {
    color: COLORS.primary,
    fontWeight: "700",
  },

  addButton: {
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.white,
  },

  medsList: {
    gap: 10,
    marginTop: 12,
  },
  medCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  medContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },
  medDetails: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.muted,
  },
  removeButton: {
    padding: 6,
    marginLeft: 8,
  },

  previewCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    overflow: "hidden",
    marginBottom: 16,
  },
  previewHeader: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
  previewMeta: {
    paddingHorizontal: 16,
    paddingTop: 12,
    fontSize: 11,
    color: COLORS.muted,
  },
  previewPatient: {
    paddingHorizontal: 16,
    marginTop: 2,
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },

  previewContent: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  previewEmpty: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: "center",
    paddingVertical: 16,
  },
  previewMed: {
    marginBottom: 12,
    flexDirection: "row",
    gap: 8,
  },
  previewMedNumber: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.primary,
  },
  previewMedName: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },
  previewMedDose: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.muted,
  },

  previewInstructions: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    borderRadius: 8,
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  previewInstructionsLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.text,
  },
  previewInstructionsText: {
    marginTop: 4,
    fontSize: 11,
    color: COLORS.muted,
    lineHeight: 16,
  },

  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 12,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.white,
  },
});
