import { ChevronLeft, MoreVertical, Phone, Send } from "lucide-react-native";
import React, { useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

// --- INTERFACES ---
interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  time: string;
}

interface ChatScreenProps {
  route: any; // Idéalement RouteProp<RootStackParamList, 'Chat'>
  navigation: any;
}

const CHAT_COLORS = {
  primary: "#1A6B8A",
  received: "#E8EDF2",
  background: "#F7F9FC",
  textDark: "#1C2B3A",
  textWhite: "#FFFFFF",
};

// Change cette partie dans ton fichier ChatScreen.tsx
const MOCK_MESSAGES: Message[] = [
  {
    id: "1",
    text: "Bonjour Jean, comment vous sentez-vous aujourd'hui ?",
    sender: "other" as const, // Force la valeur littérale
    time: "10:00",
  },
  {
    id: "2",
    text: "Bonjour Docteur, beaucoup mieux. La fièvre est tombée.",
    sender: "me" as const,
    time: "10:05",
  },
  {
    id: "3",
    text: "C'est une excellente nouvelle. Avez-vous terminé le traitement ?",
    sender: "other" as const,
    time: "10:06",
  },
].reverse();

// Correction de l'erreur sur route et navigation
export default function ChatScreen({ route, navigation }: ChatScreenProps) {
  const [message, setMessage] = useState<string>("");

  // Récupération sécurisée des paramètres
  const user = route.params?.user || { name: "Dr. Koffi Mensah", online: true };

  const renderMessage = ({ item }: { item: Message }) => (
    <View
      style={[
        styles.msgWrapper,
        item.sender === "me" ? styles.msgMe : styles.msgOther,
      ]}
    >
      <View
        style={[
          styles.bubble,
          item.sender === "me" ? styles.bubbleMe : styles.bubbleOther,
        ]}
      >
        <Text
          style={[
            styles.msgText,
            item.sender === "me" ? styles.textMe : styles.textOther,
          ]}
        >
          {item.text}
        </Text>
      </View>
      <Text style={styles.timestamp}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color={CHAT_COLORS.primary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{user.name}</Text>
          <Text style={styles.headerStatus}>
            {user.online ? "En ligne" : "Vu récemment"}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn}>
            <Phone size={20} color={CHAT_COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MoreVertical size={20} color={CHAT_COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={MOCK_MESSAGES}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatList}
        inverted
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View style={styles.inputArea}>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Écrire un message..."
              style={styles.textInput}
              multiline
              value={message}
              onChangeText={setMessage}
            />
            <TouchableOpacity
              disabled={!message.trim()}
              onPress={() => setMessage("")}
              style={[styles.sendBtn, !message.trim() && { opacity: 0.5 }]}
            >
              <Send size={20} color={CHAT_COLORS.textWhite} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CHAT_COLORS.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E8EDF2",
  },
  headerInfo: { flex: 1, marginLeft: 10 },
  headerName: { fontSize: 16, fontWeight: "700", color: CHAT_COLORS.textDark },
  headerStatus: { fontSize: 12, color: "#27AE60", fontWeight: "500" },
  headerActions: { flexDirection: "row" },
  iconBtn: { marginLeft: 15 },
  chatList: { padding: 16 },
  msgWrapper: { marginBottom: 16, maxWidth: "80%" },
  msgMe: { alignSelf: "flex-end" },
  msgOther: { alignSelf: "flex-start" },
  bubble: { padding: 12, borderRadius: 16 },
  bubbleMe: {
    backgroundColor: CHAT_COLORS.primary,
    borderBottomRightRadius: 4,
  },
  bubbleOther: {
    backgroundColor: CHAT_COLORS.received,
    borderBottomLeftRadius: 4,
  },
  msgText: { fontSize: 15, lineHeight: 20 },
  textMe: { color: "#FFF" },
  textOther: { color: CHAT_COLORS.textDark },
  timestamp: {
    fontSize: 10,
    color: "#8A9BB0",
    marginTop: 4,
    alignSelf: "flex-end",
  },
  inputArea: {
    padding: 12,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#E8EDF2",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F4F8",
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    maxHeight: 100,
    color: CHAT_COLORS.textDark,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: CHAT_COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
});
