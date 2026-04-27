import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

/* =========================
   TYPES
========================= */
type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  sex: "M" | "F";
  height: number;
  weight: number;
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
  emergencyContact: { name: string; phone: string };
};

type Consultation = {
  id: string;
  patientId: string;
  date: string;
  diagnosis: string;
  reason: string;
};

/* =========================
   MOCK DATA
========================= */
const PATIENT: Patient = {
  id: "p1",
  firstName: "Jean",
  lastName: "Doe",
  birthDate: "1990-01-01",
  sex: "M",
  height: 175,
  weight: 70,
  bloodGroup: "O+",
  allergies: ["Pénicilline"],
  chronicConditions: ["Diabète"],
  emergencyContact: { name: "Marie Doe", phone: "+22900000000" },
};

const CONSULTATIONS: Consultation[] = [
  {
    id: "c1",
    patientId: "p1",
    date: "2026-04-20",
    diagnosis: "Fièvre",
    reason: "Fatigue",
  },
];

/* =========================
   HELPERS
========================= */
const calcAge = (birth: string) =>
  new Date().getFullYear() - new Date(birth).getFullYear();

/* =========================
   COMPONENT
========================= */
export default function DossierPatient() {
  const [tab, setTab] = useState<
    "resume" | "consultations" | "antecedents"
  >("resume");

  const bmi = (
    PATIENT.weight /
    Math.pow(PATIENT.height / 100, 2)
  ).toFixed(1);

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>
        {PATIENT.firstName} {PATIENT.lastName}
      </Text>

      <Text style={styles.sub}>
        {calcAge(PATIENT.birthDate)} ans ·{" "}
        {PATIENT.sex === "F" ? "Femme" : "Homme"}
      </Text>

      {/* BADGES */}
      <View style={styles.row}>
        <Text style={styles.badge}>
          Groupe {PATIENT.bloodGroup}
        </Text>
      </View>

      {/* TABS */}
      <View style={styles.tabs}>
        {["resume", "consultations", "antecedents"].map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t as any)}>
            <Text style={tab === t ? styles.activeTab : styles.tab}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CONTENT */}
      {tab === "resume" && (
        <View>
          <Text>Poids: {PATIENT.weight} kg</Text>
          <Text>Taille: {PATIENT.height} cm</Text>
          <Text>IMC: {bmi}</Text>
        </View>
      )}

      {tab === "consultations" && (
        <View>
          {CONSULTATIONS.map((c) => (
            <View key={c.id} style={styles.card}>
              <Text>{c.date}</Text>
              <Text>{c.diagnosis}</Text>
              <Text>{c.reason}</Text>
            </View>
          ))}
        </View>
      )}

      {tab === "antecedents" && (
        <View>
          <Text>Maladies :</Text>
          {PATIENT.chronicConditions.map((c) => (
            <Text key={c}>{c}</Text>
          ))}

          <Text>Allergies :</Text>
          {PATIENT.allergies.map((a) => (
            <Text key={a}>{a}</Text>
          ))}

          <Text>
            Contact : {PATIENT.emergencyContact.name}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  title: { fontSize: 22, fontWeight: "bold" },
  sub: { color: "#666", marginBottom: 10 },

  row: { flexDirection: "row", marginBottom: 10 },

  badge: {
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: 6,
    borderRadius: 10,
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 15,
  },

  tab: { color: "#888" },
  activeTab: { color: "#2563eb", fontWeight: "bold" },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
});