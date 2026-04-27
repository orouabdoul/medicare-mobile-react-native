import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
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
  bloodGroup: string;
};

type Consultation = {
  id: string;
  doctorId: string;
  patientId: string;
  date: string;
};

/* =========================
   MOCK DATA
========================= */
const DOCTOR_ID = "d1";

const PATIENTS: Patient[] = [
  {
    id: "p1",
    firstName: "Jean",
    lastName: "Doe",
    birthDate: "1990-01-01",
    bloodGroup: "O+",
  },
  {
    id: "p2",
    firstName: "Aminata",
    lastName: "Diallo",
    birthDate: "1995-05-10",
    bloodGroup: "A+",
  },
];

const CONSULTATIONS: Consultation[] = [
  {
    id: "c1",
    doctorId: "d1",
    patientId: "p1",
    date: "2026-04-20",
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
export default function MesPatients() {
  const [query, setQuery] = useState("");

  const myPatientIds = [
    ...new Set(
      CONSULTATIONS.filter((c) => c.doctorId === DOCTOR_ID).map(
        (c) => c.patientId
      )
    ),
  ];

  const myPatients = PATIENTS.filter((p) =>
    myPatientIds.includes(p.id)
  );

  const filtered = useMemo(() => {
    return myPatients.filter((p) =>
      `${p.firstName} ${p.lastName}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  }, [query]);

  const renderItem = ({ item }: { item: Patient }) => {
    const consults = CONSULTATIONS.filter(
      (c) => c.patientId === item.id
    );

    const last =
      consults.sort(
        (a, b) =>
          +new Date(b.date) - +new Date(a.date)
      )[0];

    return (
      <View style={styles.card}>
        <Text style={styles.name}>
          {item.firstName} {item.lastName}
        </Text>

        <Text style={styles.sub}>
          {calcAge(item.birthDate)} ans · {item.bloodGroup}
        </Text>

        <Text style={styles.small}>
          Dernière consultation :{" "}
          {last
            ? new Date(last.date).toLocaleDateString()
            : "—"}
        </Text>

        <Text style={styles.small}>
          {consults.length} consultation(s)
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>
            Voir dossier →
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>Mes patients</Text>

      <Text style={styles.subtitle}>
        {myPatients.length} patient(s) suivi(s)
      </Text>

      {/* SEARCH */}
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Rechercher un patient..."
        style={styles.input}
      />

      {/* LIST */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucun patient trouvé.
          </Text>
        }
      />
    </View>
  );
}

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#666",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },

  sub: {
    color: "#666",
  },

  small: {
    fontSize: 12,
    color: "#888",
  },

  button: {
    marginTop: 10,
    alignSelf: "flex-end",
    backgroundColor: "#2563eb",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 12,
  },

  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "#888",
  },
});