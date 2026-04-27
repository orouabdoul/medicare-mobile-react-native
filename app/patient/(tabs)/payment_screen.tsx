import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
} from "react-native";

/* =========================
   TYPES
========================= */
type Payment = {
  id: string;
  patientId: string;
  description: string;
  amount: number;
  date: string;
  status: "a_payer" | "paye";
  method?: string;
  reference?: string;
};

/* =========================
   MOCK DATA
========================= */
const PATIENT_ID = "p1";

const PAYMENTS: Payment[] = [
  {
    id: "pay-1",
    patientId: "p1",
    description: "Consultation générale",
    amount: 5000,
    date: "2026-04-20",
    status: "a_payer",
  },
  {
    id: "pay-2",
    patientId: "p1",
    description: "Analyse sanguine",
    amount: 12000,
    date: "2026-04-18",
    status: "paye",
    method: "MTN Mobile Money",
  },
];

const formatFCFA = (n: number) =>
  n.toLocaleString("fr-FR") + " FCFA";

/* =========================
   COMPONENT
========================= */
export default function Paiements() {
  const [list, setList] = useState<Payment[]>(
    PAYMENTS.filter((p) => p.patientId === PATIENT_ID)
  );
  const [selected, setSelected] = useState<Payment | null>(null);
  const [method, setMethod] = useState<
    "MTN Mobile Money" | "Moov Money" | "Carte"
  >("MTN Mobile Money");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"apayer" | "historique">("apayer");

  const aPayer = list.filter((p) => p.status === "a_payer");
  const historique = list.filter((p) => p.status !== "a_payer");

  const total = useMemo(
    () => aPayer.reduce((s, p) => s + p.amount, 0),
    [aPayer]
  );

  const submit = () => {
    if (!selected) return;

    setLoading(true);

    setTimeout(() => {
      setList((arr) =>
        arr.map((p) =>
          p.id === selected.id
            ? {
                ...p,
                status: "paye",
                method,
                reference:
                  "REF-" +
                  Math.random().toString(36).slice(2, 8).toUpperCase(),
              }
            : p
        )
      );

      setLoading(false);
      setSelected(null);
      setPhone("");
    }, 1500);
  };

  /* =========================
     RENDER ITEM
  ========================= */
  const renderItem = ({ item }: { item: Payment }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.description}</Text>
      <Text style={styles.sub}>
        Émise le {item.date}
      </Text>

      <View style={styles.row}>
        <Text style={styles.amount}>
          {formatFCFA(item.amount)}
        </Text>

        {item.status === "a_payer" && (
          <TouchableOpacity
            style={styles.payBtn}
            onPress={() => setSelected(item)}
          >
            <Text style={styles.payText}>
              Payer
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.header}>
        Paiements
      </Text>

      {/* SOLDE */}
      <View style={styles.balance}>
        <Text style={styles.balanceLabel}>
          Solde dû total
        </Text>
        <Text style={styles.balanceAmount}>
          {formatFCFA(total)}
        </Text>
        <Text style={styles.balanceSub}>
          {aPayer.length} facture(s)
        </Text>
      </View>

      {/* TABS */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setTab("apayer")}>
          <Text style={tab === "apayer" ? styles.activeTab : styles.tab}>
            À payer
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTab("historique")}>
          <Text style={tab === "historique" ? styles.activeTab : styles.tab}>
            Historique
          </Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <FlatList
        data={tab === "apayer" ? aPayer : historique}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />

      {/* MODAL */}
      <Modal visible={!!selected} animationType="slide">
        <View style={styles.modal}>
          {selected && (
            <>
              <Text style={styles.modalTitle}>
                Paiement
              </Text>

              <Text style={styles.amountBig}>
                {formatFCFA(selected.amount)}
              </Text>

              {/* METHOD */}
              <View style={styles.row}>
                {["MTN Mobile Money", "Moov Money", "Carte"].map((m) => (
                  <TouchableOpacity
                    key={m}
                    onPress={() => setMethod(m as any)}
                    style={[
                      styles.method,
                      method === m && styles.methodActive,
                    ]}
                  >
                    <Text>{m}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* INPUT */}
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder={
                  method === "Carte"
                    ? "Numéro carte"
                    : "Téléphone"
                }
                style={styles.input}
              />

              {/* ACTION */}
              <TouchableOpacity
                style={styles.confirm}
                onPress={submit}
                disabled={!phone || loading}
              >
                <Text style={styles.confirmText}>
                  {loading ? "Traitement..." : "Confirmer"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setSelected(null)}>
                <Text style={{ textAlign: "center", marginTop: 10 }}>
                  Annuler
                </Text>
              </TouchableOpacity>
            </>
          )}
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

  header: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },

  balance: {
    backgroundColor: "#2563eb",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  balanceLabel: { color: "#fff" },
  balanceAmount: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  balanceSub: { color: "#fff" },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },

  tab: { color: "#888" },
  activeTab: { color: "#2563eb", fontWeight: "bold" },

  card: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
  },

  title: { fontWeight: "bold" },
  sub: { color: "#666", fontSize: 12 },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  amount: { fontWeight: "bold" },

  payBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },

  payText: { color: "#fff" },

  modal: { flex: 1, padding: 20, justifyContent: "center" },

  modalTitle: { fontSize: 18, fontWeight: "bold", textAlign: "center" },

  amountBig: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },

  method: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,
  },

  methodActive: {
    backgroundColor: "#e0edff",
    borderColor: "#2563eb",
  },

  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    marginTop: 15,
  },

  confirm: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
  },

  confirmText: { color: "#fff", textAlign: "center" },
});