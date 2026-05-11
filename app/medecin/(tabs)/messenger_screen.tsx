import { Search, Send } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeScreen } from "../../../components/SafeScreen";
import { UserAvatar } from "../../../components/UserAvatar";
import { useResponsiveLayout } from "../../../hooks/use-responsive-layout";
import { CONVERSATIONS, PATIENTS } from "../../../src/data/mock";

const DOCTOR_ID = "d1";

export default function MedecinMessagerie() {
  const { contentWidth } = useResponsiveLayout();
  // Map conversations to include patientId like the web mock
  const initialConvs = CONVERSATIONS.map((conv) => ({
    ...conv,
    patientId: "p1",
  }));
  const [convs, setConvs] = useState(initialConvs);
  const [active, setActive] = useState(initialConvs[0].id);
  const [text, setText] = useState("");

  const current = convs.find((c) => c.id === active) ?? convs[0];
  const patient = PATIENTS.find((p) => p.id === current.patientId)!;

  const scrollRef = useRef<any>(null);

  const send = () => {
    if (!text.trim()) return;
    const now = new Date();
    const timeLabel = now.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setConvs((cs) =>
      cs.map((c) =>
        c.id === active
          ? {
              ...c,
              lastMessage: text,
              lastTime: timeLabel,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  from: DOCTOR_ID,
                  to: c.patientId,
                  content: text,
                  time: timeLabel,
                  read: true,
                },
              ],
            }
          : c,
      ),
    );
    setText("");
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
  };

  const renderConversation = ({ item }: { item: (typeof initialConvs)[0] }) => {
    const p = PATIENTS.find((pp) => pp.id === item.patientId)!;
    const isActive = item.id === active;
    return (
      <TouchableOpacity
        onPress={() => setActive(item.id)}
        style={[styles.convItem, isActive && styles.convItemActive]}
      >
        <UserAvatar name={`${p.firstName} ${p.lastName}`} size="md" />
        <View style={styles.convMeta}>
          <View style={styles.convTop}>
            <Text style={styles.convName}>
              {p.firstName} {p.lastName}
            </Text>
            <Text style={styles.convTime}>{item.lastTime}</Text>
          </View>
          <Text style={styles.convLast} numberOfLines={1}>
            {item.lastMessage}
          </Text>
        </View>
        {item.unread > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{item.unread}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeScreen scroll={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.screen}
      >
        <ScrollView
          style={styles.pageScroll}
          contentContainerStyle={styles.pageContent}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ width: contentWidth, maxWidth: 1040 }}>
            <Text style={styles.headerTitle}>Messagerie</Text>
            <Text style={styles.headerSubtitle}>
              Communiquez en toute confidentialité avec vos patients.
            </Text>

            <View
              style={[
                styles.container,
                contentWidth > 720
                  ? styles.containerRow
                  : styles.containerColumn,
              ]}
            >
              <View
                style={[
                  styles.listPane,
                  contentWidth > 720
                    ? styles.listPaneDesktop
                    : styles.listPaneMobile,
                ]}
              >
                <View style={styles.searchRow}>
                  <Search color="#8A9BB0" size={18} />
                  <TextInput
                    placeholder="Rechercher…"
                    style={styles.searchInput}
                  />
                </View>

                <ScrollView
                  style={styles.convList}
                  contentContainerStyle={{}}
                  showsVerticalScrollIndicator={false}
                >
                  {convs.map((c) => (
                    <React.Fragment key={c.id}>
                      {renderConversation({ item: c })}
                    </React.Fragment>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.chatPane}>
                <View style={styles.chatHeader}>
                  <UserAvatar
                    name={`${patient.firstName} ${patient.lastName}`}
                    size="md"
                  />
                  <View style={{ marginLeft: 10 }}>
                    <Text style={styles.chatName}>
                      {patient.firstName} {patient.lastName}
                    </Text>
                    <Text style={styles.chatSubtitle}>
                      Patient · {patient.bloodGroup}
                    </Text>
                  </View>
                </View>

                <ScrollView
                  ref={scrollRef}
                  style={styles.messages}
                  contentContainerStyle={{ padding: 12 }}
                  nestedScrollEnabled
                >
                  {current.messages.map((m) => {
                    const mine = m.from === DOCTOR_ID;
                    return (
                      <View
                        key={m.id}
                        style={[
                          styles.messageRow,
                          mine
                            ? styles.messageRowMine
                            : styles.messageRowRemote,
                        ]}
                      >
                        <View
                          style={[
                            styles.bubble,
                            mine ? styles.bubbleMine : styles.bubbleRemote,
                          ]}
                        >
                          <Text
                            style={
                              mine
                                ? styles.bubbleTextMine
                                : styles.bubbleTextRemote
                            }
                          >
                            {m.content}
                          </Text>
                          <Text
                            style={[
                              styles.messageTime,
                              mine
                                ? styles.messageTimeMine
                                : styles.messageTimeRemote,
                            ]}
                          >
                            {m.time}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>

                <View style={styles.composerRow}>
                  <TextInput
                    value={text}
                    onChangeText={setText}
                    placeholder="Écrire un message…"
                    style={styles.composerInput}
                  />
                  <TouchableOpacity
                    onPress={send}
                    style={styles.sendBtn}
                    accessibilityLabel="Envoyer"
                  >
                    <Send color="#FFF" size={16} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F7F9FC" },
  pageScroll: { flex: 1, alignSelf: "stretch" },
  pageContent: {
    paddingHorizontal: 16,
    alignItems: "center",
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1C2B3A",
    marginTop: 12,
  },
  headerSubtitle: { color: "#8A9BB0", marginBottom: 12 },
  container: {
    backgroundColor: "transparent",
    width: "100%",
    alignSelf: "stretch",
    minHeight: 520,
  },
  containerRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 12,
  },
  containerColumn: {
    flexDirection: "column",
    gap: 12,
  },

  listPane: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  listPaneDesktop: {
    width: 320,
  },
  listPaneMobile: {
    width: "100%",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#E8EDF2",
  },
  searchInput: { marginLeft: 8, flex: 1, height: 36 },
  convList: { maxHeight: 520 },
  convItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#F1F5F9",
  },
  convItemActive: { backgroundColor: "#EAF4F7" },
  convMeta: { flex: 1, marginLeft: 10 },
  convTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  convName: { fontWeight: "700" },
  convTime: { color: "#8A9BB0", fontSize: 12 },
  convLast: { color: "#6B7280", fontSize: 12, marginTop: 4 },
  unreadBadge: {
    backgroundColor: "#1A6B8A",
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  unreadText: { color: "#fff", fontWeight: "700" },

  chatPane: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E8EDF2",
    minHeight: 520,
  },
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#E8EDF2",
  },
  chatName: { fontWeight: "700" },
  chatSubtitle: { color: "#8A9BB0", fontSize: 12 },

  messages: { flex: 1, marginBottom: 8, paddingBottom: 12 },
  messageRow: { marginBottom: 8 },
  messageRowMine: { alignItems: "flex-end", paddingHorizontal: 12 },
  messageRowRemote: { alignItems: "flex-start", paddingHorizontal: 12 },
  bubble: { maxWidth: "85%", borderRadius: 14, padding: 10 },
  bubbleMine: { backgroundColor: "#1A6B8A" },
  bubbleRemote: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8EDF2",
  },
  bubbleTextMine: { color: "#FFFFFF" },
  bubbleTextRemote: { color: "#1C2B3A" },
  messageTime: { marginTop: 6, fontSize: 10 },
  messageTimeMine: { color: "rgba(255,255,255,0.8)", textAlign: "right" },
  messageTimeRemote: { color: "#8A9BB0" },

  composerRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#E8EDF2",
    backgroundColor: "#FFFFFF",
  },
  composerInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: 12,
    backgroundColor: "#F3F6F9",
    borderRadius: 20,
  },
  sendBtn: {
    marginLeft: 8,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A6B8A",
    alignItems: "center",
    justifyContent: "center",
  },
});
