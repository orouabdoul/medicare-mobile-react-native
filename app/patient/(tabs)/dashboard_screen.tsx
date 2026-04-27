import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import React, { useMemo } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";

const PATIENT_FIRSTNAME = "Jean";
const PATIENT_ID = "p1";

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_SOFT: "#EAF4F7",
  SECONDARY: "#2ECC8A",
  ACCENT: "#F4A836",
  INFO: "#3B82F6",
  BG: "#F7F9FC",
  CARD: "#FFFFFF",
  TEXT: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  WHITE: "#FFFFFF",
};

type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
};

type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  status: "planifie" | "termine" | "annule";
};

type Consultation = {
  id: string;
  patientId: string;
  doctorId: string;
  hospital: string;
  date: string;
  diagnosis: string;
};

type Prescription = {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  status: "active" | "terminee";
  medications: string[];
};

type Analysis = {
  id: string;
  patientId: string;
  date: string;
  type: string;
  laboratory: string;
  status: "en_attente" | "prete";
};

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

const APPOINTMENTS: Appointment[] = [
  {
    id: "a1",
    patientId: "p1",
    doctorId: "d1",
    date: "2026-05-03T10:30:00.000Z",
    status: "planifie",
  },
  {
    id: "a2",
    patientId: "p1",
    doctorId: "d2",
    date: "2026-05-15T14:00:00.000Z",
    status: "planifie",
  },
  {
    id: "a3",
    patientId: "p1",
    doctorId: "d2",
    date: "2026-04-10T09:00:00.000Z",
    status: "termine",
  },
];

const CONSULTATIONS: Consultation[] = [
  {
    id: "c1",
    patientId: "p1",
    doctorId: "d2",
    hospital: "CHU HKM",
    date: "2026-04-10T09:00:00.000Z",
    diagnosis: "Bilan de suivi cardiovasculaire",
  },
  {
    id: "c2",
    patientId: "p1",
    doctorId: "d1",
    hospital: "Clinique Mahouna",
    date: "2026-03-25T08:30:00.000Z",
    diagnosis: "Controle general et fatigue",
  },
];

const PRESCRIPTIONS: Prescription[] = [
  {
    id: "rx1",
    patientId: "p1",
    doctorId: "d2",
    date: "2026-04-10T09:05:00.000Z",
    status: "active",
    medications: ["Amlodipine", "Aspirine"],
  },
  {
    id: "rx2",
    patientId: "p1",
    doctorId: "d1",
    date: "2026-03-25T08:40:00.000Z",
    status: "active",
    medications: ["Paracetamol"],
  },
];

const ANALYSES: Analysis[] = [
  {
    id: "an1",
    patientId: "p1",
    date: "2026-04-18T11:00:00.000Z",
    type: "NFS + CRP",
    laboratory: "Laboclinic Cotonou",
    status: "en_attente",
  },
  {
    id: "an2",
    patientId: "p1",
    date: "2026-04-06T10:15:00.000Z",
    type: "Glycemie a jeun",
    laboratory: "CHU HKM",
    status: "prete",
  },
];

const getDoctor = (id: string) => DOCTORS.find((d) => d.id === id);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

export default function PatientDashboardScreen() {
  const navigation = useNavigation<any>();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();

  const upcoming = useMemo(
    () =>
      APPOINTMENTS.filter(
        (a) =>
          a.patientId === PATIENT_ID &&
          new Date(a.date) > new Date() &&
          a.status !== "annule",
      ).sort((a, b) => +new Date(a.date) - +new Date(b.date)),
    [],
  );

  const next = upcoming[0];
  const lastConsultation = CONSULTATIONS.filter(
    (c) => c.patientId === PATIENT_ID,
  )[0];
  const activeRx = PRESCRIPTIONS.filter(
    (p) => p.patientId === PATIENT_ID && p.status === "active",
  ).length;
  const pendingAnalyses = ANALYSES.filter(
    (a) => a.patientId === PATIENT_ID && a.status === "en_attente",
  ).length;

  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const kpis = [
    {
      label: "Prochain RDV",
      value: next ? formatDate(next.date) : "Aucun",
      hint: next
        ? `${getDoctor(next.doctorId)?.firstName} ${getDoctor(next.doctorId)?.lastName}`
        : "Planifiez-en un",
      icon: "calendar-month-outline",
    },
    {
      label: "Derniere consultation",
      value: lastConsultation ? formatDate(lastConsultation.date) : "-",
      hint: lastConsultation
        ? `${lastConsultation.diagnosis.slice(0, 28)}...`
        : "",
      icon: "stethoscope",
    },
    {
      label: "Ordonnances actives",
      value: String(activeRx),
      hint: "Medicaments en cours",
      icon: "pill",
    },
    {
      label: "Analyses en attente",
      value: String(pendingAnalyses),
      hint: "Resultats a venir",
      icon: "flask-outline",
    },
  ];

  const quickLinks = [
    {
      key: "qr",
      label: "Generer QR",
      icon: "qrcode-scan",
      toneBg: COLORS.PRIMARY,
      toneText: COLORS.WHITE,
      onPress: () => navigation.navigate("QR"),
    },
    {
      key: "rdv",
      label: "Prendre RDV",
      icon: "calendar-plus",
      toneBg: "#E9F8F1",
      toneText: COLORS.SECONDARY,
      onPress: () => Alert.alert("Bientot disponible", "Module RDV en cours."),
    },
    {
      key: "messages",
      label: "Messages",
      icon: "message-outline",
      toneBg: "#EAF3FF",
      toneText: COLORS.INFO,
      onPress: () => navigation.navigate("Messages"),
    },
    {
      key: "payer",
      label: "Payer",
      icon: "credit-card-outline",
      toneBg: "#FFF4E6",
      toneText: COLORS.ACCENT,
      onPress: () =>
        Alert.alert("Bientot disponible", "Module paiements en cours."),
    },
  ];

  const activity = [
    ...CONSULTATIONS.filter((c) => c.patientId === PATIENT_ID)
      .slice(0, 2)
      .map((c) => ({
        icon: "stethoscope",
        color: "#EAF4F7",
        iconColor: COLORS.PRIMARY,
        title: `Consultation - ${c.diagnosis}`,
        sub: `${getDoctor(c.doctorId)?.lastName} - ${c.hospital}`,
        date: c.date,
      })),
    ...PRESCRIPTIONS.filter((p) => p.patientId === PATIENT_ID)
      .slice(0, 1)
      .map((p) => ({
        icon: "pill",
        color: "#FFF3E6",
        iconColor: COLORS.ACCENT,
        title: `Prescription - ${p.medications.length} medicament(s)`,
        sub: getDoctor(p.doctorId)?.lastName ?? "",
        date: p.date,
      })),
    ...ANALYSES.filter((a) => a.patientId === PATIENT_ID)
      .slice(0, 2)
      .map((a) => ({
        icon: "flask-outline",
        color: "#EAF3FF",
        iconColor: COLORS.INFO,
        title: a.type,
        sub: a.laboratory,
        date: a.date,
      })),
  ]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 5);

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
        <View style={styles.hero}>
          <Text style={styles.heroDate}>{today}</Text>
          <Text style={styles.heroTitle}>Bonjour {PATIENT_FIRSTNAME}</Text>
          <Text style={styles.heroSubtitle}>
            Votre sante en un coup d&apos;oeil. Voici un resume de votre
            activite medicale.
          </Text>

          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => navigation.navigate("QR")}
          >
            <MaterialCommunityIcons
              name="qrcode-scan"
              size={16}
              color={COLORS.PRIMARY}
            />
            <Text style={styles.heroButtonText}>Mon QR</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.kpiGrid}>
          {kpis.map((k) => (
            <View key={k.label} style={styles.kpiCard}>
              <View style={styles.kpiHead}>
                <Text style={styles.kpiLabel}>{k.label}</Text>
                <View style={styles.kpiIconWrap}>
                  <MaterialCommunityIcons
                    name={
                      k.icon as React.ComponentProps<
                        typeof MaterialCommunityIcons
                      >["name"]
                    }
                    size={16}
                    color={COLORS.PRIMARY}
                  />
                </View>
              </View>
              <Text style={styles.kpiValue}>{k.value}</Text>
              <Text style={styles.kpiHint} numberOfLines={1}>
                {k.hint}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Activite recente</Text>
            <TouchableOpacity onPress={() => navigation.navigate("Dossier")}>
              <Text style={styles.sectionLink}>Voir le dossier</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.timelineWrap}>
            {activity.map((ev, i) => (
              <View key={`${ev.title}-${i}`} style={styles.timelineItem}>
                <View
                  style={[styles.timelineIcon, { backgroundColor: ev.color }]}
                >
                  <MaterialCommunityIcons
                    name={
                      ev.icon as React.ComponentProps<
                        typeof MaterialCommunityIcons
                      >["name"]
                    }
                    size={15}
                    color={ev.iconColor}
                  />
                </View>

                <View style={styles.timelineCard}>
                  <View style={styles.timelineRowTop}>
                    <Text style={styles.timelineTitle}>{ev.title}</Text>
                    <Text style={styles.timelineDate}>
                      {formatDate(ev.date)}
                    </Text>
                  </View>
                  <Text style={styles.timelineSub}>{ev.sub}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sideStack}>
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Acces rapides</Text>
            <View style={styles.quickGrid}>
              {quickLinks.map((q) => (
                <TouchableOpacity
                  key={q.key}
                  style={[styles.quickBtn, { backgroundColor: q.toneBg }]}
                  onPress={q.onPress}
                >
                  <MaterialCommunityIcons
                    name={
                      q.icon as React.ComponentProps<
                        typeof MaterialCommunityIcons
                      >["name"]
                    }
                    size={19}
                    color={q.toneText}
                  />
                  <Text style={[styles.quickLabel, { color: q.toneText }]}>
                    {q.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>A venir</Text>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert("Bientot disponible", "Module RDV en cours.")
                }
              >
                <Text style={styles.sectionLink}>Tout voir</Text>
              </TouchableOpacity>
            </View>

            {upcoming.length === 0 ? (
              <Text style={styles.emptyText}>Aucun RDV planifie.</Text>
            ) : (
              <View style={styles.appointmentsList}>
                {upcoming.slice(0, 3).map((rdv) => {
                  const d = getDoctor(rdv.doctorId);

                  return (
                    <View key={rdv.id} style={styles.appointmentItem}>
                      <View style={styles.dayBox}>
                        <Text style={styles.dayMonth}>
                          {new Date(rdv.date).toLocaleDateString("fr-FR", {
                            month: "short",
                          })}
                        </Text>
                        <Text style={styles.dayNumber}>
                          {new Date(rdv.date).getDate()}
                        </Text>
                      </View>

                      <View style={styles.appointmentBody}>
                        <Text style={styles.appointmentDoctor}>
                          {d?.firstName} {d?.lastName}
                        </Text>
                        <Text style={styles.appointmentMeta}>
                          {d?.specialty} - {formatTime(rdv.date)}
                        </Text>
                      </View>

                      <View style={styles.statusChip}>
                        <Text style={styles.statusChipText}>{rdv.status}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  hero: {
    marginTop: 12,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 20,
    padding: 18,
  },
  heroDate: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 12,
    textTransform: "capitalize",
  },
  heroTitle: {
    marginTop: 4,
    color: COLORS.WHITE,
    fontSize: 28,
    fontWeight: "800",
  },
  heroSubtitle: {
    marginTop: 6,
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    lineHeight: 19,
    maxWidth: 420,
  },
  heroButton: {
    marginTop: 14,
    alignSelf: "flex-start",
    backgroundColor: COLORS.WHITE,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  heroButtonText: {
    color: COLORS.PRIMARY,
    fontWeight: "700",
    fontSize: 13,
  },
  kpiGrid: {
    marginTop: 14,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  kpiCard: {
    flexBasis: "48%",
    flexGrow: 1,
    backgroundColor: COLORS.CARD,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    padding: 12,
  },
  kpiHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  kpiLabel: {
    color: COLORS.MUTED,
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.2,
    flex: 1,
    paddingRight: 8,
  },
  kpiIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
  },
  kpiValue: {
    color: COLORS.TEXT,
    fontSize: 22,
    fontWeight: "800",
  },
  kpiHint: {
    marginTop: 4,
    color: COLORS.MUTED,
    fontSize: 11,
  },
  sectionCard: {
    marginTop: 14,
    backgroundColor: COLORS.CARD,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    padding: 14,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionTitle: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: "700",
  },
  sectionLink: {
    color: COLORS.PRIMARY,
    fontSize: 12,
    fontWeight: "700",
  },
  timelineWrap: {
    gap: 10,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  timelineIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 3,
  },
  timelineCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    padding: 10,
  },
  timelineRowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  timelineTitle: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: "700",
  },
  timelineDate: {
    color: COLORS.MUTED,
    fontSize: 11,
    fontWeight: "600",
  },
  timelineSub: {
    marginTop: 4,
    color: COLORS.MUTED,
    fontSize: 12,
  },
  sideStack: {
    marginTop: 2,
    gap: 0,
  },
  quickGrid: {
    marginTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickBtn: {
    flexBasis: "48%",
    flexGrow: 1,
    minHeight: 76,
    borderRadius: 12,
    padding: 10,
    gap: 6,
  },
  quickLabel: {
    fontSize: 13,
    fontWeight: "700",
  },
  emptyText: {
    color: COLORS.MUTED,
    fontSize: 13,
  },
  appointmentsList: {
    marginTop: 2,
    gap: 10,
  },
  appointmentItem: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 12,
    padding: 8,
    gap: 10,
  },
  dayBox: {
    width: 48,
    borderRadius: 10,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
  },
  dayMonth: {
    color: COLORS.PRIMARY,
    fontSize: 10,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  dayNumber: {
    color: COLORS.PRIMARY,
    fontSize: 19,
    fontWeight: "800",
    lineHeight: 22,
  },
  appointmentBody: {
    flex: 1,
  },
  appointmentDoctor: {
    color: COLORS.TEXT,
    fontSize: 13,
    fontWeight: "700",
  },
  appointmentMeta: {
    marginTop: 2,
    color: COLORS.MUTED,
    fontSize: 11,
  },
  statusChip: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#E9F8F1",
  },
  statusChipText: {
    color: COLORS.SECONDARY,
    fontSize: 10,
    fontWeight: "700",
  },
});
