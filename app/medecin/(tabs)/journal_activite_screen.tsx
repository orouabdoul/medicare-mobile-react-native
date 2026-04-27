// Journal d'activité médecin — tableau chronologique + filtres + export (React Native)
import {
    FileText,
    FlaskConical,
    Pill,
    Search,
    ShieldCheck,
} from "lucide-react-native";
import { useState } from "react";
import {
    FlatList,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { DOCTOR_JOURNAL, JournalEntry } from "../../../src/data/mock";

const TYPE_META: Record<JournalEntry["type"], { icon: any; label: string }> = {
  consultation: { icon: FileText, label: "Consultation" },
  prescription: { icon: Pill, label: "Prescription" },
  analyse: { icon: FlaskConical, label: "Analyse" },
  acces: { icon: ShieldCheck, label: "Accès" },
};

export default function JournalActivite() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | JournalEntry["type"]>(
    "all",
  );

  const filtered = DOCTOR_JOURNAL.filter(
    (j: JournalEntry) =>
      (typeFilter === "all" || j.type === typeFilter) &&
      (j.patientName.toLowerCase().includes(query.toLowerCase()) ||
        j.action.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", padding: 16 }}>
      {/* HEADER */}
      <View style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>
          Journal d&#39;activité
        </Text>
        <Text style={{ fontSize: 12, color: "#6b7280" }}>
          Historique des actions médicales
        </Text>
      </View>

      {/* SEARCH */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#f3f4f6",
          borderRadius: 12,
          paddingHorizontal: 12,
          marginBottom: 12,
        }}
      >
        <Search size={16} color="#6b7280" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Rechercher…"
          style={{ flex: 1, padding: 10 }}
        />
      </View>

      {/* FILTERS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 12 }}
      >
        <FilterChip
          active={typeFilter === "all"}
          label="Tous"
          onPress={() => setTypeFilter("all")}
        />

        {Object.keys(TYPE_META).map((k) => (
          <FilterChip
            key={k}
            active={typeFilter === k}
            label={TYPE_META[k as JournalEntry["type"]].label}
            onPress={() => setTypeFilter(k as JournalEntry["type"])}
          />
        ))}
      </ScrollView>

      {/* LIST */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text
            style={{ textAlign: "center", marginTop: 20, color: "#6b7280" }}
          >
            Aucune entrée trouvée
          </Text>
        }
        renderItem={({ item }) => {
          const meta = TYPE_META[item.type];

          return (
            <View
              style={{
                padding: 12,
                borderBottomWidth: 1,
                borderColor: "#eee",
              }}
            >
              <Text style={{ fontSize: 12, color: "#6b7280" }}>
                {item.date}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 4,
                }}
              >
                <meta.icon size={14} color="#3b82f6" />
                <Text style={{ marginLeft: 6, fontWeight: "600" }}>
                  {meta.label}
                </Text>
              </View>

              <Text style={{ marginTop: 4, fontWeight: "500" }}>
                {item.action}
              </Text>

              <Text style={{ fontSize: 12, color: "#6b7280" }}>
                {item.patientName}
              </Text>

              <Text style={{ fontSize: 12, color: "#9ca3af" }}>
                {item.result}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

/* CHIP FILTER */
function FilterChip({
  active,
  label,
  onPress,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 8,
        backgroundColor: active ? "#2563eb" : "#f3f4f6",
      }}
    >
      <Text style={{ color: active ? "#fff" : "#6b7280", fontSize: 12 }}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}
