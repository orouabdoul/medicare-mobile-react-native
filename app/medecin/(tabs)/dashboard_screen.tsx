import { useNavigation } from "@react-navigation/native";
import {
  CalendarDays,
  ChevronRight,
  Clock3,
  FileText,
  Pill,
  Users,
} from "lucide-react-native";
import React, { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import {
  APPOINTMENTS,
  CONSULTATIONS,
  DOCTORS,
  PRESCRIPTIONS,
  getPatient,
} from "../../../src/data/mock";

const DOCTOR_ID = "d1";

const COLORS = {
  primary: "#1A6B8A",
  accent: "#F4A836",
  secondary: "#2ECC8A",
  info: "#3B82F6",
  primarySoft: "#EAF4F7",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
  white: "#FFFFFF",
};

const MONTHLY_CONSULTS = [
  { month: "Oct", count: 28 },
  { month: "Nov", count: 34 },
  { month: "Dec", count: 22 },
  { month: "Jan", count: 41 },
  { month: "Fev", count: 38 },
  { month: "Mars", count: 45 },
];

type KpiItem = {
  label: string;
  value: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  tone: "primary" | "secondary" | "accent" | "info";
};

function getStatusMeta(status: string) {
  if (status === "confirme") {
    return { bg: "#E8F8EF", text: "#1F8A53", label: "Confirme" };
  }
  if (status === "planifie") {
    return { bg: "#EAF3FF", text: "#2F6FD9", label: "Planifie" };
  }
  if (status === "termine") {
    return { bg: "#F0F2F5", text: "#6B7280", label: "Termine" };
  }
  if (status === "annule") {
    return { bg: "#FDECEC", text: "#C0392B", label: "Annule" };
  }
  return { bg: "#EAF4F7", text: COLORS.primary, label: status };
}

function toneBackground(tone: KpiItem["tone"]) {
  if (tone === "primary") return COLORS.primarySoft;
  if (tone === "secondary") return "#EAF8F1";
  if (tone === "accent") return "#FFF4E6";
  return "#EAF3FF";
}

function toneColor(tone: KpiItem["tone"]) {
  if (tone === "primary") return COLORS.primary;
  if (tone === "secondary") return COLORS.secondary;
  if (tone === "accent") return COLORS.accent;
  return COLORS.info;
}

function initialsOf(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function MiniBarChart() {
  const max = Math.max(...MONTHLY_CONSULTS.map((m) => m.count));

  return (
    <View style={styles.chartWrap}>
      <View style={styles.chartGrid}>
        {[0, 1, 2].map((n) => (
          <View key={n} style={styles.chartGridLine} />
        ))}
      </View>

      <View style={styles.chartBarsRow}>
        {MONTHLY_CONSULTS.map((item) => {
          const ratio = max > 0 ? item.count / max : 0;
          const barHeight = 24 + ratio * 116;

          return (
            <View key={item.month} style={styles.chartBarItem}>
              <Text style={styles.chartValue}>{item.count}</Text>
              <View style={[styles.chartBar, { height: barHeight }]} />
              <Text style={styles.chartLabel}>{item.month}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function MedecinDashboard() {
  const navigation = useNavigation<any>();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();

  const doctor = DOCTORS.find((d) => d.id === DOCTOR_ID);
  const doctorLastName = doctor?.lastName ?? "Medecin";

  const today = new Date();
  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const todayStr = today.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const myConsults = CONSULTATIONS.filter((c) => c.doctorId === DOCTOR_ID);
  const myRx = PRESCRIPTIONS.filter((p) => p.doctorId === DOCTOR_ID);

  const todayAppts = APPOINTMENTS.filter((a) => {
    const d = new Date(a.date);
    return (
      a.doctorId === DOCTOR_ID &&
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );
  });

  const upcomingAppts = APPOINTMENTS.filter(
    (a) =>
      a.doctorId === DOCTOR_ID &&
      new Date(a.date) >= startOfToday &&
      a.status !== "annule",
  ).sort((a, b) => +new Date(a.date) - +new Date(b.date));

  const uniquePatients = useMemo(
    () => [...new Set(myConsults.map((c) => c.patientId))],
    [myConsults],
  );

  const kpis: KpiItem[] = [
    {
      label: "Patients suivis",
      value: String(uniquePatients.length),
      icon: Users,
      tone: "primary",
    },
    {
      label: "Consultations ce mois",
      value: "45",
      icon: FileText,
      tone: "secondary",
    },
    {
      label: "RDV aujourd'hui",
      value: String(todayAppts.length || upcomingAppts.length),
      icon: CalendarDays,
      tone: "accent",
    },
    {
      label: "Prescriptions ce mois",
      value: String(myRx.length),
      icon: Pill,
      tone: "info",
    },
  ];

  const recentPatients = useMemo(
    () =>
      uniquePatients.slice(0, 5).map((pid) => {
        const patient = getPatient(pid);
        const lastConsult = myConsults
          .filter((c) => c.patientId === pid)
          .sort((a, b) => +new Date(b.date) - +new Date(a.date))[0];
        return { patient, lastConsult };
      }),
    [myConsults, uniquePatients],
  );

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
          <Text style={styles.heroDate}>{todayStr}</Text>
          <Text style={styles.heroTitle}>Bonjour {doctorLastName} 👨⚕️</Text>
          <Text style={styles.heroSubtitle}>
            {upcomingAppts.length} rendez-vous a venir - {myConsults.length}{" "}
            consultations enregistrees
          </Text>
        </View>

        <View style={styles.kpiGrid}>
          {kpis.map((kpi) => {
            const Icon = kpi.icon;

            return (
              <View key={kpi.label} style={styles.kpiCard}>
                <View style={styles.kpiTopRow}>
                  <Text style={styles.kpiLabel}>{kpi.label}</Text>
                  <View
                    style={[
                      styles.kpiIcon,
                      { backgroundColor: toneBackground(kpi.tone) },
                    ]}
                  >
                    <Icon size={16} color={toneColor(kpi.tone)} />
                  </View>
                </View>
                <Text style={styles.kpiValue}>{kpi.value}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Patients recents</Text>
            <Pressable onPress={() => navigation.navigate("Patients")}>
              <View style={styles.linkRow}>
                <Text style={styles.linkText}>Voir tous</Text>
                <ChevronRight size={14} color={COLORS.primary} />
              </View>
            </Pressable>
          </View>

          <View style={styles.listWrap}>
            {recentPatients.length === 0 ? (
              <Text style={styles.emptyText}>Aucun patient recent.</Text>
            ) : (
              recentPatients.map(({ patient, lastConsult }) => {
                if (!patient) return null;

                const fullName = `${patient.firstName} ${patient.lastName}`;

                return (
                  <View key={patient.id} style={styles.patientRow}>
                    <View style={styles.avatarCircle}>
                      <Text style={styles.avatarText}>
                        {initialsOf(fullName)}
                      </Text>
                    </View>

                    <View style={styles.patientInfo}>
                      <Text style={styles.patientName}>{fullName}</Text>
                      <Text style={styles.patientSub}>
                        Derniere consultation :{" "}
                        {lastConsult
                          ? new Date(lastConsult.date).toLocaleDateString(
                              "fr-FR",
                            )
                          : "-"}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.openButton}
                      onPress={() => navigation.navigate("Patients")}
                    >
                      <Text style={styles.openButtonText}>Ouvrir dossier</Text>
                    </TouchableOpacity>
                  </View>
                );
              })
            )}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Agenda du jour</Text>

          {upcomingAppts.length === 0 ? (
            <Text style={styles.emptyText}>Aucun RDV aujourd&apos;hui.</Text>
          ) : (
            <View style={styles.timelineWrap}>
              {upcomingAppts.slice(0, 5).map((rdv, index) => {
                const p = getPatient(rdv.patientId);
                const status = getStatusMeta(rdv.status);

                return (
                  <View key={rdv.id} style={styles.timelineRow}>
                    <View style={styles.timelineLeftCol}>
                      <View style={styles.timelineDot}>
                        <Clock3 size={12} color={COLORS.primary} />
                      </View>
                      {index !== upcomingAppts.slice(0, 5).length - 1 && (
                        <View style={styles.timelineLine} />
                      )}
                    </View>

                    <View style={styles.timelineContent}>
                      <Text style={styles.timelineTime}>
                        {new Date(rdv.date).toLocaleTimeString("fr-FR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Text>
                      <Text style={styles.timelineName}>
                        {p?.firstName} {p?.lastName}
                      </Text>
                      <Text style={styles.timelineReason}>{rdv.reason}</Text>
                      <View
                        style={[
                          styles.statusBadge,
                          {
                            backgroundColor: status.bg,
                            alignSelf: "flex-start",
                          },
                        ]}
                      >
                        <Text
                          style={[styles.statusText, { color: status.text }]}
                        >
                          {status.label}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>
            Activite mensuelle (consultations)
          </Text>
          <MiniBarChart />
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

  hero: {
    marginBottom: 18,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  heroDate: {
    color: "#D7EAF0",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  heroTitle: {
    marginTop: 6,
    color: COLORS.white,
    fontSize: 25,
    fontWeight: "800",
  },
  heroSubtitle: {
    marginTop: 6,
    color: "#E8F5FA",
    fontSize: 13,
    lineHeight: 18,
  },

  kpiGrid: {
    width: "100%",
    marginBottom: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: 8,
  },
  kpiCard: {
    width: "48.5%",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 14,
  },
  kpiTopRow: {
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  kpiLabel: {
    maxWidth: "74%",
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.muted,
    textTransform: "uppercase",
    letterSpacing: 0.2,
  },
  kpiIcon: {
    height: 32,
    width: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  kpiValue: {
    fontSize: 27,
    fontWeight: "800",
    color: COLORS.text,
  },

  sectionCard: {
    marginBottom: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 14,
  },
  sectionHead: {
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 1,
  },
  linkText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },

  listWrap: {
    gap: 10,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.muted,
  },
  patientRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E6EDF2",
    backgroundColor: "#FCFDFE",
    padding: 10,
  },
  avatarCircle: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "800",
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
  patientSub: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 12,
  },
  openButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  openButtonText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.text,
  },

  timelineWrap: {
    marginTop: 6,
  },
  timelineRow: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  timelineLeftCol: {
    width: 28,
    alignItems: "center",
  },
  timelineDot: {
    marginTop: 2,
    height: 20,
    width: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  timelineLine: {
    marginTop: 4,
    width: 1,
    flex: 1,
    backgroundColor: "#DCE5EC",
  },
  timelineContent: {
    flex: 1,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F4F7",
    paddingBottom: 10,
    paddingLeft: 4,
  },
  timelineTime: {
    color: COLORS.muted,
    fontSize: 12,
  },
  timelineName: {
    marginTop: 1,
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },
  timelineReason: {
    marginTop: 1,
    marginBottom: 6,
    color: COLORS.muted,
    fontSize: 12,
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },

  chartWrap: {
    marginTop: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ECF1F5",
    backgroundColor: "#FAFCFD",
    padding: 10,
  },
  chartGrid: {
    ...StyleSheet.absoluteFillObject,
    top: 10,
    bottom: 28,
    left: 10,
    right: 10,
    justifyContent: "space-between",
  },
  chartGridLine: {
    borderTopWidth: 1,
    borderTopColor: "#EDF2F6",
  },
  chartBarsRow: {
    marginTop: 8,
    height: 170,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 6,
  },
  chartBarItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  chartValue: {
    marginBottom: 4,
    color: COLORS.muted,
    fontSize: 10,
  },
  chartBar: {
    width: "75%",
    maxWidth: 38,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: COLORS.primary,
  },
  chartLabel: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "600",
  },
});
