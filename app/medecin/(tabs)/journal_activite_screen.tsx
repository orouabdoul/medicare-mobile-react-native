import {
  Download,
  FileText,
  FlaskConical,
  Pill,
  Search,
  ShieldCheck,
} from "lucide-react-native";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

import { SafeScreen } from "../../../components/SafeScreen";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { DOCTOR_JOURNAL } from "../../../src/data/mock";

type TypeMeta = {
  icon: React.ComponentType<any>;
  color: string;
  label: string;
};

const TYPE_META: Record<string, TypeMeta> = {
  consultation: {
    icon: FileText,
    color: "#EAF4F7",
    label: "Consultation",
  },

  prescription: {
    icon: Pill,
    color: "#FFF7ED",
    label: "Prescription",
  },

  analyse: {
    icon: FlaskConical,
    color: "#EFF6FF",
    label: "Analyse",
  },

  acces: {
    icon: ShieldCheck,
    color: "#ECFDF5",
    label: "Accès",
  },
};

const MESSAGES = {
  title: "Journal d'activité",

  subtitle: "Historique chronologique de toutes vos actions sur la plateforme.",

  export: "Exporter CSV",

  empty: "Aucune entrée trouvée.",

  search: "Rechercher…",
} as const;

const COLORS = {
  bg: "#F7F9FC",

  cardBg: "#FFFFFF",

  border: "#E8EDF2",

  borderLight: "#F1F5F9",

  textPrimary: "#1C2B3A",

  textSecondary: "#6B7280",

  textTertiary: "#8A9BB0",

  chipActiveBg: "#1A6B8A",

  chipActiveText: "#FFFFFF",

  chipInactiveBg: "#FFFFFF",

  chipInactiveText: "#6B7280",
} as const;

export default function JournalActivite() {
  const { horizontalPadding } = useResponsiveLayout();

  const { width } = useWindowDimensions();

  const [query, setQuery] = useState("");

  const [typeFilter, setTypeFilter] = useState<"all" | string>("all");

  const handleExport = () => {
    console.log("Export CSV");
  };

  const filtered = useMemo(() => {
    return DOCTOR_JOURNAL.filter((j) => {
      const matchesType = typeFilter === "all" || j.type === typeFilter;

      const q = query.trim().toLowerCase();

      const matchesQuery =
        !q ||
        j.patientName.toLowerCase().includes(q) ||
        j.action.toLowerCase().includes(q) ||
        j.result.toLowerCase().includes(q);

      return matchesType && matchesQuery;
    });
  }, [query, typeFilter]);

  const types = useMemo(() => {
    return Array.from(new Set(DOCTOR_JOURNAL.map((j) => j.type)));
  }, []);

  const renderItem = ({ item }: { item: (typeof DOCTOR_JOURNAL)[0] }) => {
    const meta = TYPE_META[item.type] || TYPE_META.consultation;

    const Icon = meta.icon;

    return (
      <View style={styles.row}>
        <Text style={styles.colDate}>{item.date}</Text>

        <View style={styles.colType}>
          <View
            style={[
              styles.typeBadge,
              {
                backgroundColor: meta.color,
              },
            ]}
          >
            <Icon size={14} color="#1C2B3A" />

            <Text style={styles.typeLabel}>{meta.label}</Text>
          </View>
        </View>

        <Text style={styles.colAction}>{item.action}</Text>

        <Text style={styles.colPatient} numberOfLines={1}>
          {item.patientName}
        </Text>

        <Text style={styles.colResult} numberOfLines={1}>
          {item.result}
        </Text>
      </View>
    );
  };

  return (
    <SafeScreen scroll>
      <View
        style={[
          styles.container,
          {
            paddingHorizontal: horizontalPadding,
          },
        ]}
      >
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>{MESSAGES.title}</Text>

            <Text style={styles.subtitle}>{MESSAGES.subtitle}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.exportBtn}
            onPress={handleExport}
          >
            <Download size={16} color="#1C2B3A" />

            <Text style={styles.exportText}>{MESSAGES.export}</Text>
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <View style={styles.controlsRow}>
          <View style={styles.searchBox}>
            <Search size={16} color="#8A9BB0" />

            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={MESSAGES.search}
              placeholderTextColor="#B0B8C1"
              style={styles.searchInput}
              autoCorrect={false}
              cursorColor="#1A6B8A"
            />
          </View>
        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsContent}
        >
          <FilterChip
            label="Tous"
            active={typeFilter === "all"}
            onPress={() => setTypeFilter("all")}
          />

          {types.map((t) => (
            <FilterChip
              key={t}
              label={TYPE_META[t]?.label ?? t}
              active={typeFilter === t}
              onPress={() => setTypeFilter(t)}
            />
          ))}
        </ScrollView>

        {/* TABLE */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tableScroll}
          contentContainerStyle={{
            flexGrow: 1,
          }}
        >
          <View
            style={[
              styles.tableWrapper,
              {
                minWidth: width - horizontalPadding * 2,
              },
            ]}
          >
            {/* HEADER TABLE */}
            <View style={styles.tableHeader}>
              <Text style={styles.colDate}>Date / Heure</Text>

              <Text style={styles.colType}>Type</Text>

              <Text style={styles.colAction}>Action</Text>

              <Text style={styles.colPatient}>Patient</Text>

              <Text style={styles.colResult}>Résultat</Text>
            </View>

            {/* LIST */}
            <FlatList
              data={filtered}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              contentContainerStyle={styles.listContent}
              ListEmptyComponent={
                <Text style={styles.empty}>{MESSAGES.empty}</Text>
              }
            />
          </View>
        </ScrollView>
      </View>
    </SafeScreen>
  );
}

const FilterChip = React.memo(function FilterChip({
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
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
    >
      <Text style={active ? styles.chipTextActive : styles.chipTextInactive}>
        {label}
      </Text>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 1040,
    alignSelf: "center",
    paddingVertical: 16,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
    gap: 12,
  },

  headerContent: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.textTertiary,
  },

  exportBtn: {
    flexDirection: "row",
    alignItems: "center",

    paddingVertical: 10,
    paddingHorizontal: 14,

    borderRadius: 10,

    borderWidth: 1,
    borderColor: COLORS.border,

    backgroundColor: "#FFFFFF",
  },

  exportText: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },

  controlsRow: {
    marginBottom: 14,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 12,
    paddingVertical: 6,

    borderRadius: 10,

    borderWidth: 1,
    borderColor: COLORS.border,

    backgroundColor: COLORS.cardBg,
  },

  searchInput: {
    flex: 1,
    minHeight: 40,

    marginLeft: 8,

    fontSize: 14,
    color: COLORS.textPrimary,
  },

  chipsScroll: {
    marginBottom: 14,
  },

  chipsContent: {
    flexDirection: "row",
    paddingRight: 8,
  },

  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,

    borderRadius: 999,

    marginRight: 8,
  },

  chipActive: {
    backgroundColor: COLORS.chipActiveBg,
  },

  chipInactive: {
    backgroundColor: COLORS.chipInactiveBg,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  chipTextActive: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.chipActiveText,
  },

  chipTextInactive: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.chipInactiveText,
  },

  tableScroll: {
    width: "100%",
  },

  tableWrapper: {
    width: "100%",
    flex: 1,
  },

  tableHeader: {
    flexDirection: "row",
    alignItems: "center",

    minHeight: 52,

    paddingHorizontal: 10,
    paddingVertical: 10,

    borderBottomWidth: 2,
    borderColor: COLORS.border,

    backgroundColor: COLORS.bg,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",

    minHeight: 58,

    paddingHorizontal: 10,
    paddingVertical: 8,

    backgroundColor: "#FFFFFF",
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.borderLight,
  },

  listContent: {
    flexGrow: 1,
  },

  colDate: {
    width: 120,

    fontSize: 12,
    fontWeight: "500",

    color: COLORS.textSecondary,
  },

  colType: {
    width: 130,

    fontSize: 12,
    fontWeight: "500",

    color: COLORS.textSecondary,
  },

  colAction: {
    flex: 1,
    minWidth: 200,

    paddingRight: 10,

    fontSize: 13,
    fontWeight: "600",

    color: COLORS.textPrimary,
  },

  colPatient: {
    width: 150,

    paddingRight: 10,

    fontSize: 12,
    fontWeight: "500",

    color: COLORS.textSecondary,
  },

  colResult: {
    width: 120,

    fontSize: 12,
    fontWeight: "500",

    color: COLORS.textSecondary,
  },

  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",

    paddingHorizontal: 8,
    paddingVertical: 5,

    borderRadius: 999,
  },

  typeLabel: {
    marginLeft: 6,

    fontSize: 12,
    fontWeight: "600",

    color: COLORS.textPrimary,
  },

  empty: {
    paddingVertical: 40,

    textAlign: "center",

    fontSize: 14,
    fontWeight: "500",

    color: COLORS.textTertiary,
  },
});
