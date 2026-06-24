import React, {useEffect, useRef, useState} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';
import {COLORS, TYPO, LAYOUT} from '../styles/theme';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

const PRIMARY = '#2E7D32';
const AI_ENDPOINT =
  'http://10.0.2.2:5678/webhook-test/a1320cd3-4f40-4b8c-8388-64b321b9ce41';

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Main: undefined;
};

type ChatScreenProps = NativeStackScreenProps<RootStackParamList, 'Main'>;

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
};

const getTimeStamp = () =>
  new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});

const ChatScreen: React.FC<ChatScreenProps> = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'ai-0',
      sender: 'ai',
      text: "Hi! I'm VetCare AI 🐾 Ask me anything about your pet's health!",
      time: getTimeStamp(),
    },
  ]);
  const [draft, setDraft] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({animated: true});
    }, 100);
    return () => clearTimeout(timer);
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: getTimeStamp(),
    };

    setMessages(prev => [...prev, userMessage]);
    setDraft('');
    setIsTyping(true);

    try {
      const response = await axios.post(AI_ENDPOINT, {message: trimmed});
      const aiText =
        response?.data?.message ||
        response?.data?.response ||
        "I'm sorry, I couldn't generate a reply right now.";

      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiText,
        time: getTimeStamp(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: `ai-error-${Date.now()}`,
          sender: 'ai',
          text: 'VetCare AI is unavailable right now. Please try again in a moment.',
          time: getTimeStamp(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 70}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>VetCare AI</Text>
          <Text style={styles.subtitle}>
            Ask questions about your pet's health and get fast guidance.
          </Text>
        </View>

        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.chatList}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {messages.map(message => {
            const isUser = message.sender === 'user';
            return (
              <View
                key={message.id}
                style={[
                  styles.messageRow,
                  isUser ? styles.sentRow : styles.receivedRow,
                ]}>
                <View
                  style={[
                    styles.messageBubble,
                    isUser ? styles.sentBubble : styles.receivedBubble,
                  ]}>
                  <Text style={[styles.messageText, isUser && styles.sentText]}>
                    {message.text}
                  </Text>
                  <Text style={styles.messageTime}>{message.time}</Text>
                </View>
              </View>
            );
          })}

          {isTyping && (
            <View style={[styles.messageRow, styles.receivedRow]}>
              <View style={[styles.messageBubble, styles.typingBubble]}>
                <Text style={styles.typingText}>VetCare AI is typing...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            placeholder="Ask VetCare AI..."
            placeholderTextColor="#999"
            multiline
            value={draft}
            onChangeText={setDraft}
            returnKeyType="send"
            onSubmitEditing={sendMessage}
            blurOnSubmit={false}
          />
          <TouchableOpacity
            style={styles.sendButton}
            onPress={sendMessage}
            activeOpacity={0.8}>
            <Text style={styles.sendButtonText}>➤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: LAYOUT.padding,
    paddingTop: LAYOUT.padding,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: TYPO.headerSize,
    fontWeight: '700',
    color: PRIMARY,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: TYPO.bodySize,
    color: COLORS.caption,
    lineHeight: 22,
  },
  chatList: {
    paddingBottom: 16,
  },
  messageRow: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  sentRow: {
    justifyContent: 'flex-end',
  },
  receivedRow: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '85%',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
  },
  sentBubble: {
    backgroundColor: PRIMARY,
  },
  receivedBubble: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  typingBubble: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  messageText: {
    fontSize: 15,
    color: COLORS.body,
    lineHeight: 22,
  },
  sentText: {
    color: '#FFFFFF',
  },
  messageTime: {
    fontSize: 11,
    color: '#777',
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  typingText: {
    fontSize: 14,
    color: COLORS.body,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
  },
  input: {
    flex: 1,
    minHeight: 45,
    maxHeight: 120,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.body,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  sendButton: {
    marginLeft: 10,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 3,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    lineHeight: 24,
    fontWeight: '700',
  },
});

export default ChatScreen;
