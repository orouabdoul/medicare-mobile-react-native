import React, { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeScreen } from "../../../components/SafeScreen";
import {
  Download,
  Search,
  FileText,
  Pill,
  FlaskConical,
  ShieldCheck,
} from "lucide-react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { DOCTOR_JOURNAL } from "../../../src/data/mock";

const TYPE_META: Record<string, { icon: any; color: string; label: string }> = {
  consultation: { icon: FileText, color: "#EAF4F7", label: "Consultation" },
  prescription: { icon: Pill, color: "#FFF7ED", label: "Prescription" },
  analyse: { icon: FlaskConical, color: "#EFF6FF", label: "Analyse" },
  acces: { icon: ShieldCheck, color: "#ECFDF5", label: "Accès" },
};

export default function JournalActivite() {
  const { contentWidth, horizontalPadding } = useResponsiveLayout();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | string>("all");

  const filtered = useMemo(() => {
    return DOCTOR_JOURNAL.filter((j) => {
      const matchesType = typeFilter === "all" || j.type === typeFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        j.patientName.toLowerCase().includes(q) ||
        j.action.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [query, typeFilter]);

  const types = useMemo(
    () => Array.from(new Set(DOCTOR_JOURNAL.map((j) => j.type))),
    [],
  );

  const renderItem = ({ item }: { item: (typeof DOCTOR_JOURNAL)[0] }) => {
    const meta = TYPE_META[item.type] ?? {
      icon: FileText,
      color: "#F3F4F6",
      label: item.type,
    };
    const Icon = meta.icon;
    return (
      <View style={styles.row}>
        <Text style={styles.colDate}>{item.date}</Text>
        <View style={styles.colType}>
          <View style={[styles.typeBadge, { backgroundColor: meta.color }]}>
            <Icon size={14} color="#1C2B3A" />
            <Text style={styles.typeLabel}> {meta.label}</Text>
          </View>
        </View>
        <Text style={styles.colAction}>{item.action}</Text>
        <Text style={styles.colPatient}>{item.patientName}</Text>
        <Text style={styles.colResult}>{item.result}</Text>
      </View>
    );
  };

  return (
    <SafeScreen scroll={false}>
      <View
        style={{
          width: contentWidth,
          maxWidth: 1040,
          alignSelf: "center",
          paddingHorizontal: horizontalPadding,
        }}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Journal d activité</Text>
            <Text style={styles.subtitle}>
              Historique chronologique de toutes vos actions sur la plateforme.
            </Text>
          </View>
          <TouchableOpacity style={styles.exportBtn} onPress={() => {}}>
            <Download size={16} color="#1C2B3A" />
            <Text style={styles.exportText}> Exporter CSV</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.controlsRow}>
          <View style={styles.searchBox}>
            <Search size={16} color="#8A9BB0" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Rechercher…"
              style={styles.searchInput}
            />
          </View>
          <View style={styles.chipsRow}>
            <FilterChip
              active={typeFilter === "all"}
              onPress={() => setTypeFilter("all")}
              label="Tous"
            />
            {types.map((t) => (
              <FilterChip
                key={t}
                active={typeFilter === t}
                onPress={() => setTypeFilter(t)}
                label={TYPE_META[t]?.label ?? t}
              />
            ))}
          </View>
        </View>

        <View style={styles.tableHeader}>
          <Text style={styles.colDate}>Date / Heure</Text>
          <Text style={styles.colType}>Type</Text>
          <Text style={styles.colAction}>Action</Text>
          <Text style={styles.colPatient}>Patient</Text>
          <Text style={styles.colResult}>Résultat</Text>
        </View>

        <FlatList
          data={filtered}
          renderItem={renderItem}
          keyExtractor={(i) => i.id}
          ItemSeparatorComponent={() => <View style={{ height: 1 }} />}
        />

        {filtered.length === 0 && (
          <Text style={styles.empty}>Aucune entrée trouvée.</Text>
        )}
      </View>
    </SafeScreen>
  );
}

function FilterChip({
  active,
  onPress,
  label,
}: {
  active: boolean;
  onPress: () => void;
  label: string;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
    >
      <Text style={active ? styles.chipTextActive : styles.chipTextInactive}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F9FC", paddingVertical: 16 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: "800", color: "#1C2B3A" },
  subtitle: { color: "#8A9BB0" },
  exportBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8EDF2",
    padding: 8,
    borderRadius: 10,
  },
  exportText: { fontWeight: "700", marginLeft: 6 },

  controlsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 8,
    flex: 1,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  searchInput: { marginLeft: 8, flex: 1, height: 36 },
  chipsRow: { flexDirection: "row", gap: 8 },

  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999 },
  chipActive: { backgroundColor: "#1A6B8A" },
  chipInactive: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  chipTextActive: { color: "#FFFFFF", fontWeight: "700" },
  chipTextInactive: { color: "#6B7280" },

  tableHeader: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#E8EDF2",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#F1F5F9",
  },
  colDate: { width: 120, color: "#8A9BB0" },
  colType: { width: 120 },
  colAction: { flex: 1, fontWeight: "700" },
  colPatient: { width: 140 },
  colResult: { width: 120, color: "#8A9BB0" },

  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  typeLabel: { marginLeft: 6, fontSize: 12, color: "#1C2B3A" },

  empty: { padding: 16, textAlign: "center", color: "#8A9BB0" },
});
