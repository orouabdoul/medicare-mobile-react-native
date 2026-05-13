import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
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
import { UserAvatar } from "../../../components/UserAvatar";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { CONSULTATIONS, PATIENTS, calcAge } from "../../../src/data/mock";

const DOCTOR_ID = "d1";

export default function MesPatients() {
  const navigation = useNavigation<any>();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();
  const [query, setQuery] = useState("");

  const myPatientIds = useMemo(() => {
    return [
      ...new Set(
        CONSULTATIONS.filter((c) => c.doctorId === DOCTOR_ID).map(
          (c) => c.patientId,
        ),
      ),
    ];
  }, []);

  const myPatients = useMemo(
    () => PATIENTS.filter((p) => myPatientIds.includes(p.id)),
    [myPatientIds],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return myPatients;
    return myPatients.filter((p: { firstName: any; lastName: any }) =>
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(q),
    );
  }, [query, myPatients]);

  const renderItem = ({ item }: { item: (typeof PATIENTS)[0] }) => {
    const consults = CONSULTATIONS.filter(
      (c) => c.patientId === item.id && c.doctorId === DOCTOR_ID,
    );
    const lastC = consults.sort(
      (a, b) => +new Date(b.date) - +new Date(a.date),
    )[0];
    return (
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
            <UserAvatar name={`${item.firstName} ${item.lastName}`} size="lg" />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {item.firstName} {item.lastName}
              </Text>
              <Text style={styles.meta}>
                {calcAge(item.birthDate)} ans · Groupe {item.bloodGroup}
              </Text>
              <Text style={styles.small}>
                Dernière consultation :{" "}
                {lastC ? new Date(lastC.date).toLocaleDateString("fr-FR") : "—"}
              </Text>
              <Text style={styles.small}>
                {consults.length} consultation(s)
              </Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.linkBtn}
              activeOpacity={0.75}
              onPress={() => {
                // Prefer navigator route names when available to avoid unhandled NAVIGATE warnings.
                try {
                  const state = navigation.getState?.();
                  const routeNames: string[] = state?.routeNames ?? [];

                  if (routeNames.includes("DossierPatient")) {
                    navigation.navigate("DossierPatient", {
                      patientId: item.id,
                    });
                    return;
                  }

                  if (routeNames.includes("PatientFile")) {
                    navigation.navigate("PatientFile", { patientId: item.id });
                    return;
                  }

                  const parent = navigation.getParent?.();
                  const parentNames: string[] =
                    parent?.getState?.()?.routeNames ?? [];
                  if (parentNames.includes("DossierPatient")) {
                    parent.navigate("DossierPatient", { patientId: item.id });
                    return;
                  }
                  if (parentNames.includes("PatientFile")) {
                    parent.navigate("PatientFile", { patientId: item.id });
                    return;
                  }

                  // Final fallback to Expo Router relative push
                  router.push(`./patient_file?patientId=${item.id}`);
                  // eslint-disable-next-line @typescript-eslint/no-unused-vars
                } catch (err) {
                  router.push(`./patient_file?patientId=${item.id}`);
                }
              }}
            >
              <Text style={styles.linkText}>Dossier →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const Header = () => (
    <View style={{ width: contentWidth, maxWidth: 1040, alignSelf: "center" }}>
      <Text style={styles.headerTitle}>Mes patients</Text>
      <Text style={styles.headerSubtitle}>
        {myPatients.length} patient(s) dans votre suivi.
      </Text>

      <View style={{ marginVertical: 12 }}>
        <View style={styles.searchBox}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Rechercher un patient…"
            style={styles.searchInput}
          />
        </View>
      </View>
    </View>
  );

  return (
    <SafeScreen scroll={false}>
      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(i) => i.id}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListHeaderComponent={Header}
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingBottom: 26,
        }}
      />
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F9FC" },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1C2B3A",
    marginTop: 8,
  },
  headerSubtitle: { color: "#8A9BB0", marginBottom: 8 },
  searchBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    padding: 10,
  },
  searchInput: { height: 40 },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E8EDF2",
    overflow: "hidden",
  },
  cardContent: { padding: 16 },
  name: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  meta: { color: "#8A9BB0", marginBottom: 4 },
  small: { color: "#6B7280", fontSize: 12 },
  actionsRow: { marginTop: 12, alignItems: "flex-end" },
  linkBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  linkText: { color: "#1A6B8A", fontWeight: "700" },

  emptyBox: {
    marginTop: 24,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  emptyText: { color: "#8A9BB0" },
});
