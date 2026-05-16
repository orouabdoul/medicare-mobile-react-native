import React, { createContext, useContext, useState, useCallback } from 'react';
import { CONVERSATIONS as MOCK_CONVERSATIONS, Message, Conversation } from '../data/mock';

interface ChatContextType {
  conversations: Conversation[];
  sendMessage: (conversationId: string, content: string, fromId: string, toId: string) => void;
  getConversation: (conversationId: string) => Conversation | undefined;
  markAsRead: (conversationId: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);

  const getConversationsForUser = useCallback((userId: string) => {
    // Dans un vrai système, on filtrerait par les messages où userId est présent.
    // Pour la démo, on adapte le participantId s'il correspond à l'utilisateur actuel
    // (pour simuler que le "participant" est toujours "l'autre personne")
    return conversations.map(conv => {
      // Si je suis le médecin d1 et que le participant de la conv est d1,
      // alors pour moi, l'autre personne est p1 (le patient dans les messages)
      if (conv.participantId === userId) {
        const otherMsg = conv.messages.find(m => m.from !== userId || m.to !== userId);
        const otherId = otherMsg ? (otherMsg.from === userId ? otherMsg.to : otherMsg.from) : 'p1';
        return { ...conv, participantId: otherId };
      }
      return conv;
    });
  }, [conversations]);

  const getConversation = useCallback((id: string) => {
    return conversations.find(c => c.id === id);
  }, [conversations]);

  const sendMessage = useCallback((conversationId: string, content: string, fromId: string, toId: string) => {
    const now = new Date();
    const timeLabel = now.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newMessage: Message = {
      id: `m-${Date.now()}`,
      from: fromId,
      to: toId,
      content,
      time: timeLabel,
      read: true, // Message sent by user is considered read by them
    };

    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          lastMessage: content,
          lastTime: timeLabel,
          messages: [...conv.messages, newMessage],
        };
      }
      return conv;
    }));

    // Here we would normally emit a socket event or call an API
    console.log(`Sending message to ${toId}: ${content}`);
  }, []);

  const markAsRead = useCallback((conversationId: string) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          unread: 0,
          messages: conv.messages.map(m => ({ ...m, read: true }))
        };
      }
      return conv;
    }));
  }, []);

  return (
    <ChatContext.Provider value={{ conversations, sendMessage, getConversation, markAsRead }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
