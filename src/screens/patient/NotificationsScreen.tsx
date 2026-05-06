import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { SafeScreen } from "../../../components/SafeScreen";

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
};

const COLORS = {
  PRIMARY: "#1A6B8A",
  PRIMARY_SOFT: "#EAF4F7",
  BG: "#F7F9FC",
  CARD: "#FFFFFF",
  TEXT: "#1C2B3A",
  MUTED: "#8A9BB0",
  BORDER: "#E8EDF2",
  ACCENT: "#F4A836",
};

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "Rendez-vous confirmé",
    message: "Votre consultation de demain à 10h30 a été confirmée.",
    time: "Il y a 15 min",
    unread: true,
    icon: "calendar-check-outline",
  },
  {
    id: "n2",
    title: "Paiement validé",
    message: "Le règlement de votre analyse a bien été enregistré.",
    time: "Il y a 1 h",
    unread: true,
    icon: "credit-card-check-outline",
  },
  {
    id: "n3",
    title: "Nouveau message",
    message: "Dr. Kossi Aho vous a envoyé une nouvelle consigne.",
    time: "Hier",
    icon: "message-text-outline",
  },
];

export default function NotificationsScreen() {
  const unreadCount = useMemo(
    () => NOTIFICATIONS.filter((item) => item.unread).length,
    [],
  );

  return (
    <SafeScreen style={styles.screen}>
      <View style={styles.headerCard}>
        <View>
          <Text style={styles.title}>Notifications</Text>
          <Text style={styles.subtitle}>
            Vos alertes et mises à jour récentes.
          </Text>
        </View>

        <View style={styles.countPill}>
          <Text style={styles.countText}>{unreadCount} non lues</Text>
        </View>
      </View>

      <View style={styles.list}>
        {NOTIFICATIONS.map((item) => (
          <View
            key={item.id}
            style={[styles.card, item.unread && styles.cardUnread]}
          >
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons
                name={item.icon}
                size={20}
                color={item.unread ? COLORS.PRIMARY : COLORS.MUTED}
              />
            </View>

            <View style={styles.content}>
              <View style={styles.row}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.message}>{item.message}</Text>
            </View>
          </View>
        ))}
      </View>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  headerCard: {
    width: "100%",
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    color: COLORS.TEXT,
    fontSize: 20,
    fontWeight: "800",
  },
  subtitle: {
    color: COLORS.MUTED,
    fontSize: 12,
    marginTop: 2,
  },
  countPill: {
    backgroundColor: COLORS.PRIMARY_SOFT,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  countText: {
    color: COLORS.PRIMARY,
    fontSize: 12,
    fontWeight: "700",
  },
  list: {
    width: "100%",
    gap: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: COLORS.CARD,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    borderRadius: 16,
    padding: 14,
  },
  cardUnread: {
    borderColor: "rgba(26,107,138,0.2)",
    backgroundColor: "#FBFEFF",
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.PRIMARY_SOFT,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  itemTitle: {
    flex: 1,
    color: COLORS.TEXT,
    fontSize: 14,
    fontWeight: "700",
  },
  time: {
    color: COLORS.ACCENT,
    fontSize: 11,
    fontWeight: "700",
  },
  message: {
    color: COLORS.MUTED,
    fontSize: 12,
    lineHeight: 17,
  },
});
