import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { COLORS, getStatusColors } from "../../../theme/colors";

const PATIENT_FIRSTNAME = "Jean";
const PATIENT_ID = "p1";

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
  const {
    horizontalPadding,
    verticalPadding,
    spacing,
    typography,
    borderRadius,
    iconSizes,
    isSmall,
    isTablet,
    getColumnWidth,
  } = useResponsiveLayout();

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
      toneBg: COLORS.SECONDARY_SOFT,
      toneText: COLORS.SECONDARY,
      onPress: () => navigation.navigate("Appointment"),
    },
    {
      key: "messages",
      label: "Messages",
      icon: "message-outline",
      toneBg: COLORS.INFO_SOFT,
      toneText: COLORS.INFO,
      onPress: () => navigation.navigate("Messages"),
    },
    {
      key: "payer",
      label: "Payer",
      icon: "credit-card-outline",
      toneBg: COLORS.ACCENT_SOFT,
      toneText: COLORS.ACCENT,
      onPress: () => navigation.navigate("Paiements"),
    },
  ];

  const activity = [
    ...CONSULTATIONS.filter((c) => c.patientId === PATIENT_ID)
      .slice(0, 2)
      .map((c) => ({
        icon: "stethoscope",
        color: COLORS.PRIMARY_SOFT,
        iconColor: COLORS.PRIMARY,
        title: `Consultation - ${c.diagnosis}`,
        sub: `${getDoctor(c.doctorId)?.lastName} - ${c.hospital}`,
        date: c.date,
      })),
    ...PRESCRIPTIONS.filter((p) => p.patientId === PATIENT_ID)
      .slice(0, 1)
      .map((p) => ({
        icon: "pill",
        color: COLORS.ACCENT_SOFT,
        iconColor: COLORS.ACCENT,
        title: `Prescription - ${p.medications.length} medicament(s)`,
        sub: getDoctor(p.doctorId)?.lastName ?? "",
        date: p.date,
      })),
    ...ANALYSES.filter((a) => a.patientId === PATIENT_ID)
      .slice(0, 2)
      .map((a) => ({
        icon: "flask-outline",
        color: COLORS.INFO_SOFT,
        iconColor: COLORS.INFO,
        title: a.type,
        sub: a.laboratory,
        date: a.date,
      })),
  ]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .slice(0, 5);

  // Calcul du nombre de colonnes pour les KPIs
  const kpiColumns = isTablet ? 4 : 2;
  const kpiCardWidth = getColumnWidth(kpiColumns, spacing.sm);

  // Calcul du nombre de colonnes pour les quick links
  const quickColumns = isTablet ? 4 : 2;
  const quickCardWidth = getColumnWidth(quickColumns, spacing.sm);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: COLORS.BG }]} edges={['top']}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingVertical: verticalPadding,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View
          style={[
            styles.hero,
            {
              backgroundColor: COLORS.PRIMARY,
              borderRadius: borderRadius.lg,
              padding: isSmall ? spacing.lg : spacing.xl,
              marginBottom: spacing.lg,
            },
          ]}
        >
          <Text
            style={[
              styles.heroDate,
              {
                fontSize: typography.caption,
                color: 'rgba(255,255,255,0.88)',
              },
            ]}
          >
            {today}
          </Text>
          <Text
            style={[
              styles.heroTitle,
              {
                marginTop: spacing.xs,
                color: COLORS.WHITE,
                fontSize: isSmall ? typography.h3 : typography.h2,
              },
            ]}
          >
            Bonjour {PATIENT_FIRSTNAME}
          </Text>
          <Text
            style={[
              styles.heroSubtitle,
              {
                marginTop: spacing.xs,
                color: 'rgba(255,255,255,0.9)',
                fontSize: typography.bodySmall,
                lineHeight: typography.bodySmall * 1.5,
              },
            ]}
          >
            Votre sante en un coup d&apos;oeil. Voici un resume de votre activite medicale.
          </Text>

          <TouchableOpacity
            style={[
              styles.heroButton,
              {
                marginTop: spacing.md,
                backgroundColor: COLORS.WHITE,
                borderRadius: borderRadius.md,
                paddingVertical: spacing.sm,
                paddingHorizontal: spacing.md,
                gap: spacing.xs,
              },
            ]}
            onPress={() => navigation.navigate("QR")}
          >
            <MaterialCommunityIcons
              name="qrcode-scan"
              size={iconSizes.sm}
              color={COLORS.PRIMARY}
            />
            <Text
              style={[
                styles.heroButtonText,
                {
                  color: COLORS.PRIMARY,
                  fontSize: typography.bodySmall,
                },
              ]}
            >
              Mon QR
            </Text>
          </TouchableOpacity>
        </View>

        {/* KPI Grid */}
        <View style={[styles.kpiGrid, { gap: spacing.sm, marginBottom: spacing.lg }]}>
          {kpis.map((k) => (
            <View
              key={k.label}
              style={[
                styles.kpiCard,
                {
                  width: kpiCardWidth,
                  backgroundColor: COLORS.CARD,
                  borderRadius: borderRadius.md,
                  borderWidth: 1,
                  borderColor: COLORS.BORDER,
                  padding: spacing.md,
                },
              ]}
            >
              <View style={[styles.kpiHead, { marginBottom: spacing.sm }]}>
                <Text
                  style={[
                    styles.kpiLabel,
                    {
                      color: COLORS.TEXT_MUTED,
                      fontSize: typography.caption,
                    },
                  ]}
                  numberOfLines={2}
                >
                  {k.label}
                </Text>
                <View
                  style={[
                    styles.kpiIconWrap,
                    {
                      width: iconSizes.lg + spacing.sm,
                      height: iconSizes.lg + spacing.sm,
                      borderRadius: borderRadius.sm,
                      backgroundColor: COLORS.PRIMARY_SOFT,
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={
                      k.icon as React.ComponentProps<
                        typeof MaterialCommunityIcons
                      >["name"]
                    }
                    size={iconSizes.sm}
                    color={COLORS.PRIMARY}
                  />
                </View>
              </View>
              <Text
                style={[
                  styles.kpiValue,
                  {
                    color: COLORS.TEXT,
                    fontSize: isSmall ? typography.h4 : typography.h3,
                  },
                ]}
              >
                {k.value}
              </Text>
              <Text
                style={[
                  styles.kpiHint,
                  {
                    marginTop: spacing.xs,
                    color: COLORS.TEXT_MUTED,
                    fontSize: typography.caption,
                  },
                ]}
                numberOfLines={1}
              >
                {k.hint}
              </Text>
            </View>
          ))}
        </View>

        {/* Activity Section */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: COLORS.CARD,
              borderRadius: borderRadius.md,
              borderWidth: 1,
              borderColor: COLORS.BORDER,
              padding: spacing.lg,
              marginBottom: spacing.lg,
            },
          ]}
        >
          <View style={[styles.sectionHead, { marginBottom: spacing.md }]}>
            <Text
              style={[
                styles.sectionTitle,
                {
                  color: COLORS.TEXT,
                  fontSize: typography.h5,
                },
              ]}
            >
              Activite recente
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Dossier")}>
              <Text
                style={[
                  styles.sectionLink,
                  {
                    color: COLORS.PRIMARY,
                    fontSize: typography.bodySmall,
                  },
                ]}
              >
                Voir le dossier
              </Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.timelineWrap, { gap: spacing.sm }]}>
            {activity.map((ev, i) => (
              <View
                key={`${ev.title}-${i}`}
                style={[styles.timelineItem, { gap: spacing.sm }]}
              >
                <View
                  style={[
                    styles.timelineIcon,
                    {
                      width: iconSizes.xl,
                      height: iconSizes.xl,
                      borderRadius: iconSizes.xl / 2,
                      backgroundColor: ev.color,
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={
                      ev.icon as React.ComponentProps<
                        typeof MaterialCommunityIcons
                      >["name"]
                    }
                    size={iconSizes.sm}
                    color={ev.iconColor}
                  />
                </View>

                <View
                  style={[
                    styles.timelineCard,
                    {
                      borderWidth: 1,
                      borderColor: COLORS.BORDER,
                      borderRadius: borderRadius.md,
                      padding: spacing.sm,
                    },
                  ]}
                >
                  <View style={[styles.timelineRowTop, { gap: spacing.sm }]}>
                    <Text
                      style={[
                        styles.timelineTitle,
                        {
                          color: COLORS.TEXT,
                          fontSize: typography.bodySmall,
                        },
                      ]}
                    >
                      {ev.title}
                    </Text>
                    <Text
                      style={[
                        styles.timelineDate,
                        {
                          color: COLORS.TEXT_MUTED,
                          fontSize: typography.caption,
                        },
                      ]}
                    >
                      {formatDate(ev.date)}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.timelineSub,
                      {
                        marginTop: spacing.xs,
                        color: COLORS.TEXT_MUTED,
                        fontSize: typography.caption,
                      },
                    ]}
                  >
                    {ev.sub}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Links Section */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: COLORS.CARD,
              borderRadius: borderRadius.md,
              borderWidth: 1,
              borderColor: COLORS.BORDER,
              padding: spacing.lg,
              marginBottom: spacing.lg,
            },
          ]}
        >
          <Text
            style={[
              styles.sectionTitle,
              {
                color: COLORS.TEXT,
                fontSize: typography.h5,
                marginBottom: spacing.md,
              },
            ]}
          >
            Acces rapides
          </Text>
          <View style={[styles.quickGrid, { gap: spacing.sm }]}>
            {quickLinks.map((q) => (
              <TouchableOpacity
                key={q.key}
                style={[
                  styles.quickBtn,
                  {
                    width: quickCardWidth,
                    backgroundColor: q.toneBg,
                    borderRadius: borderRadius.md,
                    padding: spacing.md,
                    minHeight: isSmall ? 70 : 80,
                    gap: spacing.xs,
                  },
                ]}
                onPress={q.onPress}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={
                    q.icon as React.ComponentProps<
                      typeof MaterialCommunityIcons
                    >["name"]
                  }
                  size={iconSizes.md}
                  color={q.toneText}
                />
                <Text
                  style={[
                    styles.quickLabel,
                    {
                      color: q.toneText,
                      fontSize: typography.bodySmall,
                    },
                  ]}
                >
                  {q.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Appointments */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: COLORS.CARD,
              borderRadius: borderRadius.md,
              borderWidth: 1,
              borderColor: COLORS.BORDER,
              padding: spacing.lg,
            },
          ]}
        >
          <View style={[styles.sectionHead, { marginBottom: spacing.md }]}>
            <Text
              style={[
                styles.sectionTitle,
                {
                  color: COLORS.TEXT,
                  fontSize: typography.h5,
                },
              ]}
            >
              A venir
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate("Appointment")}
            >
              <Text
                style={[
                  styles.sectionLink,
                  {
                    color: COLORS.PRIMARY,
                    fontSize: typography.bodySmall,
                  },
                ]}
              >
                Tout voir
              </Text>
            </TouchableOpacity>
          </View>

          {upcoming.length === 0 ? (
            <Text
              style={[
                styles.emptyText,
                {
                  color: COLORS.TEXT_MUTED,
                  fontSize: typography.bodySmall,
                },
              ]}
            >
              Aucun RDV planifie.
            </Text>
          ) : (
            <View style={[styles.appointmentsList, { gap: spacing.sm }]}>
              {upcoming.slice(0, 3).map((rdv) => {
                const d = getDoctor(rdv.doctorId);
                const statusColors = getStatusColors(rdv.status);

                return (
                  <View
                    key={rdv.id}
                    style={[
                      styles.appointmentItem,
                      {
                        borderWidth: 1,
                        borderColor: COLORS.BORDER,
                        borderRadius: borderRadius.md,
                        padding: spacing.sm,
                        gap: spacing.sm,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.dayBox,
                        {
                          width: isSmall ? 44 : 48,
                          borderRadius: borderRadius.sm,
                          backgroundColor: COLORS.PRIMARY_SOFT,
                          paddingVertical: spacing.xs,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayMonth,
                          {
                            color: COLORS.PRIMARY,
                            fontSize: typography.caption,
                          },
                        ]}
                      >
                        {new Date(rdv.date).toLocaleDateString("fr-FR", {
                          month: "short",
                        })}
                      </Text>
                      <Text
                        style={[
                          styles.dayNumber,
                          {
                            color: COLORS.PRIMARY,
                            fontSize: typography.h4,
                            lineHeight: typography.h4 * 1.1,
                          },
                        ]}
                      >
                        {new Date(rdv.date).getDate()}
                      </Text>
                    </View>

                    <View style={styles.appointmentBody}>
                      <Text
                        style={[
                          styles.appointmentDoctor,
                          {
                            color: COLORS.TEXT,
                            fontSize: typography.bodySmall,
                          },
                        ]}
                      >
                        {d?.firstName} {d?.lastName}
                      </Text>
                      <Text
                        style={[
                          styles.appointmentMeta,
                          {
                            marginTop: spacing.xs,
                            color: COLORS.TEXT_MUTED,
                            fontSize: typography.caption,
                          },
                        ]}
                      >
                        {d?.specialty} - {formatTime(rdv.date)}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.statusChip,
                        {
                          borderRadius: borderRadius.full,
                          paddingHorizontal: spacing.sm,
                          paddingVertical: spacing.xs,
                          backgroundColor: statusColors.bg,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusChipText,
                          {
                            color: statusColors.text,
                            fontSize: typography.caption,
                          },
                        ]}
                      >
                        {statusColors.label}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  hero: {},
  heroDate: {
    textTransform: "capitalize",
  },
  heroTitle: {
    fontWeight: "800",
  },
  heroSubtitle: {},
  heroButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
  },
  heroButtonText: {
    fontWeight: "700",
  },
  kpiGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  kpiCard: {},
  kpiHead: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  kpiLabel: {
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.2,
    flex: 1,
    paddingRight: 8,
  },
  kpiIconWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  kpiValue: {
    fontWeight: "800",
  },
  kpiHint: {},
  sectionCard: {},
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontWeight: "700",
  },
  sectionLink: {
    fontWeight: "700",
  },
  timelineWrap: {},
  timelineItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  timelineIcon: {
    alignItems: "center",
    justifyContent: "center",
  },
  timelineCard: {
    flex: 1,
  },
  timelineRowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timelineTitle: {
    flex: 1,
    fontWeight: "700",
  },
  timelineDate: {
    fontWeight: "600",
  },
  timelineSub: {},
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  quickBtn: {
    justifyContent: "center",
  },
  quickLabel: {
    fontWeight: "700",
  },
  emptyText: {},
  appointmentsList: {},
  appointmentItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  dayBox: {
    alignItems: "center",
    justifyContent: "center",
  },
  dayMonth: {
    textTransform: "uppercase",
    fontWeight: "700",
  },
  dayNumber: {
    fontWeight: "800",
  },
  appointmentBody: {
    flex: 1,
  },
  appointmentDoctor: {
    fontWeight: "700",
  },
  appointmentMeta: {},
  statusChip: {},
  statusChipText: {
    fontWeight: "700",
  },
});
