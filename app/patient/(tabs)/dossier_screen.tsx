import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeScreen } from "../../../components/SafeScreen";

type Sex = "F" | "M";

type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  sex: Sex;
  address: string;
  bloodGroup: string;
  height: number;
  weight: number;
  allergies: string[];
  chronicConditions: string[];
};

type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
};

type Consultation = {
  id: string;
  patientId: string;
  doctorId: string;
  hospital: string;
  date: string;
  reason: string;
  diagnosis: string;
  notes?: string;
  vitals: {
    tension: string;
    temperature: number;
    weight: number;
  };
};

type Medication = {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
};

type Prescription = {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  status: "active" | "terminee";
  medications: Medication[];
  instructions: string;
};

type Analysis = {
  id: string;
  patientId: string;
  date: string;
  type: string;
  laboratory: string;
  status: "disponible" | "en_attente";
};

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  accent: "#F4A836",
  info: "#3B82F6",
  success: "#27AE60",
  danger: "#E74C3C",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
};

const PATIENT_ID = "p1";

const PATIENTS: Patient[] = [
  {
    id: "p1",
    firstName: "Jean",
    lastName: "Dossou",
    birthDate: "1991-05-18",
    sex: "M",
    address: "Cotonou, Benin",
    bloodGroup: "O+",
    height: 176,
    weight: 74,
    allergies: ["Penicilline"],
    chronicConditions: ["Hypertension legere"],
  },
];

const DOCTORS: Doctor[] = [
  {
    id: "d1",
    firstName: "Aminata",
    lastName: "Houndekon",
    specialty: "Medecine generale",
  },
  {
    id: "d2",
    firstName: "Koffi",
    lastName: "Dossou-Yovo",
    specialty: "Cardiologie",
  },
];

const CONSULTATIONS: Consultation[] = [
  {
    id: "c1",
    patientId: "p1",
    doctorId: "d1",
    hospital: "Clinique Mahouna",
    date: "2026-04-20T10:00:00.000Z",
    reason: "Fatigue persistante",
    diagnosis: "Syndrome viral simple",
    vitals: { tension: "12/8", temperature: 37.2, weight: 74 },
    notes: "Repos, hydratation, controle sous 7 jours.",
  },
  {
    id: "c2",
    patientId: "p1",
    doctorId: "d2",
    hospital: "CHU HKM",
    date: "2026-03-14T08:30:00.000Z",
    reason: "Palpitations",
    diagnosis: "Trouble mineur du rythme",
    vitals: { tension: "13/8", temperature: 36.9, weight: 73 },
  },
];

const PRESCRIPTIONS: Prescription[] = [
  {
    id: "rx1",
    patientId: "p1",
    doctorId: "d1",
    date: "2026-04-20T10:10:00.000Z",
    status: "active",
    medications: [
      {
        name: "Paracetamol",
        dosage: "1g",
        frequency: "3x/j",
        duration: "5 jours",
      },
      {
        name: "Vitamine C",
        dosage: "500mg",
        frequency: "1x/j",
        duration: "10 jours",
      },
    ],
    instructions: "Prendre apres les repas.",
  },
  {
    id: "rx2",
    patientId: "p1",
    doctorId: "d2",
    date: "2026-03-14T08:40:00.000Z",
    status: "terminee",
    medications: [
      {
        name: "Amlodipine",
        dosage: "5mg",
        frequency: "1x/j",
        duration: "30 jours",
      },
    ],
    instructions: "Controle tensionnel hebdomadaire.",
  },
];

const ANALYSES: Analysis[] = [
  {
    id: "an1",
    patientId: "p1",
    date: "2026-04-22T09:00:00.000Z",
    type: "NFS",
    laboratory: "Laboclinic Cotonou",
    status: "disponible",
  },
  {
    id: "an2",
    patientId: "p1",
    date: "2026-04-25T09:00:00.000Z",
    type: "Glycemie a jeun",
    laboratory: "CHU HKM",
    status: "en_attente",
  },
];

const WEIGHT_HISTORY = [
  { date: "Jan", value: 77 },
  { date: "Fev", value: 76 },
  { date: "Mar", value: 75 },
  { date: "Avr", value: 74 },
];

const calcAge = (birthDate: string) => {
  const birth = new Date(birthDate);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;
  return age;
};

const getDoctor = (id: string) => DOCTORS.find((d) => d.id === id);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function MonDossierScreen() {
  const scrollRef = useRef<ScrollView>(null);

  const patient = PATIENTS.find((p) => p.id === PATIENT_ID)!;
  const consultations = CONSULTATIONS.filter((c) => c.patientId === PATIENT_ID);
  const prescriptions = PRESCRIPTIONS.filter((p) => p.patientId === PATIENT_ID);
  const analyses = ANALYSES.filter((a) => a.patientId === PATIENT_ID);

  const bmi = useMemo(
    () => (patient.weight / Math.pow(patient.height / 100, 2)).toFixed(1),
    [patient.height, patient.weight],
  );

  const [activeTab, setActiveTab] = useState<
    "resume" | "consultations" | "prescriptions" | "analyses" | "antecedents"
  >("resume");
  const [doctorFilter, setDoctorFilter] = useState("all");

  const [consultModal, setConsultModal] = useState<Consultation | null>(null);
  const [rxModal, setRxModal] = useState<Prescription | null>(null);
  const [analyseModal, setAnalyseModal] = useState<Analysis | null>(null);

  const [editedConditions, setEditedConditions] = useState(
    patient.chronicConditions.join(", "),
  );
  const [editedAllergies, setEditedAllergies] = useState(
    patient.allergies.join(", "),
  );
  const [specialSituation, setSpecialSituation] = useState("Aucune");

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, [activeTab]);

  const downloadPrescription = () => {
    Alert.alert("Telechargement", "Ordonnance telechargee (simulation).");
  };

  return (
    <>
      <SafeScreen style={styles.screen} scroll={false}>
        <ScrollView
          ref={scrollRef}
          style={styles.screenScroll}
          contentContainerStyle={styles.screenContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.pageTitle}>Mon dossier medical</Text>
          <Text style={styles.pageSubtitle}>
            Toutes vos informations de sante en un seul endroit.
          </Text>

          <View style={styles.patientHeader}>
            <View style={styles.avatarXL}>
              <Text style={styles.avatarXLText}>
                {patient.firstName[0]}
                {patient.lastName[0]}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.patientName}>
                {patient.firstName} {patient.lastName}
              </Text>
              <Text style={styles.patientMeta}>
                {calcAge(patient.birthDate)} ans -{" "}
                {patient.sex === "F" ? "Femme" : "Homme"} - {patient.address}
              </Text>

              <View style={styles.badgesRow}>
                <Tag icon="water" text={patient.bloodGroup} danger />
                <Tag text={`N dossier: MCB-${patient.id.toUpperCase()}-2026`} />
                {patient.allergies.length > 0 && (
                  <Tag
                    text={`${patient.allergies.length} allergie(s)`}
                    warning
                  />
                )}
              </View>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabsRow}
          >
            <TabButton
              label="Resume"
              active={activeTab === "resume"}
              onPress={() => setActiveTab("resume")}
            />
            <TabButton
              label="Consultations"
              active={activeTab === "consultations"}
              onPress={() => setActiveTab("consultations")}
            />
            <TabButton
              label="Prescriptions"
              active={activeTab === "prescriptions"}
              onPress={() => setActiveTab("prescriptions")}
            />
            <TabButton
              label="Analyses"
              active={activeTab === "analyses"}
              onPress={() => setActiveTab("analyses")}
            />
            <TabButton
              label="Antecedents"
              active={activeTab === "antecedents"}
              onPress={() => setActiveTab("antecedents")}
            />
          </ScrollView>

          {activeTab === "resume" && (
            <View style={styles.tabBlock}>
              <View style={styles.metricsGrid}>
                <Metric
                  icon="human-male-height"
                  label="Taille"
                  value={`${patient.height} cm`}
                />
                <Metric
                  icon="weight-kilogram"
                  label="Poids"
                  value={`${patient.weight} kg`}
                />
                <Metric icon="chart-line" label="IMC" value={bmi} />
                <Metric
                  icon="water"
                  label="Groupe"
                  value={patient.bloodGroup}
                />
              </View>

              <View style={styles.card}>
                <Text style={styles.cardTitle}>Evolution du poids (kg)</Text>
                <View style={styles.chartWrap}>
                  {WEIGHT_HISTORY.map((p) => {
                    const h = Math.max(25, (p.value - 70) * 14);
                    return (
                      <View key={p.date} style={styles.barCol}>
                        <View style={[styles.bar, { height: h }]} />
                        <Text style={styles.barValue}>{p.value}</Text>
                        <Text style={styles.barLabel}>{p.date}</Text>
                      </View>
                    );
                  })}
                </View>
              </View>

              <View style={styles.card}>
                <Text style={styles.cardTitle}>Allergies et antecedents</Text>

                <Text style={styles.subLabel}>Allergies</Text>
                {patient.allergies.length === 0 ? (
                  <Text style={styles.emptyText}>Aucune connue</Text>
                ) : (
                  <View style={styles.badgesRow}>
                    {patient.allergies.map((a) => (
                      <Tag key={a} text={a} danger />
                    ))}
                  </View>
                )}

                <Text style={[styles.subLabel, { marginTop: 12 }]}>
                  Maladies chroniques
                </Text>
                {patient.chronicConditions.length === 0 ? (
                  <Text style={styles.emptyText}>Aucune</Text>
                ) : (
                  <View style={styles.badgesRow}>
                    {patient.chronicConditions.map((c) => (
                      <Tag key={c} text={c} warning />
                    ))}
                  </View>
                )}
              </View>
            </View>
          )}

          {activeTab === "consultations" && (
            <View style={styles.tabBlock}>
              <Text style={styles.helperText}>
                {consultations.length} consultation(s)
              </Text>

              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterRow}>
                  <FilterChip
                    label="Tous"
                    active={doctorFilter === "all"}
                    onPress={() => setDoctorFilter("all")}
                  />
                  {DOCTORS.map((d) => (
                    <FilterChip
                      key={d.id}
                      label={`Dr. ${d.lastName}`}
                      active={doctorFilter === d.id}
                      onPress={() => setDoctorFilter(d.id)}
                    />
                  ))}
                </View>
              </ScrollView>

              {consultations
                .filter(
                  (c) => doctorFilter === "all" || c.doctorId === doctorFilter,
                )
                .map((c) => {
                  const d = getDoctor(c.doctorId)!;
                  return (
                    <View key={c.id} style={styles.card}>
                      <View style={styles.rowBetween}>
                        <View style={{ flex: 1, paddingRight: 8 }}>
                          <Text style={styles.smallMuted}>
                            {formatDate(c.date)}
                          </Text>
                          <Text style={styles.itemTitle}>{c.diagnosis}</Text>
                          <Text style={styles.itemSub}>
                            Dr. {d.firstName} {d.lastName} - {c.hospital}
                          </Text>
                          <Text style={styles.itemSub}>Motif: {c.reason}</Text>
                        </View>

                        <TouchableOpacity
                          style={styles.outlineBtn}
                          onPress={() => setConsultModal(c)}
                        >
                          <MaterialCommunityIcons
                            name="eye-outline"
                            size={15}
                            color={COLORS.text}
                          />
                          <Text style={styles.outlineBtnText}>Details</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
            </View>
          )}

          {activeTab === "prescriptions" && (
            <View style={styles.tabBlock}>
              {prescriptions.map((p) => {
                const d = getDoctor(p.doctorId)!;
                return (
                  <View key={p.id} style={styles.card}>
                    <View style={styles.rowBetween}>
                      <View style={{ flex: 1, paddingRight: 8 }}>
                        <Text style={styles.smallMuted}>
                          {formatDate(p.date)}
                        </Text>
                        <Text style={styles.itemTitle}>Dr. {d.lastName}</Text>
                        <Text style={styles.itemSub}>
                          {p.medications.length} medicament(s)
                        </Text>
                      </View>

                      <StatusPill status={p.status} />
                    </View>

                    <View style={[styles.row, { marginTop: 10 }]}>
                      <TouchableOpacity
                        style={styles.ghostBtn}
                        onPress={() => setRxModal(p)}
                      >
                        <MaterialCommunityIcons
                          name="eye-outline"
                          size={15}
                          color={COLORS.primary}
                        />
                        <Text style={styles.ghostBtnText}>Voir</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.ghostBtn}
                        onPress={downloadPrescription}
                      >
                        <MaterialCommunityIcons
                          name="download"
                          size={15}
                          color={COLORS.primary}
                        />
                        <Text style={styles.ghostBtnText}>PDF</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </View>
          )}

          {activeTab === "analyses" && (
            <View style={styles.tabBlock}>
              {analyses.map((a) => (
                <View key={a.id} style={styles.card}>
                  <View style={styles.rowBetween}>
                    <View style={{ flex: 1, paddingRight: 8 }}>
                      <Text style={styles.itemTitle}>{a.type}</Text>
                      <Text style={styles.itemSub}>
                        {a.laboratory} - {formatDate(a.date)}
                      </Text>
                    </View>

                    <StatusPill status={a.status} />
                  </View>

                  {a.status === "disponible" && (
                    <TouchableOpacity
                      style={[styles.outlineBtn, { marginTop: 10 }]}
                      onPress={() => setAnalyseModal(a)}
                    >
                      <MaterialCommunityIcons
                        name="eye-outline"
                        size={15}
                        color={COLORS.text}
                      />
                      <Text style={styles.outlineBtnText}>Voir resultats</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
          )}

          {activeTab === "antecedents" && (
            <View style={styles.tabBlock}>
              <View style={styles.card}>
                <Text style={styles.inputLabel}>Antecedents medicaux</Text>
                <TextInput
                  style={styles.inputArea}
                  value={editedConditions}
                  onChangeText={setEditedConditions}
                  multiline
                />

                <Text style={styles.inputLabel}>Allergies connues</Text>
                <TextInput
                  style={styles.inputArea}
                  value={editedAllergies}
                  onChangeText={setEditedAllergies}
                  multiline
                />

                <Text style={styles.inputLabel}>
                  Handicap / situation particuliere
                </Text>
                <TextInput
                  style={styles.input}
                  value={specialSituation}
                  onChangeText={setSpecialSituation}
                />

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() =>
                    Alert.alert("Enregistre", "Antecedents enregistres.")
                  }
                >
                  <Text style={styles.primaryBtnText}>
                    Enregistrer les modifications
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>
      </SafeScreen>

      <Modal
        visible={!!consultModal}
        transparent
        animationType="fade"
        onRequestClose={() => setConsultModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <ModalHeader
              title="Details de la consultation"
              onClose={() => setConsultModal(null)}
            />
            {consultModal && (
              <ScrollView>
                <View style={styles.infoGrid}>
                  <InfoRow label="Date" value={formatDate(consultModal.date)} />
                  <InfoRow
                    label="Medecin"
                    value={`Dr. ${getDoctor(consultModal.doctorId)?.firstName} ${getDoctor(consultModal.doctorId)?.lastName}`}
                  />
                  <InfoRow
                    label="Specialite"
                    value={getDoctor(consultModal.doctorId)?.specialty ?? "-"}
                  />
                  <InfoRow label="Hopital" value={consultModal.hospital} />
                </View>

                <View style={styles.block}>
                  <Text style={styles.blockLabel}>Motif</Text>
                  <Text style={styles.blockText}>{consultModal.reason}</Text>
                </View>

                <View style={styles.block}>
                  <Text style={styles.blockLabel}>Diagnostic</Text>
                  <Text
                    style={[
                      styles.blockText,
                      { color: COLORS.primary, fontWeight: "700" },
                    ]}
                  >
                    {consultModal.diagnosis}
                  </Text>
                </View>

                <Text style={styles.blockLabel}>Constantes vitales</Text>
                <View style={styles.vitalsGrid}>
                  <Vital label="Tension" value={consultModal.vitals.tension} />
                  <Vital
                    label="Temperature"
                    value={`${consultModal.vitals.temperature} C`}
                  />
                  <Vital
                    label="Poids"
                    value={`${consultModal.vitals.weight} kg`}
                  />
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <Modal
        visible={!!rxModal}
        transparent
        animationType="fade"
        onRequestClose={() => setRxModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <ModalHeader
              title="Ordonnance medicale"
              onClose={() => setRxModal(null)}
            />
            {rxModal && (
              <ScrollView>
                <View style={styles.infoGrid}>
                  <InfoRow
                    label="Prescrit par"
                    value={`Dr. ${getDoctor(rxModal.doctorId)?.firstName} ${getDoctor(rxModal.doctorId)?.lastName}`}
                  />
                  <InfoRow label="Date" value={formatDate(rxModal.date)} />
                </View>

                <Text style={styles.blockLabel}>Medicaments prescrits</Text>
                {rxModal.medications.map((m, i) => (
                  <View key={`${m.name}-${i}`} style={styles.medItem}>
                    <Text style={styles.medIndex}>{i + 1}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.medName}>{m.name}</Text>
                      <Text style={styles.medMeta}>
                        {m.dosage} - {m.frequency} - {m.duration}
                      </Text>
                    </View>
                  </View>
                ))}

                <View style={styles.block}>
                  <Text style={styles.blockLabel}>Instructions</Text>
                  <Text style={styles.blockText}>{rxModal.instructions}</Text>
                </View>

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={downloadPrescription}
                >
                  <Text style={styles.primaryBtnText}>Telecharger le PDF</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      <Modal
        visible={!!analyseModal}
        transparent
        animationType="fade"
        onRequestClose={() => setAnalyseModal(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <ModalHeader
              title="Resultats d'analyse"
              onClose={() => setAnalyseModal(null)}
            />
            {analyseModal && (
              <ScrollView>
                <View style={styles.block}>
                  <Text style={styles.itemTitle}>{analyseModal.type}</Text>
                  <Text style={styles.itemSub}>
                    {analyseModal.laboratory} - {formatDate(analyseModal.date)}
                  </Text>
                </View>

                <ResultRow
                  label="Hemoglobine"
                  value="12,8 g/dL"
                  range="12-16 g/dL"
                  normal
                />
                <ResultRow
                  label="Globules blancs"
                  value="6 200 /mm3"
                  range="4 000-10 000 /mm3"
                  normal
                />
                <ResultRow
                  label="Plaquettes"
                  value="245 000 /mm3"
                  range="150 000-400 000 /mm3"
                  normal
                />

                <View style={styles.successBox}>
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={15}
                    color={COLORS.success}
                  />
                  <Text style={styles.successText}>
                    Resultats dans les normes - aucune anomalie detectee.
                  </Text>
                </View>

                <TouchableOpacity
                  style={[
                    styles.outlineBtn,
                    { alignSelf: "stretch", marginTop: 10 },
                  ]}
                  onPress={() =>
                    Alert.alert(
                      "Telechargement",
                      "Rapport telecharge (simulation).",
                    )
                  }
                >
                  <MaterialCommunityIcons
                    name="download"
                    size={15}
                    color={COLORS.text}
                  />
                  <Text style={styles.outlineBtnText}>
                    Telecharger le rapport
                  </Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </>
  );
}

function ModalHeader({
  title,
  onClose,
}: {
  title: string;
  onClose: () => void;
}) {
  return (
    <View style={styles.modalHeader}>
      <Text style={styles.modalTitle}>{title}</Text>
      <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
        <MaterialCommunityIcons name="close" size={18} color={COLORS.text} />
      </TouchableOpacity>
    </View>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.tabBtn, active && styles.tabBtnActive]}
      onPress={onPress}
    >
      <Text style={[styles.tabBtnText, active && styles.tabBtnTextActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function Tag({
  text,
  icon,
  danger,
  warning,
}: {
  text: string;
  icon?: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  danger?: boolean;
  warning?: boolean;
}) {
  return (
    <View
      style={[
        styles.tag,
        danger && styles.tagDanger,
        warning && styles.tagWarning,
      ]}
    >
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={12}
          color={
            danger ? COLORS.danger : warning ? COLORS.accent : COLORS.primary
          }
        />
      )}
      <Text
        style={[
          styles.tagText,
          danger && { color: COLORS.danger },
          warning && { color: "#A56A08" },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  label: string;
  value: string;
}) {
  return (
    <View style={styles.metricCard}>
      <MaterialCommunityIcons name={icon} size={18} color={COLORS.primary} />
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.filterChip, active && styles.filterChipActive]}
      onPress={onPress}
    >
      <Text
        style={[styles.filterChipText, active && styles.filterChipTextActive]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function StatusPill({ status }: { status: string }) {
  const isPositive = status === "active" || status === "disponible";
  return (
    <View
      style={[
        styles.statusPill,
        isPositive ? styles.statusGood : styles.statusPending,
      ]}
    >
      <Text
        style={[
          styles.statusPillText,
          { color: isPositive ? COLORS.success : COLORS.muted },
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoCell}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function Vital({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.vitalCard}>
      <Text style={styles.vitalLabel}>{label}</Text>
      <Text style={styles.vitalValue}>{value}</Text>
    </View>
  );
}

function ResultRow({
  label,
  value,
  range,
  normal,
}: {
  label: string;
  value: string;
  range: string;
  normal: boolean;
}) {
  return (
    <View style={styles.resultRow}>
      <View style={{ flex: 1, paddingRight: 6 }}>
        <Text style={styles.resultLabel}>{label}</Text>
        <Text style={styles.resultRange}>Norme: {range}</Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.resultValue}>{value}</Text>
        <Text style={[styles.resultFlag, normal && { color: COLORS.success }]}>
          {normal ? "Normal" : "-"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  screenScroll: {
    flex: 1,
    alignSelf: "stretch",
  },
  screenContent: {
    padding: 14,
    paddingBottom: 24,
    gap: 10,
    alignItems: "stretch",
  },
  pageTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
  },
  pageSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 3,
    marginBottom: 10,
  },
  patientHeader: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  avatarXL: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarXLText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  patientName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
  },
  patientMeta: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 2,
  },
  badgesRow: {
    marginTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: COLORS.primarySoft,
  },
  tagDanger: {
    backgroundColor: "#FDECEC",
  },
  tagWarning: {
    backgroundColor: "#FFF4E6",
  },
  tagText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  tabsRow: {
    gap: 6,
    paddingBottom: 2,
    marginBottom: 4,
  },
  tabBtn: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: COLORS.card,
  },
  tabBtnActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  tabBtnText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "700",
  },
  tabBtnTextActive: {
    color: COLORS.primary,
  },
  tabBlock: {
    gap: 10,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  metricCard: {
    flexBasis: "48%",
    flexGrow: 1,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 10,
  },
  metricLabel: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 6,
  },
  metricValue: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
    marginTop: 2,
  },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
  },
  chartWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    minHeight: 120,
    paddingTop: 10,
  },
  barCol: {
    alignItems: "center",
    flex: 1,
  },
  bar: {
    width: 22,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: COLORS.primary,
  },
  barValue: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "700",
  },
  barLabel: {
    marginTop: 1,
    color: COLORS.muted,
    fontSize: 10,
  },
  subLabel: {
    color: COLORS.muted,
    fontSize: 11,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
  },
  helperText: {
    color: COLORS.muted,
    fontSize: 13,
  },
  filterRow: {
    flexDirection: "row",
    gap: 6,
  },
  filterChip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: COLORS.card,
  },
  filterChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  filterChipText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "700",
  },
  filterChipTextActive: {
    color: COLORS.primary,
  },
  smallMuted: {
    color: COLORS.muted,
    fontSize: 11,
    textTransform: "capitalize",
  },
  itemTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },
  itemSub: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 2,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    backgroundColor: COLORS.card,
  },
  outlineBtnText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
  },
  ghostBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  ghostBtnText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "700",
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  statusGood: {
    backgroundColor: "#E9F8F1",
  },
  statusPending: {
    backgroundColor: "#F1F5F9",
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  inputLabel: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    color: COLORS.text,
    backgroundColor: "#FCFEFF",
  },
  inputArea: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    color: COLORS.text,
    backgroundColor: "#FCFEFF",
    minHeight: 78,
    textAlignVertical: "top",
  },
  primaryBtn: {
    marginTop: 14,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    paddingVertical: 12,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.36)",
    justifyContent: "center",
    padding: 14,
  },
  modalCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    maxHeight: "86%",
    padding: 12,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "800",
    flex: 1,
    paddingRight: 8,
  },
  closeIcon: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 8,
  },
  infoCell: {
    flexBasis: "48%",
    flexGrow: 1,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    padding: 9,
  },
  infoLabel: {
    color: COLORS.muted,
    fontSize: 10,
  },
  infoValue: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
  },
  block: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    marginTop: 8,
  },
  blockLabel: {
    color: COLORS.muted,
    fontSize: 10,
    textTransform: "uppercase",
    fontWeight: "700",
    marginBottom: 4,
  },
  blockText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  vitalsGrid: {
    flexDirection: "row",
    gap: 6,
    marginTop: 4,
  },
  vitalCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: "#F9FBFD",
    paddingVertical: 9,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  vitalLabel: {
    color: COLORS.muted,
    fontSize: 10,
  },
  vitalValue: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2,
  },
  medItem: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 9,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    marginTop: 7,
  },
  medIndex: {
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: "center",
    textAlignVertical: "center",
    backgroundColor: COLORS.primary,
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    overflow: "hidden",
  },
  medName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  medMeta: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 2,
  },
  resultRow: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    gap: 8,
  },
  resultLabel: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  resultRange: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 2,
  },
  resultValue: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "800",
  },
  resultFlag: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 2,
    fontWeight: "700",
  },
  successBox: {
    marginTop: 10,
    borderRadius: 10,
    backgroundColor: "#E9F8F1",
    borderWidth: 1,
    borderColor: "rgba(39,174,96,0.3)",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  successText: {
    color: COLORS.success,
    fontSize: 11,
    fontWeight: "700",
    flex: 1,
  },
});
