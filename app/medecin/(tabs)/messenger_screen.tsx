import { Search, Send } from "lucide-react-native";
import React, { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { UserAvatar } from "../../../components/UserAvatar";
import { CONVERSATIONS, PATIENTS } from "../../../src/data/mock";

const DOCTOR_ID = "d1";

export default function MedecinMessagerie() {
  const doctorConversations = CONVERSATIONS.map((conv) => ({
    ...conv,
    patientId: "p1",
  }));

  const [active, setActive] = useState(doctorConversations[0].id);
  const [text, setText] = useState("");
  const [convs, setConvs] = useState(doctorConversations);

  const current = convs.find((c) => c.id === active)!;
  const patient = PATIENTS.find((p) => p.id === current.patientId)!;

  const send = () => {
    if (!text.trim()) return;

    setConvs((cs) =>
      cs.map((c) =>
        c.id === active
          ? {
              ...c,
              lastMessage: text,
              lastTime: "Maint.",
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  from: DOCTOR_ID,
                  to: c.patientId,
                  content: text,
                  time: "Maintenant",
                  read: true,
                },
              ],
            }
          : c,
      ),
    );

    setText("");
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>Messagerie</Text>

      <View style={styles.layout}>
        {/* LIST */}
        <View style={styles.list}>
          <View style={styles.searchBox}>
            <Search size={16} color="#999" />
            <TextInput placeholder="Rechercher…" style={styles.input} />
          </View>

          <FlatList
            data={convs}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => {
              const p = PATIENTS.find((x) => x.id === item.patientId)!;
              const isActive = item.id === active;

              return (
                <TouchableOpacity
                  onPress={() => setActive(item.id)}
                  style={[styles.conv, isActive && styles.convActive]}
                >
                  <UserAvatar name={`${p.firstName} ${p.lastName}`} />

                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>
                      {p.firstName} {p.lastName}
                    </Text>
                    <Text style={styles.msg} numberOfLines={1}>
                      {item.lastMessage}
                    </Text>
                  </View>

                  {item.unread > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.unread}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* CHAT */}
        <View style={styles.chat}>
          <View style={styles.chatHeader}>
            <UserAvatar name={`${patient.firstName} ${patient.lastName}`} />
            <View>
              <Text style={styles.chatName}>
                {patient.firstName} {patient.lastName}
              </Text>
              <Text style={styles.chatMeta}>Patient</Text>
            </View>
          </View>

          <FlatList
            data={current.messages}
            keyExtractor={(i) => i.id}
            contentContainerStyle={{ padding: 10 }}
            renderItem={({ item }) => {
              const mine = item.from === DOCTOR_ID;

              return (
                <View
                  style={[styles.msgRow, mine ? styles.right : styles.left]}
                >
                  <View
                    style={[
                      styles.bubble,
                      mine ? styles.bubbleMine : styles.bubbleOther,
                    ]}
                  >
                    <Text
                      style={{
                        color: mine ? "#fff" : "#000",
                      }}
                    >
                      {item.content}
                    </Text>
                  </View>
                </View>
              );
            }}
          />

          {/* INPUT */}
          <View style={styles.inputBar}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Écrire un message…"
              style={styles.inputMsg}
            />

            <TouchableOpacity onPress={send} style={styles.sendBtn}>
              <Send size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F8FA", padding: 12 },

  title: { fontSize: 20, fontWeight: "700", marginBottom: 10 },

  layout: { flex: 1 },

  list: {
    height: 220,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 10,
    padding: 8,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 8,
    backgroundColor: "#F2F2F2",
    borderRadius: 10,
    marginBottom: 8,
  },

  input: { flex: 1 },

  conv: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 10,
    borderRadius: 10,
  },

  convActive: { backgroundColor: "#E8F0FF" },

  name: { fontWeight: "600" },
  msg: { fontSize: 12, color: "#666" },

  badge: {
    backgroundColor: "#2E7DFF",
    paddingHorizontal: 6,
    borderRadius: 10,
  },

  badgeText: { color: "#fff", fontSize: 10 },

  chat: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
  },

  chatHeader: {
    flexDirection: "row",
    gap: 10,
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  chatName: { fontWeight: "700" },
  chatMeta: { fontSize: 12, color: "#666" },

  msgRow: { marginVertical: 4 },

  left: { alignItems: "flex-start" },
  right: { alignItems: "flex-end" },

  bubble: {
    maxWidth: "75%",
    padding: 10,
    borderRadius: 14,
  },

  bubbleMine: { backgroundColor: "#2E7DFF" },
  bubbleOther: { backgroundColor: "#EEE" },

  inputBar: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
    gap: 8,
  },

  inputMsg: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    borderRadius: 20,
    paddingHorizontal: 12,
  },

  sendBtn: {
    backgroundColor: "#2E7DFF",
    padding: 10,
    borderRadius: 20,
  },
});
