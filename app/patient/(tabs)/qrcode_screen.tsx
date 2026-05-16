import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useMemo, useState } from "react";
import {
    Modal,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";
import { SafeScreen } from "../../../components/SafeScreen";
import { useAlert } from "../../../contexts/AlertContext";

type AccessLevel = "lecture" | "ecriture";
type QrStatus = "actif" | "revoque" | "expire";

type QrEntry = {
  id: string;
  createdAt: Date;
  expiresAt: Date;
  level: AccessLevel;
  status: QrStatus;
  token: string;
};

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  accent: "#F4A836",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
  success: "#27AE60",
  danger: "#E74C3C",
};

const DURATIONS = [
  { value: "1", label: "1 heure" },
  { value: "6", label: "6 heures" },
  { value: "24", label: "24 heures" },
  { value: "48", label: "48 heures" },
];

const generateToken = () =>
  `${Math.random().toString(36).slice(2, 10).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;

const getQrUrl = (token: string) => `https://medicare.bj/access/${token}`;

export default function QRCodeScreen() {
  const alert = useAlert();
  const [duration, setDuration] = useState("24");
  const [level, setLevel] = useState<AccessLevel>("lecture");
  const [history, setHistory] = useState<QrEntry[]>([
    {
      id: "qr-1",
      createdAt: new Date(Date.now() - 36e5 * 30),
      expiresAt: new Date(Date.now() - 36e5 * 6),
      level: "lecture",
      status: "expire",
      token: "OLD-TOKEN-1",
    },
  ]);
  const [active, setActive] = useState<QrEntry | null>(null);
  const [durationsOpen, setDurationsOpen] = useState(false);

  const qrUrl = useMemo(() => (active ? getQrUrl(active.token) : ""), [active]);

  const handleGenerate = () => {
    const now = new Date();
    const exp = new Date(now.getTime() + Number(duration) * 36e5);
    const entry: QrEntry = {
      id: `qr-${Date.now()}`,
      createdAt: now,
      expiresAt: exp,
      level,
      status: "actif",
      token: generateToken(),
    };

    setActive(entry);
    setHistory((prev) => [entry, ...prev]);
    
    // Alerte de succès avec auto-close
    alert.showSuccess(
      "Nouveau QR généré",
      `Valide ${duration}h en ${level === "lecture" ? "lecture seule" : "lecture + écriture"}.`,
      3000 // Auto-close après 3 secondes
    );
  };

  const handleRevoke = (id?: string) => {
    const targetId = id ?? active?.id;
    if (!targetId) return;

    setHistory((prev) =>
      prev.map((entry) =>
        entry.id === targetId ? { ...entry, status: "revoque" } : entry,
      ),
    );

    if (!id || id === active?.id) {
      setActive(null);
    }

    // Alerte d'avertissement pour la révocation
    alert.showWarning(
      "QR révoqué",
      "L'accès via ce code est désormais bloqué."
    );
  };

  const handleShare = async () => {
    if (!qrUrl) return;
    await Share.share({ message: qrUrl });
  };

  const activeExpiresLabel = active
    ? active.expiresAt.toLocaleString("fr-FR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "";

  return (
    <SafeScreen style={styles.screen}>
      <Text style={styles.title}>Code QR d&apos;acces</Text>
      <Text style={styles.subtitle}>
        Partagez votre dossier medical en toute securite avec un professionnel
        de sante.
      </Text>

      <View style={styles.grid}>
        <View style={styles.leftCol}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Parametres du code</Text>
            <Text style={styles.cardSubtitle}>
              Definissez la duree et le niveau d&apos;acces avant generation.
            </Text>

            <View style={styles.section}>
              <Text style={styles.label}>Duree de validite</Text>
              <TouchableOpacity
                style={styles.selectField}
                onPress={() => setDurationsOpen(true)}
              >
                <Text style={styles.selectValue}>
                  {DURATIONS.find((d) => d.value === duration)?.label}
                </Text>
                <MaterialCommunityIcons
                  name="chevron-down"
                  size={18}
                  color={COLORS.muted}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.section}>
              <Text style={styles.label}>Niveau d&apos;acces</Text>
              <View style={styles.radioGrid}>
                <AccessCard
                  title="Lecture seule"
                  description="Le medecin peut consulter votre dossier."
                  active={level === "lecture"}
                  onPress={() => setLevel("lecture")}
                />
                <AccessCard
                  title="Lecture + Ecriture"
                  description="Le medecin peut ajouter des donnees."
                  active={level === "ecriture"}
                  onPress={() => setLevel("ecriture")}
                />
              </View>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={handleGenerate}
              >
                <MaterialCommunityIcons
                  name="refresh"
                  size={16}
                  color={COLORS.card}
                />
                <Text style={styles.primaryBtnText}>
                  {active ? "Regenerer le QR" : "Generer le QR"}
                </Text>
              </TouchableOpacity>

              {active && (
                <View style={styles.secondaryActions}>
                  <TouchableOpacity
                    style={styles.outlineBtn}
                    onPress={handleShare}
                  >
                    <MaterialCommunityIcons
                      name="share-variant"
                      size={15}
                      color={COLORS.text}
                    />
                    <Text style={styles.outlineBtnText}>Partager le lien</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.dangerGhostBtn}
                    onPress={() => handleRevoke()}
                  >
                    <MaterialCommunityIcons
                      name="cancel"
                      size={15}
                      color={COLORS.danger}
                    />
                    <Text style={styles.dangerGhostText}>Revoquer</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>

        <View style={styles.rightCol}>
          <View style={[styles.card, styles.qrCard]}>
            <View style={styles.securityPill}>
              <MaterialCommunityIcons
                name="shield-check"
                size={14}
                color={COLORS.success}
              />
              <Text style={styles.securityText}>Acces securise</Text>
            </View>

            <View style={styles.qrFrame}>
              {active ? (
                <QRCode
                  value={qrUrl}
                  size={182}
                  color={COLORS.primary}
                  backgroundColor={COLORS.card}
                  ecl="H"
                />
              ) : (
                <View style={styles.emptyQr}>
                  <MaterialCommunityIcons
                    name="qrcode"
                    size={62}
                    color={COLORS.muted}
                    style={{ opacity: 0.3 }}
                  />
                  <Text style={styles.emptyQrText}>Aucun QR actif</Text>
                </View>
              )}
            </View>

            {active && (
              <View style={styles.activeInfo}>
                <Text style={styles.activeInfoText}>
                  Expire le {activeExpiresLabel}
                </Text>
                <StatusPill status="actif" />
              </View>
            )}
          </View>
        </View>
      </View>

      <View style={[styles.card, styles.historyCard]}>
        <Text style={styles.cardTitle}>Historique des QR generes</Text>

        <View style={styles.tableHeader}>
          <Text style={[styles.tableHead, { flex: 1.15 }]}>Cree le</Text>
          <Text style={[styles.tableHead, { flex: 1.1 }]}>Expiration</Text>
          <Text style={[styles.tableHead, { flex: 0.8 }]}>Niveau</Text>
          <Text style={[styles.tableHead, { flex: 0.8 }]}>Statut</Text>
          <Text style={{ width: 72 }} />
        </View>

        {history.map((entry) => (
          <View key={entry.id} style={styles.tableRow}>
            <Text style={[styles.cell, { flex: 1.15 }]} numberOfLines={2}>
              {entry.createdAt.toLocaleString("fr-FR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </Text>
            <Text style={[styles.cell, { flex: 1.1 }]} numberOfLines={2}>
              {entry.expiresAt.toLocaleString("fr-FR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </Text>
            <View style={{ flex: 0.8, paddingRight: 4 }}>
              <StatusPill status={entry.level} />
            </View>
            <View style={{ flex: 0.8, paddingRight: 4 }}>
              <StatusPill status={entry.status} />
            </View>
            <View style={styles.rowActions}>
              {entry.status === "actif" && (
                <TouchableOpacity
                  style={styles.rowDangerBtn}
                  onPress={() => handleRevoke(entry.id)}
                >
                  <Text style={styles.rowDangerText}>Revoquer</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </View>

      <Modal
        visible={durationsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDurationsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Choisir la duree</Text>
            {DURATIONS.map((item) => (
              <TouchableOpacity
                key={item.value}
                style={styles.modalOption}
                onPress={() => {
                  setDuration(item.value);
                  setDurationsOpen(false);
                }}
              >
                <Text style={styles.modalOptionText}>{item.label}</Text>
                {duration === item.value && (
                  <MaterialCommunityIcons
                    name="check"
                    size={16}
                    color={COLORS.primary}
                  />
                )}
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              style={[
                styles.outlineBtn,
                { alignSelf: "stretch", marginTop: 10 },
              ]}
              onPress={() => setDurationsOpen(false)}
            >
              <Text style={styles.outlineBtnText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeScreen>
  );
}

function AccessCard({
  title,
  description,
  active,
  onPress,
}: {
  title: string;
  description: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.accessCard, active && styles.accessCardActive]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.accessTopRow}>
        <View style={styles.radioOuter}>
          {active && <View style={styles.radioInner} />}
        </View>
        <Text style={styles.accessTitle}>{title}</Text>
      </View>
      <Text style={styles.accessDesc}>{description}</Text>
    </TouchableOpacity>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone =
    status === "actif" || status === "lecture" || status === "disponible"
      ? styles.pillGood
      : status === "ecriture"
        ? styles.pillInfo
        : styles.pillMuted;

  return (
    <View style={[styles.pill, tone]}>
      <Text style={styles.pillText}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: 14,
    paddingBottom: 26,
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  grid: {
    gap: 12,
  },
  leftCol: {
    flex: 1,
  },
  rightCol: {
    flex: 1,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
  },
  cardSubtitle: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 14,
  },
  section: {
    marginBottom: 12,
  },
  label: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  selectField: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FCFEFF",
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectValue: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
  },
  radioGrid: {
    gap: 10,
  },
  accessCard: {
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
    backgroundColor: COLORS.card,
  },
  accessCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },
  accessTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  accessTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },
  accessDesc: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  actionsRow: {
    marginTop: 2,
    gap: 10,
  },
  primaryBtn: {
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 12,
  },
  primaryBtnText: {
    color: COLORS.card,
    fontSize: 14,
    fontWeight: "800",
  },
  secondaryActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  outlineBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    minHeight: 44,
    paddingHorizontal: 12,
  },
  outlineBtnText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
  },
  dangerGhostBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(231,76,60,0.25)",
    backgroundColor: "rgba(231,76,60,0.06)",
    minHeight: 44,
    paddingHorizontal: 12,
  },
  dangerGhostText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: "700",
  },
  qrCard: {
    marginTop: 12,
    alignItems: "center",
  },
  securityPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 12,
  },
  securityText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "700",
  },
  qrFrame: {
    width: "100%",
    minHeight: 240,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  emptyQr: {
    width: 182,
    height: 182,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFCFD",
  },
  emptyQrText: {
    marginTop: 8,
    color: COLORS.muted,
    fontSize: 12,
  },
  activeInfo: {
    marginTop: 12,
    alignItems: "center",
    gap: 6,
  },
  activeInfoText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
  },
  historyCard: {
    marginTop: 14,
    paddingHorizontal: 0,
    paddingTop: 14,
  },
  tableHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#F6F8FB",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    marginTop: 12,
  },
  tableHead: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: "center",
  },
  cell: {
    color: COLORS.text,
    fontSize: 11,
    paddingRight: 6,
  },
  rowActions: {
    width: 72,
    alignItems: "flex-end",
  },
  rowDangerBtn: {
    borderRadius: 999,
    backgroundColor: "rgba(231,76,60,0.08)",
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  rowDangerText: {
    color: COLORS.danger,
    fontSize: 11,
    fontWeight: "800",
  },
  pill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  pillGood: {
    backgroundColor: "#E9F8F1",
  },
  pillInfo: {
    backgroundColor: "#EAF3FF",
  },
  pillMuted: {
    backgroundColor: "#F1F5F9",
  },
  pillText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: "800",
    textTransform: "capitalize",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    padding: 14,
  },
  modalCard: {
    maxHeight: "85%",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "800",
    flex: 1,
    paddingRight: 8,
  },
  modalOption: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 2,
  },
  modalOptionText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
  },
});
