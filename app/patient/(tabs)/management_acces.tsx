import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  Pressable,
  StyleSheet,
} from "react-native";

/* =========================
   TYPES
========================= */
type AccessGrant = {
  id: string;
  doctorId: string;
  level: "lecture" | "ecriture";
  startDate: string;
  endDate: string;
  status: "actif" | "revoque";
};

type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  hospital: string;
  online?: boolean;
};

/* =========================
   MOCK DATA
========================= */
const DOCTORS: Doctor[] = [
  {
    id: "d1",
    firstName: "Jean",
    lastName: "Dupont",
    specialty: "Cardiologue",
    hospital: "CNHU",
    online: true,
  },
  {
    id: "d2",
    firstName: "Aminata",
    lastName: "Diallo",
    specialty: "Généraliste",
    hospital: "Clinique Akpakpa",
  },
];

const ACCESS_GRANTS: AccessGrant[] = [
  {
    id: "ag-1",
    doctorId: "d1",
    level: "lecture",
    startDate: "2026-04-20",
    endDate: "2026-04-25",
    status: "actif",
  },
];

const getDoctor = (id: string) =>
  DOCTORS.find((d) => d.id === id);

/* =========================
   COMPONENT
========================= */
export default function GestionAcces() {
  const [grants, setGrants] = useState<AccessGrant[]>(ACCESS_GRANTS);
  const [grantOpen, setGrantOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [level, setLevel] = useState<"lecture" | "ecriture">("lecture");
  const [duration, setDuration] = useState<string>("24h");

  /* =========================
     ACTIONS
  ========================= */
  const handleRevoke = (id: string) => {
    setGrants((g) =>
      g.map((x) =>
        x.id === id ? { ...x, status: "revoque" } : x
      )
    );
  };

  const handleGrant = () => {
    if (!selectedDoctor) return;

    const now = new Date();
    const end = new Date(now);

    if (duration === "1h") end.setHours(end.getHours() + 1);
    else if (duration === "6h") end.setHours(end.getHours() + 6);
    else if (duration === "24h") end.setHours(end.getHours() + 24);
    else if (duration === "7j") end.setDate(end.getDate() + 7);
    else if (duration === "30j") end.setDate(end.getDate() + 30);
    else end.setFullYear(end.getFullYear() + 1);

    const newGrant: AccessGrant = {
      id: `ag-${Date.now()}`,
      doctorId: selectedDoctor,
      level,
      startDate: now.toISOString().split("T")[0],
      endDate: end.toISOString().split("T")[0],
      status: "actif",
    };

    setGrants((g) => [...g, newGrant]);

    setGrantOpen(false);
    setSelectedDoctor("");
    setLevel("lecture");
    setDuration("24h");
  };

  /* =========================
     RENDER ITEM
  ========================= */
  const renderItem = ({ item }: { item: AccessGrant }) => {
    const d = getDoctor(item.doctorId);
    if (!d) return null;

    return (
      <View style={styles.card}>
        <Text style={styles.name}>
          Dr. {d.firstName} {d.lastName}
        </Text>

        <Text style={styles.sub}>
          {d.specialty} · {d.hospital}
        </Text>

        <Text style={styles.meta}>
          Du {item.startDate} au {item.endDate}
        </Text>

        {item.status === "actif" && (
          <TouchableOpacity onPress={() => handleRevoke(item.id)}>
            <Text style={styles.revoke}>
              Révoquer l&#39;accès
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  /* =========================
     UI
  ========================= */
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>
          Gestion des accès
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setGrantOpen(true)}
        >
          <Text style={styles.buttonText}>
            Accorder un accès
          </Text>
        </TouchableOpacity>
      </View>

      {/* LISTE */}
      <FlatList
        data={grants}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* MODAL */}
      <Modal visible={grantOpen} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>
            Accorder un accès
          </Text>

          {/* DOCTORS */}
          {DOCTORS.map((d) => (
            <Pressable
              key={d.id}
              onPress={() => setSelectedDoctor(d.id)}
              style={[
                styles.doctorItem,
                selectedDoctor === d.id &&
                  styles.selectedDoctor,
              ]}
            >
              <Text>
                Dr. {d.firstName} {d.lastName}
              </Text>
            </Pressable>
          ))}

          {/* LEVEL */}
          <View style={styles.row}>
            <TouchableOpacity onPress={() => setLevel("lecture")}>
              <Text>Lecture</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setLevel("ecriture")}>
              <Text>Écriture</Text>
            </TouchableOpacity>
          </View>

          {/* ACTIONS */}
          <View style={styles.row}>
            <TouchableOpacity onPress={() => setGrantOpen(false)}>
              <Text>Annuler</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleGrant}>
              <Text>Valider</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  title: { fontSize: 20, fontWeight: "bold" },

  button: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 20,
  },

  buttonText: { color: "#fff" },

  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#fff",
    marginBottom: 10,
  },

  name: { fontWeight: "bold" },
  sub: { color: "#666" },
  meta: { fontSize: 12 },

  revoke: { color: "red", marginTop: 10 },

  modal: { flex: 1, padding: 20 },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },

  doctorItem: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 8,
  },

  selectedDoctor: {
    borderColor: "#2563eb",
    backgroundColor: "#e0edff",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
});