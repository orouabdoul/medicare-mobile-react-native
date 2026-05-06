import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeScreen } from "../../../components/SafeScreen";
import { UserAvatar } from "../../../components/UserAvatar";
import { StatusBadge } from "../../../components/StatusBadge";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import {
  PATIENTS,
  CONSULTATIONS,
  PRESCRIPTIONS,
  ANALYSES,
  WEIGHT_HISTORY,
  calcAge,
} from "../../../src/data/mock";
import {
  ShieldCheck,
  Plus,
  Download,
  Pill,
  FlaskConical,
  FileText,
} from "lucide-react-native";

export default function DossierPatient() {
  const { contentWidth, horizontalPadding } = useResponsiveLayout();
  // use first patient for demo (routing not present in RN here)
  const patient = PATIENTS[0];

  const consultations = CONSULTATIONS.filter((c) => c.patientId === patient.id);
  const prescriptions = PRESCRIPTIONS.filter((p) => p.patientId === patient.id);
  const analyses = ANALYSES.filter((a) => a.patientId === patient.id);
  const bmi = (patient.weight / Math.pow(patient.height / 100, 2)).toFixed(1);

  const [tab, setTab] = useState<
    "resume" | "consultations" | "prescriptions" | "analyses" | "antecedents"
  >("resume");

  const accessExpiry = new Date();
  accessExpiry.setHours(accessExpiry.getHours() + 24);

  return (
    <SafeScreen>
      <View
        style={{
          width: contentWidth,
          maxWidth: 1040,
          alignSelf: "center",
          paddingHorizontal: horizontalPadding,
          paddingBottom: 40,
        }}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>
              Dossier de {patient.firstName} {patient.lastName}
            </Text>
            <Text style={styles.subtitle}>Vue médecin — accès autorisé.</Text>
          </View>
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionPrimary}>
              <Plus color="#fff" size={14} />
              <Text style={styles.actionPrimaryText}>
                {" "}
                Nouvelle consultation
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionOutline}>
              <Pill color="#1A6B8A" size={14} />
              <Text style={styles.actionOutlineText}> Prescription</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionGhost}>
              <FlaskConical color="#1A6B8A" size={14} />
              <Text style={styles.actionGhostText}> Demander analyse</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.accessBanner}>
          <ShieldCheck color="#2ECC8A" size={14} />
          <Text style={styles.accessText}>
            {" "}
            Acces autorise jusqu au {accessExpiry.toLocaleString("fr-FR")}
          </Text>
        </View>

        <View style={styles.patientCard}>
          <View style={styles.patientInner}>
            <UserAvatar
              name={`${patient.firstName} ${patient.lastName}`}
              size="xl"
            />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={styles.patientName}>
                {patient.firstName} {patient.lastName}
              </Text>
              <Text style={styles.patientMeta}>
                {calcAge(patient.birthDate)} ans ·{" "}
                {patient.sex === "F" ? "Femme" : "Homme"} · {patient.address}
              </Text>
              <View style={styles.badgesRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    Groupe {patient.bloodGroup}
                  </Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    N° MCB-{patient.id.toUpperCase()}-2025
                  </Text>
                </View>
                {patient.allergies.length > 0 && (
                  <View style={styles.badgeDanger}>
                    <Text style={styles.badgeText}>
                      ⚠ {patient.allergies.join(", ")}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>

        <View style={styles.tabsRow}>
          <TouchableOpacity
            onPress={() => setTab("resume")}
            style={[styles.tabBtn, tab === "resume" && styles.tabActive]}
          >
            <Text
              style={tab === "resume" ? styles.tabTextActive : styles.tabText}
            >
              Résumé
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("consultations")}
            style={[styles.tabBtn, tab === "consultations" && styles.tabActive]}
          >
            <Text
              style={
                tab === "consultations" ? styles.tabTextActive : styles.tabText
              }
            >
              Consultations
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("prescriptions")}
            style={[styles.tabBtn, tab === "prescriptions" && styles.tabActive]}
          >
            <Text
              style={
                tab === "prescriptions" ? styles.tabTextActive : styles.tabText
              }
            >
              Prescriptions
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("analyses")}
            style={[styles.tabBtn, tab === "analyses" && styles.tabActive]}
          >
            <Text
              style={tab === "analyses" ? styles.tabTextActive : styles.tabText}
            >
              Analyses
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("antecedents")}
            style={[styles.tabBtn, tab === "antecedents" && styles.tabActive]}
          >
            <Text
              style={
                tab === "antecedents" ? styles.tabTextActive : styles.tabText
              }
            >
              Antécédents
            </Text>
          </TouchableOpacity>
        </View>

        {tab === "resume" && (
          <View>
            <View style={styles.kpisRow}>
              <View style={styles.kpi}>
                <Text style={styles.kpiLabel}>Taille</Text>
                <Text style={styles.kpiVal}>{patient.height} cm</Text>
              </View>
              <View style={styles.kpi}>
                <Text style={styles.kpiLabel}>Poids</Text>
                <Text style={styles.kpiVal}>{patient.weight} kg</Text>
              </View>
              <View style={styles.kpi}>
                <Text style={styles.kpiLabel}>IMC</Text>
                <Text style={styles.kpiVal}>{bmi}</Text>
              </View>
              <View style={styles.kpi}>
                <Text style={styles.kpiLabel}>Groupe</Text>
                <Text style={styles.kpiVal}>{patient.bloodGroup}</Text>
              </View>
            </View>

            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>Évolution du poids (kg)</Text>
              {WEIGHT_HISTORY.map((w) => (
                <View key={w.date} style={styles.weightRow}>
                  <Text style={styles.weightDate}>{w.date}</Text>
                  <Text style={styles.weightVal}>{w.value} kg</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {tab === "consultations" && (
          <View>
            {consultations.map((c) => (
              <View key={c.id} style={styles.cardSection}>
                <View style={styles.consRow}>
                  <View style={styles.consIcon}>
                    <FileText color="#1A6B8A" size={18} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.consDate}>
                      {new Date(c.date).toLocaleDateString("fr-FR", {
                        dateStyle: "long",
                      })}
                    </Text>
                    <Text style={styles.consTitle}>{c.diagnosis}</Text>
                    <Text style={styles.consMeta}>
                      Motif: {c.reason} · {c.hospital}
                    </Text>
                    <View style={styles.constantes}>
                      <Text>
                        Constantes: Tension {c.vitals.tension} · Temp.{" "}
                        {c.vitals.temperature}°C · Poids {c.vitals.weight}kg
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {tab === "prescriptions" && (
          <View>
            {prescriptions.map((p) => (
              <View key={p.id} style={styles.cardSectionRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.consDate}>
                    {new Date(p.date).toLocaleDateString("fr-FR")}
                  </Text>
                  <Text>{p.medications.map((m) => m.name).join(", ")}</Text>
                </View>
                <StatusBadge status={p.status as any} />
                <TouchableOpacity style={styles.smallBtn}>
                  <Download color="#1A6B8A" size={14} />
                  <Text style={styles.smallBtnText}> PDF</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {tab === "analyses" && (
          <View>
            {analyses.map((a) => (
              <View key={a.id} style={styles.cardSectionRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.consTitle}>{a.type}</Text>
                  <Text style={styles.consMeta}>
                    {a.laboratory} ·{" "}
                    {new Date(a.date).toLocaleDateString("fr-FR")}
                  </Text>
                </View>
                <StatusBadge status={a.status as any} />
                {a.status === "disponible" && (
                  <TouchableOpacity style={styles.smallBtn}>
                    <Text style={styles.smallBtnText}>Voir</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}

        {tab === "antecedents" && (
          <View style={styles.cardSection}>
            <Text style={styles.subheading}>Maladies chroniques</Text>
            {patient.chronicConditions.length === 0 ? (
              <Text style={styles.muted}>Aucune</Text>
            ) : (
              patient.chronicConditions.map((c) => <Text key={c}>{c}</Text>)
            )}
            <Text style={[styles.subheading, { marginTop: 12 }]}>
              Allergies
            </Text>
            {patient.allergies.length === 0 ? (
              <Text style={styles.muted}>Aucune connue</Text>
            ) : (
              patient.allergies.map((a) => <Text key={a}>{a}</Text>)
            )}
            <Text style={[styles.subheading, { marginTop: 12 }]}>
              Contact d urgence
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

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F9FC" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: { fontSize: 20, fontWeight: "800", color: "#1C2B3A" },
  subtitle: { color: "#8A9BB0" },
  actionsRow: { flexDirection: "row", gap: 8 },
  actionPrimary: {
    backgroundColor: "#1A6B8A",
    padding: 8,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  actionPrimaryText: { color: "#fff", fontWeight: "700", marginLeft: 6 },
  actionOutline: {
    borderWidth: 1,
    borderColor: "#E8EDF2",
    padding: 8,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  actionOutlineText: { color: "#1A6B8A", marginLeft: 6, fontWeight: "700" },
  actionGhost: {
    padding: 8,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 8,
  },
  actionGhostText: { color: "#1A6B8A", marginLeft: 6 },

  accessBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ECFDF5",
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  accessText: { color: "#1A6B8A", marginLeft: 8 },

  patientCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  patientInner: { flexDirection: "row", alignItems: "center" },
  patientName: { fontSize: 18, fontWeight: "800" },
  patientMeta: { color: "#6B7280" },
  badgesRow: { flexDirection: "row", marginTop: 8, gap: 8 },
  badge: {
    backgroundColor: "#F7F9FC",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    marginRight: 8,
  },
  badgeDanger: {
    backgroundColor: "#FFF7ED",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#FEE2E2",
    marginRight: 8,
  },
  badgeText: { color: "#1C2B3A", fontWeight: "700" },

  tabsRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  tabBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#F3F6F9",
  },
  tabActive: { backgroundColor: "#1A6B8A" },
  tabText: { color: "#1C2B3A", fontWeight: "700" },
  tabTextActive: { color: "#fff", fontWeight: "700" },

  kpisRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  kpi: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    flex: 1,
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  kpiLabel: { color: "#8A9BB0" },
  kpiVal: { fontWeight: "800", marginTop: 6 },

  cardSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    marginBottom: 12,
  },
  sectionTitle: { fontWeight: "800", marginBottom: 8 },
  weightRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  weightDate: { color: "#6B7280" },
  weightVal: { fontWeight: "700" },

  consRow: { flexDirection: "row", gap: 12, alignItems: "flex-start" },
  consIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#EAF4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  consDate: { color: "#8A9BB0" },
  consTitle: { fontWeight: "800" },
  consMeta: { color: "#6B7280" },
  constantes: {
    marginTop: 8,
    backgroundColor: "#F3F6F9",
    padding: 8,
    borderRadius: 8,
  },

  cardSectionRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    marginBottom: 12,
  },
  smallBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    marginLeft: 8,
  },
  smallBtnText: { color: "#1A6B8A", fontWeight: "700" },

  subheading: { fontWeight: "700", marginBottom: 6 },
  muted: { color: "#8A9BB0" },
});
