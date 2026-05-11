import { useNavigation, useRoute } from "@react-navigation/native";
import {
  Download,
  FileText,
  FlaskConical,
  Pill,
  Plus,
  ShieldCheck,
} from "lucide-react-native";

import React, { useMemo, useState } from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import { SafeScreen } from "../../../components/SafeScreen";
import { StatusBadge } from "../../../components/StatusBadge";
import { UserAvatar } from "../../../components/UserAvatar";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";

import {
  ANALYSES,
  CONSULTATIONS,
  PATIENTS,
  PRESCRIPTIONS,
  WEIGHT_HISTORY,
  calcAge,
} from "../../../src/data/mock";

const COLORS = {
  primary: "#1A6B8A",
  bg: "#F7F9FC",
  white: "#FFFFFF",
  border: "#E8EDF2",
  text: "#1C2B3A",
  textSecondary: "#6B7280",
  textMuted: "#8A9BB0",
  successBg: "#ECFDF5",
  warningBg: "#FFF7ED",
  softBlue: "#EAF4F7",
};

export default function DossierPatient() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { horizontalPadding } = useResponsiveLayout();

  const { width } = useWindowDimensions();

  const [tab, setTab] = useState<
    "resume" | "consultations" | "prescriptions" | "analyses" | "antecedents"
  >("resume");

  const patient = useMemo(() => {
    const patientId = route.params?.patientId;

    return PATIENTS.find((p) => p.id === patientId) ?? PATIENTS[0];
  }, [route.params?.patientId]);

  const consultations = useMemo(
    () => CONSULTATIONS.filter((c) => c.patientId === patient.id),
    [patient.id],
  );

  const prescriptions = useMemo(
    () => PRESCRIPTIONS.filter((p) => p.patientId === patient.id),
    [patient.id],
  );

  const analyses = useMemo(
    () => ANALYSES.filter((a) => a.patientId === patient.id),
    [patient.id],
  );

  const bmi = useMemo(() => {
    return (patient.weight / Math.pow(patient.height / 100, 2)).toFixed(1);
  }, [patient.height, patient.weight]);

  const accessExpiry = useMemo(() => {
    const expiry = new Date();

    expiry.setHours(expiry.getHours() + 24);

    return expiry;
  }, []);

  const isSmallScreen = width < 768;

  return (
    <SafeScreen scroll>
      <View
        style={[
          patientFileStyles.container,
          {
            paddingHorizontal: horizontalPadding,
          },
        ]}
      >
        {/* HEADER */}
        <View
          style={[
            patientFileStyles.headerRow,
            isSmallScreen && patientFileStyles.headerMobile,
          ]}
        >
          <View style={patientFileStyles.headerContent}>
            <Text style={patientFileStyles.title}>
              Dossier de {patient.firstName} {patient.lastName}
            </Text>

            <Text style={patientFileStyles.subtitle}>
              Vue médecin — accès autorisé.
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={patientFileStyles.actionsScroll}
          >
            <View style={patientFileStyles.actionsRow}>
              <TouchableOpacity
                style={patientFileStyles.actionPrimary}
                activeOpacity={0.7}
                onPress={() =>
                  navigation.navigate("Consultation", {
                    patientId: patient.id,
                  })
                }
              >
                <Plus color="#fff" size={14} />

                <Text style={patientFileStyles.actionPrimaryText}>
                  Nouvelle consultation
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={patientFileStyles.actionOutline}
                activeOpacity={0.7}
                onPress={() =>
                  navigation.navigate("Prescription", {
                    patientId: patient.id,
                  })
                }
              >
                <Pill color={COLORS.primary} size={14} />

                <Text style={patientFileStyles.actionOutlineText}>
                  Prescription
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={patientFileStyles.actionGhost}
                activeOpacity={0.7}
                onPress={() =>
                  navigation.navigate("Consultation", {
                    patientId: patient.id,
                  })
                }
              >
                <FlaskConical color={COLORS.primary} size={14} />

                <Text style={patientFileStyles.actionGhostText}>
                  Demander analyse
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>

        {/* ACCESS */}
        <View style={patientFileStyles.accessBanner}>
          <ShieldCheck color="#2ECC8A" size={15} />

          <Text style={patientFileStyles.accessText}>
            Accès autorisé jusqu’au {accessExpiry.toLocaleString("fr-FR")}
          </Text>
        </View>

        {/* PATIENT CARD */}
        <View style={patientFileStyles.patientCard}>
          <View
            style={[
              patientFileStyles.patientInner,
              isSmallScreen && patientFileStyles.patientInnerMobile,
            ]}
          >
            <UserAvatar
              name={`${patient.firstName} ${patient.lastName}`}
              size="xl"
            />

            <View style={patientFileStyles.patientContent}>
              <Text style={patientFileStyles.patientName}>
                {patient.firstName} {patient.lastName}
              </Text>

              <Text style={patientFileStyles.patientMeta}>
                {calcAge(patient.birthDate)} ans ·{" "}
                {patient.sex === "F" ? "Femme" : "Homme"} · {patient.address}
              </Text>

              <View style={patientFileStyles.badgesRow}>
                <View style={patientFileStyles.badge}>
                  <Text style={patientFileStyles.badgeText}>
                    Groupe {patient.bloodGroup}
                  </Text>
                </View>

                <View style={patientFileStyles.badge}>
                  <Text style={patientFileStyles.badgeText}>
                    N° MCB-
                    {patient.id.toUpperCase()}
                    -2025
                  </Text>
                </View>

                {patient.allergies.length > 0 && (
                  <View style={patientFileStyles.badgeDanger}>
                    <Text style={patientFileStyles.badgeText}>
                      ⚠ {patient.allergies.join(", ")}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>

        {/* TABS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={patientFileStyles.tabsScroll}
          contentContainerStyle={patientFileStyles.tabsContainer}
        >
          {[
            "resume",
            "consultations",
            "prescriptions",
            "analyses",
            "antecedents",
          ].map((item) => (
            <TouchableOpacity
              key={item}
              activeOpacity={0.7}
              onPress={() => setTab(item as any)}
              style={[
                patientFileStyles.tabBtn,
                tab === item && patientFileStyles.tabActive,
              ]}
            >
              <Text
                style={
                  tab === item
                    ? patientFileStyles.tabTextActive
                    : patientFileStyles.tabText
                }
              >
                {item === "resume"
                  ? "Résumé"
                  : item === "consultations"
                    ? "Consultations"
                    : item === "prescriptions"
                      ? "Prescriptions"
                      : item === "analyses"
                        ? "Analyses"
                        : "Antécédents"}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* RESUME */}
        {tab === "resume" && (
          <>
            <View
              style={[
                patientFileStyles.kpisRow,
                isSmallScreen && patientFileStyles.kpisRowMobile,
              ]}
            >
              <View style={patientFileStyles.kpi}>
                <Text style={patientFileStyles.kpiLabel}>Taille</Text>

                <Text style={patientFileStyles.kpiVal}>
                  {patient.height} cm
                </Text>
              </View>

              <View style={patientFileStyles.kpi}>
                <Text style={patientFileStyles.kpiLabel}>Poids</Text>

                <Text style={patientFileStyles.kpiVal}>
                  {patient.weight} kg
                </Text>
              </View>

              <View style={patientFileStyles.kpi}>
                <Text style={patientFileStyles.kpiLabel}>IMC</Text>

                <Text style={patientFileStyles.kpiVal}>{bmi}</Text>
              </View>

              <View style={patientFileStyles.kpi}>
                <Text style={patientFileStyles.kpiLabel}>Groupe</Text>

                <Text style={patientFileStyles.kpiVal}>
                  {patient.bloodGroup}
                </Text>
              </View>
            </View>

            <View style={patientFileStyles.cardSection}>
              <Text style={patientFileStyles.sectionTitle}>
                Évolution du poids (kg)
              </Text>

              {WEIGHT_HISTORY.map((w) => (
                <View key={w.date} style={patientFileStyles.weightRow}>
                  <Text style={patientFileStyles.weightDate}>{w.date}</Text>

                  <Text style={patientFileStyles.weightVal}>{w.value} kg</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* CONSULTATIONS */}
        {tab === "consultations" && (
          <>
            {consultations.map((c) => (
              <View key={c.id} style={patientFileStyles.cardSection}>
                <View style={patientFileStyles.consRow}>
                  <View style={patientFileStyles.consIcon}>
                    <FileText color={COLORS.primary} size={18} />
                  </View>

                  <View style={patientFileStyles.flexOne}>
                    <Text style={patientFileStyles.consDate}>
                      {new Date(c.date).toLocaleDateString("fr-FR", {
                        dateStyle: "long",
                      })}
                    </Text>

                    <Text style={patientFileStyles.consTitle}>
                      {c.diagnosis}
                    </Text>

                    <Text style={patientFileStyles.consMeta}>
                      Motif: {c.reason} · {c.hospital}
                    </Text>

                    <View style={patientFileStyles.constantes}>
                      <Text>
                        Constantes : Tension {c.vitals.tension} · Température{" "}
                        {c.vitals.temperature}
                        °C · Poids {c.vitals.weight}kg
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}

        {/* PRESCRIPTIONS */}
        {tab === "prescriptions" && (
          <>
            {prescriptions.map((p) => (
              <View
                key={p.id}
                style={[
                  patientFileStyles.cardSectionRow,
                  isSmallScreen && patientFileStyles.cardSectionColumn,
                ]}
              >
                <View style={patientFileStyles.flexOne}>
                  <Text style={patientFileStyles.consDate}>
                    {new Date(p.date).toLocaleDateString("fr-FR")}
                  </Text>

                  <Text style={patientFileStyles.consTitle}>
                    {p.medications.map((m) => m.name).join(", ")}
                  </Text>
                </View>

                <View style={patientFileStyles.rowActions}>
                  <StatusBadge status={p.status as any} />

                  <TouchableOpacity
                    style={patientFileStyles.smallBtn}
                    activeOpacity={0.7}
                  >
                    <Download color={COLORS.primary} size={14} />

                    <Text style={patientFileStyles.smallBtnText}>PDF</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        {/* ANALYSES */}
        {tab === "analyses" && (
          <>
            {analyses.map((a) => (
              <View
                key={a.id}
                style={[
                  patientFileStyles.cardSectionRow,
                  isSmallScreen && patientFileStyles.cardSectionColumn,
                ]}
              >
                <View style={patientFileStyles.flexOne}>
                  <Text style={patientFileStyles.consTitle}>{a.type}</Text>

                  <Text style={patientFileStyles.consMeta}>
                    {a.laboratory} ·{" "}
                    {new Date(a.date).toLocaleDateString("fr-FR")}
                  </Text>
                </View>

                <View style={patientFileStyles.rowActions}>
                  <StatusBadge status={a.status as any} />

                  {a.status === "disponible" && (
                    <TouchableOpacity
                      style={patientFileStyles.smallBtn}
                      activeOpacity={0.7}
                    >
                      <Text style={patientFileStyles.smallBtnText}>Voir</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </>
        )}

        {/* ANTECEDENTS */}
        {tab === "antecedents" && (
          <View style={patientFileStyles.cardSection}>
            <Text style={patientFileStyles.subheading}>
              Maladies chroniques
            </Text>

            {patient.chronicConditions.length === 0 ? (
              <Text style={patientFileStyles.muted}>Aucune</Text>
            ) : (
              patient.chronicConditions.map((c) => <Text key={c}>{c}</Text>)
            )}

            <Text
              style={[
                patientFileStyles.subheading,
                {
                  marginTop: 14,
                },
              ]}
            >
              Allergies
            </Text>

            {patient.allergies.length === 0 ? (
              <Text style={patientFileStyles.muted}>Aucune connue</Text>
            ) : (
              patient.allergies.map((a) => <Text key={a}>{a}</Text>)
            )}

            <Text
              style={[
                patientFileStyles.subheading,
                {
                  marginTop: 14,
                },
              ]}
            >
              Contact d’urgence
            </Text>

            <Text>
              {patient.emergencyContact.name} — {patient.emergencyContact.phone}
            </Text>
          </View>
        )}
      </View>
    </SafeScreen>
  );
}

// REMPLACE CES STYLES UNIQUEMENT

const patientFileStyles = StyleSheet.create({
  container: {
    width: "100%",
    alignSelf: "center",
    paddingBottom: 40,
    paddingTop: 10,
  },

  flexOne: {
    flex: 1,
    width: "100%",
  },

  headerRow: {
    width: "100%",
    flexDirection: "column",
    marginBottom: 14,
  },

  headerMobile: {
    width: "100%",
  },

  headerContent: {
    width: "100%",
    marginBottom: 14,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
    width: "100%",
  },

  subtitle: {
    marginTop: 4,
    color: COLORS.textMuted,
    fontSize: 13,
    width: "100%",
  },

  actionsScroll: {
    width: "100%",
    paddingRight: 10,
  },

  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  actionPrimary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    flexShrink: 0,
    minWidth: 168,

    backgroundColor: COLORS.primary,

    paddingHorizontal: 12,
    paddingVertical: 12,

    borderRadius: 10,
  },

  actionPrimaryText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 6,
    fontSize: 13,
  },

  actionOutline: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    flexShrink: 0,
    minWidth: 136,

    borderWidth: 1,
    borderColor: COLORS.border,

    paddingHorizontal: 12,
    paddingVertical: 12,

    borderRadius: 10,

    marginLeft: 8,

    backgroundColor: "#fff",
  },

  actionOutlineText: {
    color: COLORS.primary,
    marginLeft: 6,
    fontWeight: "700",
    fontSize: 13,
  },

  actionGhost: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    flexShrink: 0,
    minWidth: 164,

    paddingHorizontal: 12,
    paddingVertical: 12,

    borderRadius: 10,

    marginLeft: 8,

    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#fff",
  },

  actionGhostText: {
    color: COLORS.primary,
    marginLeft: 6,
    fontSize: 13,
  },

  accessBanner: {
    width: "100%",

    flexDirection: "row",
    alignItems: "center",

    backgroundColor: COLORS.successBg,

    padding: 12,

    borderRadius: 12,

    marginBottom: 14,
  },

  accessText: {
    color: COLORS.primary,
    marginLeft: 8,
    flex: 1,
    fontSize: 13,
  },

  patientCard: {
    width: "100%",

    backgroundColor: COLORS.white,

    borderRadius: 14,

    padding: 14,

    marginBottom: 14,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  patientInner: {
    width: "100%",
    flexDirection: "column",
    alignItems: "flex-start",
  },

  patientInnerMobile: {
    width: "100%",
  },

  patientContent: {
    width: "100%",
    marginTop: 12,
  },

  patientName: {
    width: "100%",
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  patientMeta: {
    width: "100%",
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },

  badgesRow: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },

  badge: {
    backgroundColor: COLORS.bg,

    paddingHorizontal: 10,
    paddingVertical: 6,

    borderRadius: 16,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginRight: 8,
    marginBottom: 8,
  },

  badgeDanger: {
    backgroundColor: COLORS.warningBg,

    paddingHorizontal: 10,
    paddingVertical: 6,

    borderRadius: 16,

    borderWidth: 1,
    borderColor: "#FEE2E2",

    marginRight: 8,
    marginBottom: 8,
  },

  badgeText: {
    color: COLORS.text,
    fontWeight: "700",
    fontSize: 12,
  },

  tabsScroll: {
    width: "100%",
    marginBottom: 14,
  },

  tabsContainer: {
    flexDirection: "row",
    flexGrow: 0,
    alignSelf: "flex-start",
    paddingRight: 10,
  },

  tabBtn: {
    flexShrink: 0,
    paddingVertical: 10,
    paddingHorizontal: 14,

    borderRadius: 10,

    backgroundColor: "#F3F6F9",

    marginRight: 8,
  },

  tabActive: {
    backgroundColor: COLORS.primary,
  },

  tabText: {
    color: COLORS.text,
    fontWeight: "700",
    fontSize: 13,
  },

  tabTextActive: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },

  kpisRow: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 14,
  },

  kpisRowMobile: {
    width: "100%",
  },

  kpi: {
    width: "100%",

    backgroundColor: "#fff",

    padding: 14,

    borderRadius: 12,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginBottom: 10,
  },

  kpiLabel: {
    color: COLORS.textMuted,
    fontSize: 13,
  },

  kpiVal: {
    fontWeight: "800",
    marginTop: 6,
    color: COLORS.text,
    fontSize: 16,
  },

  cardSection: {
    width: "100%",

    backgroundColor: "#fff",

    borderRadius: 14,

    padding: 14,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginBottom: 14,
  },

  sectionTitle: {
    fontWeight: "800",
    marginBottom: 10,
    color: COLORS.text,
    fontSize: 15,
  },

  weightRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },

  weightDate: {
    color: COLORS.textSecondary,
  },

  weightVal: {
    fontWeight: "700",
    color: COLORS.text,
  },

  consRow: {
    width: "100%",
    flexDirection: "column",
  },

  consIcon: {
    width: 46,
    height: 46,

    borderRadius: 12,

    backgroundColor: COLORS.softBlue,

    alignItems: "center",
    justifyContent: "center",

    marginBottom: 12,
  },

  consDate: {
    color: COLORS.textMuted,
    fontSize: 12,
  },

  consTitle: {
    fontWeight: "800",
    color: COLORS.text,
    marginTop: 2,
    fontSize: 14,
  },

  consMeta: {
    color: COLORS.textSecondary,
    marginTop: 3,
    lineHeight: 18,
  },

  constantes: {
    width: "100%",

    marginTop: 10,

    backgroundColor: "#F3F6F9",

    padding: 10,

    borderRadius: 10,
  },

  cardSectionRow: {
    width: "100%",

    flexDirection: "column",

    alignItems: "flex-start",

    backgroundColor: "#fff",

    borderRadius: 14,

    padding: 14,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginBottom: 14,
  },

  cardSectionColumn: {
    width: "100%",
  },

  rowActions: {
    width: "100%",

    flexDirection: "row",

    alignItems: "center",

    marginTop: 12,
  },

  smallBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 16,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginLeft: 8,
  },

  smallBtnText: {
    color: COLORS.primary,
    fontWeight: "700",
    marginLeft: 4,
    fontSize: 12,
  },

  subheading: {
    fontWeight: "700",
    marginBottom: 8,
    color: COLORS.text,
  },

  muted: {
    color: COLORS.textMuted,
  },
});
