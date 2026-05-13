import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    Alert,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { PATIENTS, calcAge } from "../../../src/data/mock";

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
  white: "#FFFFFF",
};

function initialsOf(name: string) {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function genderLabel(sex: "M" | "F") {
  return sex === "F" ? "Femme" : "Homme";
}

export default function RecherchePatient() {
  const navigation = useNavigation<any>();
  const { contentWidth, horizontalPadding } = useResponsiveLayout();
  const [query, setQuery] = useState("");
  const [scanOpen, setScanOpen] = useState(false);

  const results = useMemo(() => {
    if (query.trim().length < 2) return [];

    return PATIENTS.filter(
      (p) =>
        `${p.firstName} ${p.lastName}`
          .toLowerCase()
          .includes(query.toLowerCase()) ||
        p.id.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query]);

  const handleAccessFile = (patientId: string) => {
    try {
      const state = navigation.getState?.();
      const routeNames: string[] = state?.routeNames ?? [];

      if (routeNames.includes("DossierPatient")) {
        navigation.navigate("DossierPatient", { patientId });
        return;
      }
      if (routeNames.includes("PatientFile")) {
        navigation.navigate("PatientFile", { patientId });
        return;
      }

      const parent = navigation.getParent?.();
      const parentNames: string[] = parent?.getState?.()?.routeNames ?? [];
      if (parentNames.includes("DossierPatient")) {
        parent.navigate("DossierPatient", { patientId });
        return;
      }
      if (parentNames.includes("PatientFile")) {
        parent.navigate("PatientFile", { patientId });
        return;
      }

      router.push(`/medecin/(tabs)/patient_file?patientId=${patientId}`);
    } catch (err) {
      router.push(`/medecin/(tabs)/patient_file?patientId=${patientId}`);
    }
  };

  const handleScanQR = () => {
    // Placeholder for QR scan functionality
    Alert.alert(
      "Scanner QR",
      "La fonctionnalité de scan QR sera intégrée prochainement.",
      [{ text: "OK" }],
    );
    setScanOpen(false);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        paddingHorizontal: horizontalPadding,
        paddingBottom: 26,
        alignItems: "center",
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ width: contentWidth, maxWidth: 1040 }}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Recherche patient</Text>
          <Text style={styles.headerSubtitle}>
            Trouvez un patient par nom, numéro de dossier ou scannez son QR
            code.
          </Text>
        </View>

        {/* Search Card */}
        <View style={styles.searchCard}>
          <View style={styles.searchWrapper}>
            <MaterialCommunityIcons
              name="magnify"
              size={18}
              color={COLORS.muted}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Nom du patient ou numéro de dossier…"
              placeholderTextColor={COLORS.muted}
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => setScanOpen(true)}
          >
            <MaterialCommunityIcons
              name="qrcode-scan"
              size={18}
              color={COLORS.primary}
            />
            <Text style={styles.scanButtonText}>Scanner QR</Text>
          </TouchableOpacity>
        </View>

        {/* Results or Empty State */}
        {query.trim().length >= 2 ? (
          results.length === 0 ? (
            <View style={styles.emptyCard}>
              <MaterialCommunityIcons
                name="alert-circle-outline"
                size={40}
                color={COLORS.muted}
                style={{ opacity: 0.4 }}
              />
              <Text style={styles.emptyTitle}>Aucun patient trouvé</Text>
              <Text style={styles.emptySubtitle}>
                Vérifiez l&apos;orthographe ou demandez au patient de générer un
                QR code.
              </Text>
            </View>
          ) : (
            <View style={styles.resultsList}>
              {results.map((patient) => (
                <View key={patient.id} style={styles.resultCard}>
                  <View style={styles.resultContent}>
                    <View style={styles.avatarCircle}>
                      <Text style={styles.avatarText}>
                        {initialsOf(`${patient.firstName} ${patient.lastName}`)}
                      </Text>
                    </View>

                    <View style={styles.patientInfo}>
                      <Text style={styles.patientName}>
                        {patient.firstName} {patient.lastName}
                      </Text>
                      <Text style={styles.patientDetails}>
                        {calcAge(patient.birthDate)} ans ·{" "}
                        {genderLabel(patient.sex)} · Groupe {patient.bloodGroup}
                      </Text>
                      <Text style={styles.patientId}>
                        N° MCB-{patient.id.toUpperCase()}-2025
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.accessButton}
                    onPress={() => handleAccessFile(patient.id)}
                  >
                    <Text style={styles.accessButtonText}>
                      Accéder au dossier
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )
        ) : (
          <View style={styles.placeholderCard}>
            <MaterialCommunityIcons
              name="magnify"
              size={48}
              color={COLORS.muted}
              style={{ opacity: 0.2 }}
            />
            <Text style={styles.placeholderText}>
              Saisissez au moins 2 caractères pour rechercher
            </Text>
          </View>
        )}
      </View>

      {/* QR Scan Modal */}
      <Modal
        visible={scanOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setScanOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setScanOpen(false)}
          />

          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Scanner le QR code patient</Text>
              <TouchableOpacity onPress={() => setScanOpen(false)}>
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={COLORS.text}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.scanPlaceholder}>
              <View style={styles.scanFrame}>
                <View style={styles.scanCorner} />
                <View style={[styles.scanCorner, styles.scanCornerTR]} />
                <View style={[styles.scanCorner, styles.scanCornerBL]} />
                <View style={[styles.scanCorner, styles.scanCornerBR]} />
              </View>
              <MaterialCommunityIcons
                name="qrcode-scan"
                size={48}
                color={COLORS.primary}
              />
            </View>

            <Text style={styles.scanHelp}>
              Pointez la caméra vers le QR code du patient pour accéder à son
              dossier.
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setScanOpen(false)}
              >
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleScanQR}
              >
                <Text style={styles.primaryButtonText}>Scan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  header: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 20,
  },

  searchCard: {
    marginBottom: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 12,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  searchWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingHorizontal: 10,
  },
  searchIcon: {
    marginRight: 4,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: COLORS.text,
  },
  scanButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  scanButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },

  resultsList: {
    gap: 10,
  },
  resultCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    padding: 12,
  },
  resultContent: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatarCircle: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.primary,
  },
  patientInfo: {
    flex: 1,
    justifyContent: "center",
  },
  patientName: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },
  patientDetails: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.muted,
  },
  patientId: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.muted,
  },
  accessButton: {
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
  },
  accessButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.white,
  },

  emptyCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    paddingVertical: 28,
    alignItems: "center",
    gap: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: "center",
    maxWidth: 280,
  },

  placeholderCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.border,
    backgroundColor: "#FAFCFD",
    paddingVertical: 40,
    alignItems: "center",
    gap: 12,
  },
  placeholderText: {
    fontSize: 14,
    color: COLORS.muted,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    width: "90%",
    maxWidth: 320,
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
  },
  scanPlaceholder: {
    height: 240,
    borderRadius: 14,
    backgroundColor: "#0A1F2E",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 12,
  },
  scanFrame: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 14,
  },
  scanCorner: {
    position: "absolute",
    height: 24,
    width: 24,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopColor: COLORS.primary,
    borderLeftColor: COLORS.primary,
    top: 12,
    left: 12,
    borderTopLeftRadius: 4,
  },
  scanCornerTR: {
    left: undefined,
    right: 12,
    borderLeftWidth: 0,
    borderRightWidth: 2,
    borderRightColor: COLORS.primary,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 4,
  },
  scanCornerBL: {
    top: undefined,
    bottom: 12,
    borderTopWidth: 0,
    borderBottomWidth: 2,
    borderBottomColor: COLORS.primary,
    borderLeftWidth: 2,
    borderLeftColor: COLORS.primary,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 4,
  },
  scanCornerBR: {
    top: undefined,
    left: undefined,
    right: 12,
    bottom: 12,
    borderTopWidth: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomColor: COLORS.primary,
    borderRightColor: COLORS.primary,
    borderTopLeftRadius: 0,
    borderBottomRightRadius: 4,
  },
  scanHelp: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 18,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },
  cancelButton: {
    flex: 1,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 10,
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    alignItems: "center",
  },
  primaryButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.white,
  },
});
