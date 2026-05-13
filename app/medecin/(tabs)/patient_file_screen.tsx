import { useNavigation } from "@react-navigation/native";
import { useLocalSearchParams } from "expo-router";
import { FlaskConical, Pill, Plus, ShieldCheck } from "lucide-react-native";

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
import { UserAvatar } from "../../../components/UserAvatar";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";

import { PATIENTS, calcAge } from "../../../src/data/mock";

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
  const { horizontalPadding } = useResponsiveLayout();

  const { width } = useWindowDimensions();

  const { patientId } = useLocalSearchParams();

  const goToConsultation = () => {
    navigation.navigate("Consultation", { patientId } as any);
  };

  const goToPrescription = () => {
    navigation.navigate("Prescription", { patientId } as any);
  };

  const goToAnalyse = () => {
    navigation.navigate("Consultation", {
      patientId,
      mode: "analysis",
    } as any);
  };

  const [tab, setTab] = useState<
    "resume" | "consultations" | "prescriptions" | "analyses" | "antecedents"
  >("resume");

  const patient = useMemo(() => {
    return PATIENTS.find((p) => p.id === patientId) ?? PATIENTS[0];
  }, [patientId]);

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

          {/* ACTIONS */}
          <ScrollView
            horizontal
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={patientFileStyles.actionsScroll}
          >
            <View style={patientFileStyles.actionsRow}>
              {/* CONSULTATION */}
              <TouchableOpacity
                style={patientFileStyles.actionPrimary}
                activeOpacity={0.7}
                onPress={goToConsultation}
              >
                <Plus color="#fff" size={14} />

                <Text style={patientFileStyles.actionPrimaryText}>
                  Nouvelle consultation
                </Text>
              </TouchableOpacity>

              {/* PRESCRIPTION */}
              <TouchableOpacity
                style={patientFileStyles.actionOutline}
                activeOpacity={0.7}
                onPress={goToPrescription}
              >
                <Pill color={COLORS.primary} size={14} />

                <Text style={patientFileStyles.actionOutlineText}>
                  Prescription
                </Text>
              </TouchableOpacity>

              {/* ANALYSE */}
              <TouchableOpacity
                style={patientFileStyles.actionGhost}
                activeOpacity={0.7}
                onPress={goToAnalyse}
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

        {/* PATIENT */}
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
                    N° MCB-{patient.id.toUpperCase()}-2025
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
          nestedScrollEnabled={true}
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
          </>
        )}
      </View>
    </SafeScreen>
  );
}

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
  },

  subtitle: {
    marginTop: 4,
    color: COLORS.textMuted,
    fontSize: 13,
  },

  actionsScroll: {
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

    backgroundColor: COLORS.primary,

    paddingHorizontal: 14,
    paddingVertical: 12,

    borderRadius: 12,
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

    borderWidth: 1,
    borderColor: COLORS.border,

    paddingHorizontal: 14,
    paddingVertical: 12,

    borderRadius: 12,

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

    paddingHorizontal: 14,
    paddingVertical: 12,

    borderRadius: 12,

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
    backgroundColor: COLORS.white,

    borderRadius: 14,

    padding: 14,

    marginBottom: 14,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  patientInner: {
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
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  patientMeta: {
    color: COLORS.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },

  badgesRow: {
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
    marginBottom: 14,
  },

  tabsContainer: {
    flexDirection: "row",
    paddingRight: 10,
  },

  tabBtn: {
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
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  kpisRowMobile: {
    flexDirection: "column",
  },

  kpi: {
    width: "48%",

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
});
