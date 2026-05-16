import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Search, MoreVertical, Plus } from "lucide-react-native";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar
} from "react-native";
import { useRouter } from "expo-router";
import { SafeScreen } from "../../../components/SafeScreen";
import { useChat } from "../../../src/context/ChatContext";
import { DOCTORS } from "../../../src/data/mock";

const COLORS = {
  PRIMARY: "#1A6B8A",
  BG: "#F8FAFC",
  WHITE: "#FFFFFF",
  TEXT: "#1E293B",
  MUTED: "#64748B",
  BORDER: "#E2E8F0",
};

export default function PatientMessagesList() {
  const router = useRouter();
  const { conversations } = useChat();
  const [query, setQuery] = useState("");

  const filtered = conversations.filter((conv) => {
    const doctor = DOCTORS.find(d => d.id === conv.participantId);
    if (!doctor) return false;
    const searchStr = `${doctor.firstName} ${doctor.lastName} ${doctor.specialty}`.toLowerCase();
    return searchStr.includes(query.toLowerCase()) || conv.lastMessage.toLowerCase().includes(query.toLowerCase());
  });

  const renderConversation = ({ item }: { item: typeof conversations[0] }) => {
    const doctor = DOCTORS.find(d => d.id === item.participantId) || DOCTORS[0];

    return (
      <TouchableOpacity
        style={styles.convItem}
        onPress={() => router.push(`/patient/chat/${item.id}`)}
        activeOpacity={0.6}
      >
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {doctor.firstName[0]}{doctor.lastName[0]}
            </Text>
          </View>
          {doctor.online && <View style={styles.onlineIndicator} />}
        </View>

        <View style={styles.convContent}>
          <View style={styles.convHeader}>
            <Text style={styles.convName} numberOfLines={1}>
              Dr. {doctor.firstName} {doctor.lastName}
            </Text>
            <Text style={styles.convTime}>{item.lastTime}</Text>
          </View>

          <Text style={styles.specialtyText}>{doctor.specialty}</Text>

          <View style={styles.convFooter}>
            <Text style={[styles.convLast, item.unread > 0 && styles.convLastUnread]} numberOfLines={1}>
              {item.lastMessage}
            </Text>
            {item.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeScreen scroll={false} style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Messages</Text>
          <Text style={styles.subtitle}>Discutez avec vos praticiens</Text>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <MoreVertical color={COLORS.TEXT} size={22} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search color={COLORS.MUTED} size={20} />
          <TextInput
            placeholder="Rechercher un médecin…"
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholderTextColor={COLORS.MUTED}
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderConversation}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucune discussion</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
        <Plus color="#FFF" size={28} />
      </TouchableOpacity>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.TEXT,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.MUTED,
    marginTop: 2,
  },
  headerAction: {
    padding: 8,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    paddingHorizontal: 15,
    height: 50,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
    fontSize: 16,
    color: COLORS.TEXT,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  convItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(226, 232, 240, 0.6)',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: COLORS.WHITE,
    fontSize: 18,
    fontWeight: "800",
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#22C55E",
    borderWidth: 2.5,
    borderColor: COLORS.BG,
  },
  convContent: {
    flex: 1,
    marginLeft: 15,
  },
  convHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  convName: {
    color: COLORS.TEXT,
    fontSize: 17,
    fontWeight: "700",
  },
  convTime: {
    color: COLORS.MUTED,
    fontSize: 12,
  },
  specialtyText: {
    fontSize: 13,
    color: COLORS.PRIMARY,
    fontWeight: '600',
    marginBottom: 4,
  },
  convFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  convLast: {
    color: COLORS.MUTED,
    fontSize: 14,
    flex: 1,
    marginRight: 10,
  },
  convLastUnread: {
    color: COLORS.TEXT,
    fontWeight: '700',
  },
  unreadBadge: {
    backgroundColor: COLORS.PRIMARY,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  unreadText: {
    color: COLORS.WHITE,
    fontSize: 10,
    fontWeight: "800",
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.PRIMARY,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.PRIMARY,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
  emptyContainer: {
    marginTop: 80,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.MUTED,
    fontSize: 16,
  },
});
