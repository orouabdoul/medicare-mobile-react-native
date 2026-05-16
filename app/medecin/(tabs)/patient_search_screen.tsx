import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { QRScanner } from "../../../components/QRScanner";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { PATIENTS, calcAge } from "../../../src/data/mock";
import { COLORS } from "../../../theme/colors";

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
  const { contentWidth, horizontalPadding, spacing, typography, borderRadius, iconSizes } = useResponsiveLayout();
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

  const handleScanSuccess = (data: string) => {
    try {
      // Parser les données du QR code
      // Format attendu: "MCB-{patientId}-2025" ou juste l'ID patient
      let patientId = data;

      // Si le format est MCB-xxx-2025, extraire l'ID
      const match = data.match(/MCB-([a-zA-Z0-9]+)-\d{4}/i);
      if (match) {
        patientId = match[1].toLowerCase();
      }

      // Vérifier si le patient existe
      const patient = PATIENTS.find(p => p.id === patientId);
      
      if (patient) {
        setScanOpen(false);
        // Naviguer vers le dossier patient
        setTimeout(() => {
          handleAccessFile(patientId);
        }, 300);
      } else {
        setScanOpen(false);
        Alert.alert(
          'Patient non trouvé',
          `Aucun patient trouvé avec l'identifiant: ${patientId}`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error processing QR code:', error);
      setScanOpen(false);
      Alert.alert(
        'Erreur',
        'Impossible de lire le QR code. Veuillez réessayer.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleCloseScan = () => {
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
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={handleCloseScan}
      >
        <QRScanner
          onScanSuccess={handleScanSuccess}
          onClose={handleCloseScan}
          title="Scanner le QR code patient"
          subtitle="Pointez la caméra vers le QR code du patient"
        />
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },

  header: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.TEXT,
  },
  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
    lineHeight: 20,
  },

  searchCard: {
    marginBottom: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD,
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
    borderColor: COLORS.BORDER,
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
    color: COLORS.TEXT,
  },
  scanButton: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  scanButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.PRIMARY,
  },

  resultsList: {
    gap: 10,
  },
  resultCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD,
    padding: 12,
  },
  resultContent: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  avatarCircle: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.PRIMARY,
  },
  patientInfo: {
    flex: 1,
    justifyContent: "center",
  },
  patientName: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  patientDetails: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
  },
  patientId: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.TEXT_MUTED,
  },
  accessButton: {
    borderRadius: 999,
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
  },
  accessButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.WHITE,
  },

  emptyCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    backgroundColor: COLORS.CARD,
    paddingVertical: 28,
    alignItems: "center",
    gap: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.TEXT_MUTED,
    textAlign: "center",
    maxWidth: 280,
  },

  placeholderCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.BORDER,
    backgroundColor: "#FAFCFD",
    paddingVertical: 40,
    alignItems: "center",
    gap: 12,
  },
  placeholderText: {
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
  },
});
