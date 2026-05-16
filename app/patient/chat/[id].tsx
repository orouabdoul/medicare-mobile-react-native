import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Phone, Video, Info } from 'lucide-react-native';
import { useChat } from '../../../src/context/ChatContext';
import { ChatBubble } from '../../../components/messaging/ChatBubble';
import { MessageInput } from '../../../components/messaging/MessageInput';
import { UserAvatar } from '../../../components/UserAvatar';
import { DOCTORS } from '../../../src/data/mock';
import { SafeScreen } from '../../../components/SafeScreen';

const PATIENT_ID = "p1";

export default function PatientChatDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getConversation, sendMessage, markAsRead } = useChat();
  const scrollRef = useRef<ScrollView>(null);

  const conversation = getConversation(id as string);
  const doctor = DOCTORS.find(d => d.id === conversation?.participantId) || DOCTORS[0];

  useEffect(() => {
    if (id) {
      markAsRead(id as string);
    }
  }, [id, markAsRead]);

  useEffect(() => {
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [conversation?.messages.length]);

  if (!conversation) return null;

  const handleSend = (content: string) => {
    sendMessage(conversation.id, content, PATIENT_ID, doctor.id);
  };

  return (
    <SafeScreen scroll={false} style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={28} color="#1E293B" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.userInfo} activeOpacity={0.7}>
            <View style={styles.avatar}>
               <Text style={styles.avatarText}>{doctor.firstName[0]}{doctor.lastName[0]}</Text>
            </View>
            <View style={styles.userMeta}>
              <Text style={styles.userName}>Dr. {doctor.firstName} {doctor.lastName}</Text>
              <View style={styles.statusContainer}>
                <View style={[styles.statusDot, doctor.online && styles.statusDotOnline]} />
                <Text style={styles.userStatus}>{doctor.specialty} · {doctor.online ? 'En ligne' : 'Hors ligne'}</Text>
              </View>
            </View>
          </TouchableOpacity>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Phone size={20} color="#1A6B8A" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.securityNote}>
            <Info size={12} color="#64748B" />
            <Text style={styles.securityText}>Échanges sécurisés et confidentiels.</Text>
          </View>

          {conversation.messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              content={msg.content}
              time={msg.time}
              isMine={msg.from === PATIENT_ID}
              status={msg.read ? 'read' : 'sent'}
            />
          ))}
        </ScrollView>

        <MessageInput onSend={handleSend} />
      </KeyboardAvoidingView>
    </SafeScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 3,
  },
  backButton: {
    padding: 8,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: '#1A6B8A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
  userMeta: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
    marginRight: 6,
  },
  statusDotOnline: {
    backgroundColor: '#10B981',
  },
  userStatus: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 4,
    marginRight: 8,
  },
  actionButton: {
    padding: 10,
    borderRadius: 12,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 24,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 20,
    gap: 6,
  },
  securityText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
});
