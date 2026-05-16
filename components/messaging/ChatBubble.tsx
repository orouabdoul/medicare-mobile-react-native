import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Check, CheckCheck } from 'lucide-react-native';

interface ChatBubbleProps {
  content: string;
  time: string;
  isMine: boolean;
  status?: 'sent' | 'delivered' | 'read';
}

export function ChatBubble({ content, time, isMine, status = 'read' }: ChatBubbleProps) {
  return (
    <View style={[styles.container, isMine ? styles.mineContainer : styles.otherContainer]}>
      <View style={[
        styles.bubble,
        isMine ? styles.mineBubble : styles.otherBubble,
        !isMine && styles.otherShadow
      ]}>
        <Text style={[styles.text, isMine ? styles.mineText : styles.otherText]}>
          {content}
        </Text>
        <View style={styles.footer}>
          <Text style={[styles.time, isMine ? styles.mineTime : styles.otherTime]}>
            {time}
          </Text>
          {isMine && (
            <View style={styles.status}>
              {status === 'read' ? (
                <CheckCheck size={13} color="rgba(255,255,255,0.85)" strokeWidth={2.5} />
              ) : (
                <Check size={13} color="rgba(255,255,255,0.7)" strokeWidth={2.5} />
              )}
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 4,
  },
  mineContainer: {
    justifyContent: 'flex-end',
  },
  otherContainer: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '85%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
  },
  mineBubble: {
    backgroundColor: '#1A6B8A',
    borderBottomRightRadius: 4,
    shadowColor: "#1A6B8A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  otherBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#F0F3F6',
  },
  otherShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
  },
  mineText: {
    color: '#FFFFFF',
    fontWeight: '400',
  },
  otherText: {
    color: '#2C3E50',
    fontWeight: '400',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  time: {
    fontSize: 10,
    fontWeight: '500',
  },
  mineTime: {
    color: 'rgba(255,255,255,0.75)',
  },
  otherTime: {
    color: '#95A5A6',
  },
  status: {
    marginLeft: 4,
  },
});
