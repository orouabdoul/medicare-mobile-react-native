import { Search, Plus, MoreVertical } from "lucide-react-native";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  StatusBar
} from "react-native";
import { useRouter } from "expo-router";
import { SafeScreen } from "../../../components/SafeScreen";
import { UserAvatar } from "../../../components/UserAvatar";
import { useChat } from "../../../src/context/ChatContext";
import { PATIENTS } from "../../../src/data/mock";

const COLORS = {
  PRIMARY: "#1A6B8A",
  BG: "#F8FAFC",
  WHITE: "#FFFFFF",
  TEXT: "#1E293B",
  MUTED: "#64748B",
  BORDER: "#E2E8F0",
  ACCENT: "#38BDF8",
};

export default function MedecinMessengerList() {
  const router = useRouter();
  const { conversations } = useChat();
  const [search, setSearch] = useState("");
  const DOCTOR_ID = "d1";

  const displayConversations = conversations.map(conv => {
    if (conv.participantId === DOCTOR_ID) {
      return { ...conv, participantId: "p1" };
    }
    return conv;
  });

  const filteredConversations = displayConversations.filter(conv => {
    const patient = PATIENTS.find(p => p.id === conv.participantId);
    if (!patient) return false;
    const name = `${patient.firstName} ${patient.lastName}`.toLowerCase();
    return name.includes(search.toLowerCase()) || conv.lastMessage.toLowerCase().includes(search.toLowerCase());
  });

  const renderConversation = ({ item }: { item: typeof conversations[0] }) => {
    const patient = PATIENTS.find(p => p.id === item.participantId);
    if (!patient) return null;

    return (
      <TouchableOpacity
        onPress={() => router.push(`/medecin/chat/${item.id}`)}
        style={styles.convItem}
        activeOpacity={0.6}
      >
        <View style={styles.avatarContainer}>
          <UserAvatar name={`${patient.firstName} ${patient.lastName}`} size="xl" />
          <View style={styles.onlineIndicator} />
        </View>

        <View style={styles.convContent}>
          <View style={styles.convHeader}>
            <Text style={styles.convName} numberOfLines={1}>
              {patient.firstName} {patient.lastName}
            </Text>
            <Text style={styles.convTime}>{item.lastTime}</Text>
          </View>

          <View style={styles.convFooter}>
            <Text style={[styles.convLast, item.unread > 0 && styles.convLastUnread]} numberOfLines={1}>
              {item.unread > 0 ? "Nouveau message : " : ""}{item.lastMessage}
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
          <Text style={styles.subtitle}>{filteredConversations.length} discussions actives</Text>
        </View>
        <TouchableOpacity style={styles.headerAction}>
          <MoreVertical color={COLORS.TEXT} size={22} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search color={COLORS.MUTED} size={20} />
          <TextInput
            placeholder="Rechercher un patient…"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholderTextColor={COLORS.MUTED}
          />
        </View>
      </View>

      <FlatList
        data={filteredConversations}
        renderItem={renderConversation}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucune discussion trouvée</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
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
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(226, 232, 240, 0.6)',
  },
  avatarContainer: {
    position: 'relative',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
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
    marginBottom: 4,
  },
  convName: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.TEXT,
  },
  convTime: {
    color: COLORS.MUTED,
    fontSize: 12,
    fontWeight: '500',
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
    color: COLORS.PRIMARY,
    fontWeight: '600',
  },
  unreadBadge: {
    backgroundColor: COLORS.PRIMARY,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  unreadText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 11,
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
    fontWeight: '500',
  },
});
