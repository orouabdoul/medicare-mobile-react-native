import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeScreen } from "../../../components/SafeScreen";

type Message = {
  id: string;
  from: "patient" | "doctor";
  content: string;
  time: string;
};

type Conversation = {
  id: string;
  doctorId: string;
  unread: number;
  lastMessage: string;
  lastTime: string;
  messages: Message[];
};

type Doctor = {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  online: boolean;
};

const COLORS = {
  primary: "#1A6B8A",
  primarySoft: "#EAF4F7",
  bg: "#F7F9FC",
  card: "#FFFFFF",
  text: "#1C2B3A",
  muted: "#8A9BB0",
  border: "#E8EDF2",
};

const DOCTORS: Doctor[] = [
  {
    id: "d1",
    firstName: "Kossi",
    lastName: "Aho",
    specialty: "Cardiologie",
    online: true,
  },
  {
    id: "d2",
    firstName: "Miriam",
    lastName: "Houngbo",
    specialty: "Médecine générale",
    online: false,
  },
  {
    id: "d3",
    firstName: "Samuel",
    lastName: "Boco",
    specialty: "Dermatologie",
    online: true,
  },
];

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    doctorId: "d1",
    unread: 2,
    lastMessage: "Nous devons ajuster la posologie pour demain.",
    lastTime: "08:40",
    messages: [
      {
        id: "m1",
        from: "doctor",
        content: "Bonjour Jean, avez-vous bien pris votre traitement ?",
        time: "08:12",
      },
      {
        id: "m2",
        from: "patient",
        content: "Oui docteur, je l'ai pris après le repas.",
        time: "08:18",
      },
      {
        id: "m3",
        from: "doctor",
        content: "Parfait. Nous devons ajuster la posologie pour demain.",
        time: "08:40",
      },
    ],
  },
  {
    id: "c2",
    doctorId: "d2",
    unread: 0,
    lastMessage: "Votre dossier est prêt pour la consultation.",
    lastTime: "Hier",
    messages: [
      {
        id: "m4",
        from: "doctor",
        content: "Bonjour, votre dossier est prêt pour la consultation.",
        time: "Hier",
      },
      {
        id: "m5",
        from: "patient",
        content: "Merci, je serai là à l'heure.",
        time: "Hier",
      },
    ],
  },
  {
    id: "c3",
    doctorId: "d3",
    unread: 1,
    lastMessage: "Envoyez-moi une photo si la lésion change.",
    lastTime: "Lun",
    messages: [
      {
        id: "m6",
        from: "doctor",
        content: "Continuez la crème pendant encore 5 jours.",
        time: "Lun",
      },
      {
        id: "m7",
        from: "doctor",
        content: "Envoyez-moi une photo si la lésion change.",
        time: "Lun",
      },
    ],
  },
];

export default function MessagesScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 820;
  const [query, setQuery] = useState("");
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(INITIAL_CONVERSATIONS[0]?.id ?? "");
  const [draft, setDraft] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return conversations;

    return conversations.filter((conversation) => {
      const doctor = getDoctor(conversation.doctorId);
      return (
        `${doctor.firstName} ${doctor.lastName}`
          .toLowerCase()
          .includes(normalized) ||
        doctor.specialty.toLowerCase().includes(normalized) ||
        conversation.lastMessage.toLowerCase().includes(normalized)
      );
    });
  }, [conversations, query]);

  const activeConversation =
    filtered.find((conversation) => conversation.id === activeId) ??
    filtered[0] ??
    null;
  const activeDoctor = activeConversation
    ? getDoctor(activeConversation.doctorId)
    : null;

  const sendMessage = () => {
    const content = draft.trim();
    if (!content || !activeConversation) return;

    const message: Message = {
      id: `m-${Date.now()}`,
      from: "patient",
      content,
      time: "Maintenant",
    };

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeConversation.id
          ? {
              ...conversation,
              lastMessage: content,
              lastTime: "Maint.",
              unread: 0,
              messages: [...conversation.messages, message],
            }
          : conversation,
      ),
    );
    setDraft("");
  };

  const selectConversation = (id: string) => {
    setActiveId(id);
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id ? { ...conversation, unread: 0 } : conversation,
      ),
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <SafeScreen style={styles.screen}>
        <View style={styles.headerCard}>
          <View style={styles.headerTopRow}>
            <View style={styles.headerIcon}>
              <MaterialCommunityIcons
                name="message-text-outline"
                size={20}
                color={COLORS.primary}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Messagerie</Text>
              <Text style={styles.subtitle}>
                Communiquez en toute confidentialité avec vos médecins.
              </Text>
            </View>
          </View>

          <View style={styles.searchBar}>
            <MaterialCommunityIcons
              name="magnify"
              size={18}
              color={COLORS.muted}
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Rechercher"
              placeholderTextColor={COLORS.muted}
              style={styles.searchInput}
            />
          </View>
        </View>

        <View style={[styles.panel, isWide && styles.panelWide]}>
          <View style={[styles.listPane, isWide && styles.listPaneWide]}>
            <Text style={styles.sectionTitle}>Conversations</Text>
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              renderItem={({ item }) => {
                const doctor = getDoctor(item.doctorId);
                const isActive = item.id === activeConversation?.id;

                return (
                  <TouchableOpacity
                    style={[
                      styles.conversationItem,
                      isActive && styles.conversationItemActive,
                    ]}
                    onPress={() => selectConversation(item.id)}
                    activeOpacity={0.85}
                  >
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {getInitials(doctor.firstName, doctor.lastName)}
                      </Text>
                      <View
                        style={[
                          styles.statusDot,
                          doctor.online && styles.statusDotOnline,
                        ]}
                      />
                    </View>

                    <View style={styles.conversationBody}>
                      <View style={styles.conversationTopRow}>
                        <Text style={styles.conversationName} numberOfLines={1}>
                          Dr. {doctor.lastName}
                        </Text>
                        <Text style={styles.conversationTime}>
                          {item.lastTime}
                        </Text>
                      </View>
                      <Text
                        style={styles.conversationMessage}
                        numberOfLines={1}
                      >
                        {item.lastMessage}
                      </Text>
                      <Text style={styles.specialtyChip}>
                        {doctor.specialty}
                      </Text>
                    </View>

                    {!!item.unread && (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadText}>{item.unread}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <View style={[styles.chatPane, isWide && styles.chatPaneWide]}>
            {activeConversation && activeDoctor ? (
              <>
                <View style={styles.chatHeader}>
                  <View style={styles.avatarLarge}>
                    <Text style={styles.avatarText}>
                      {getInitials(
                        activeDoctor.firstName,
                        activeDoctor.lastName,
                      )}
                    </Text>
                    <View
                      style={[
                        styles.statusDot,
                        styles.statusDotLarge,
                        activeDoctor.online && styles.statusDotOnline,
                      ]}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.chatTitle}>
                      Dr. {activeDoctor.firstName} {activeDoctor.lastName}
                    </Text>
                    <Text style={styles.chatSubtitle}>
                      {activeDoctor.specialty} ·{" "}
                      {activeDoctor.online ? "En ligne" : "Hors ligne"}
                    </Text>
                  </View>
                </View>

                <ScrollView
                  style={styles.messagesArea}
                  contentContainerStyle={styles.messagesContent}
                >
                  {activeConversation.messages.map((message) => {
                    const mine = message.from === "patient";
                    return (
                      <View
                        key={message.id}
                        style={[
                          styles.messageRow,
                          mine ? styles.messageRowMine : styles.messageRowOther,
                        ]}
                      >
                        <View
                          style={[
                            styles.messageBubble,
                            mine
                              ? styles.messageBubbleMine
                              : styles.messageBubbleOther,
                          ]}
                        >
                          <Text
                            style={[
                              styles.messageText,
                              mine
                                ? styles.messageTextMine
                                : styles.messageTextOther,
                            ]}
                          >
                            {message.content}
                          </Text>
                          <Text
                            style={[
                              styles.messageTime,
                              mine
                                ? styles.messageTimeMine
                                : styles.messageTimeOther,
                            ]}
                          >
                            {message.time}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>

                <View style={styles.composer}>
                  <TextInput
                    value={draft}
                    onChangeText={setDraft}
                    placeholder="Écrire un message…"
                    placeholderTextColor={COLORS.muted}
                    multiline
                    style={styles.composerInput}
                  />
                  <TouchableOpacity
                    style={styles.sendButton}
                    onPress={sendMessage}
                    activeOpacity={0.85}
                  >
                    <MaterialCommunityIcons
                      name="send"
                      size={16}
                      color={COLORS.card}
                    />
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons
                  name="chat-outline"
                  size={48}
                  color={COLORS.muted}
                />
                <Text style={styles.emptyTitle}>Aucune conversation</Text>
                <Text style={styles.emptyText}>
                  Sélectionnez une conversation pour afficher le chat.
                </Text>
              </View>
            )}
          </View>
        </View>
      </SafeScreen>
    </KeyboardAvoidingView>
  );
}

function getDoctor(doctorId: string) {
  const doctor = DOCTORS.find((item) => item.id === doctorId);
  if (!doctor) {
    return DOCTORS[0];
  }
  return doctor;
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  page: {
    padding: 14,
    paddingBottom: 24,
    gap: 12,
  },
  headerCard: {
    width: "100%",
    maxWidth: 1040,
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  searchBar: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FCFEFF",
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    paddingVertical: 0,
  },
  panel: {
    width: "100%",
    maxWidth: 1040,
    gap: 12,
  },
  panelWide: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  listPane: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
  },
  listPaneWide: {
    width: 320,
    flexShrink: 0,
  },
  chatPane: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 520,
    overflow: "hidden",
  },
  chatPaneWide: {
    flex: 1,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 10,
  },
  separator: {
    height: 10,
  },
  conversationItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    borderRadius: 14,
    padding: 12,
  },
  conversationItemActive: {
    backgroundColor: COLORS.primarySoft,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarLarge: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarText: {
    color: COLORS.card,
    fontSize: 14,
    fontWeight: "800",
  },
  statusDot: {
    position: "absolute",
    top: 7,
    right: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.muted,
  },
  statusDotLarge: {
    top: 8,
    right: 8,
  },
  statusDotOnline: {
    backgroundColor: "#27AE60",
  },
  conversationBody: {
    flex: 1,
    minWidth: 0,
  },
  conversationTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  conversationName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },
  conversationTime: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "600",
  },
  conversationMessage: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 12,
  },
  specialtyChip: {
    alignSelf: "flex-start",
    marginTop: 8,
    color: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
    fontSize: 10,
    fontWeight: "700",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
  },
  unreadBadge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 6,
  },
  unreadText: {
    color: COLORS.card,
    fontSize: 11,
    fontWeight: "800",
  },
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  chatTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
  },
  chatSubtitle: {
    marginTop: 2,
    color: COLORS.muted,
    fontSize: 12,
  },
  messagesArea: {
    flex: 1,
    backgroundColor: "#F8FBFD",
  },
  messagesContent: {
    padding: 14,
    gap: 10,
  },
  messageRow: {
    flexDirection: "row",
  },
  messageRowMine: {
    justifyContent: "flex-end",
  },
  messageRowOther: {
    justifyContent: "flex-start",
  },
  messageBubble: {
    maxWidth: "82%",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  messageBubbleMine: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  messageBubbleOther: {
    backgroundColor: COLORS.card,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 19,
  },
  messageTextMine: {
    color: COLORS.card,
  },
  messageTextOther: {
    color: COLORS.text,
  },
  messageTime: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: "600",
  },
  messageTimeMine: {
    color: "rgba(255,255,255,0.75)",
  },
  messageTimeOther: {
    color: COLORS.muted,
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  composerInput: {
    flex: 1,
    minHeight: 46,
    maxHeight: 110,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: "#FCFEFF",
    color: COLORS.text,
    fontSize: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 8,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "800",
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },
});
