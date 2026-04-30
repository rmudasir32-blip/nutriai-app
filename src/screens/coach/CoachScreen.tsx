import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { Header } from '../../components/Header';
import { useAppStore } from '../../store';
import { COACH_REPLIES, COACH_STARTERS } from '../../data/seed';
import { colors, radius } from '../../theme';
import { ChatMessage } from '../../types';

export const CoachScreen: React.FC = () => {
  const chat = useAppStore((s) => s.chat);
  const addChat = useAppStore((s) => s.addChat);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (chat.length === 0) {
      addChat({
        id: 'm-init',
        role: 'ai',
        text: 'Hi Alex! How can I help you today?',
        ts: Date.now(),
      });
    }
  }, [chat.length, addChat]);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
  }, [chat.length, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    addChat({ id: `m-${Date.now()}`, role: 'user', text, ts: Date.now() });
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply = COACH_REPLIES.default;
      addChat({
        id: `m-${Date.now() + 1}`,
        role: 'ai',
        text: reply.text,
        suggestions: reply.suggestions,
        ts: Date.now() + 1,
      });
      setTyping(false);
    }, 900);
  };

  return (
    <Screen noPadding>
      <View style={{ paddingHorizontal: 20 }}>
        <Header
          back
          right={
            <View style={styles.online}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online</Text>
            </View>
          }
        />
        <View style={styles.headerRow}>
          <View style={styles.avatar}>
            <Ionicons name="sparkles" size={20} color={colors.green} />
          </View>
          <View>
            <Text style={styles.title}>AI Coach</Text>
            <Text style={styles.subtitle}>Your personal nutritionist</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={20}
      >
        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, gap: 12 }}
        >
          {chat.map((m) => (
            <Bubble key={m.id} message={m} />
          ))}
          {typing && (
            <Animated.View entering={FadeIn} style={[styles.bubble, styles.aiBubble]}>
              <Text style={{ color: colors.textMuted }}>NutriAI is typing…</Text>
            </Animated.View>
          )}
          {chat.length <= 2 && (
            <View style={styles.startersWrap}>
              <Text style={styles.startersTitle}>Quick starts</Text>
              {COACH_STARTERS.map((s, i) => (
                <Animated.View key={s} entering={FadeInDown.delay(i * 60)}>
                  <Pressable style={styles.starter} onPress={() => send(s)}>
                    <Text style={styles.starterText}>{s}</Text>
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          )}
        </ScrollView>

        <View style={styles.inputBar}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask anything about nutrition…"
            placeholderTextColor={colors.textPlaceholder}
            style={styles.input}
            onSubmitEditing={() => send(input)}
            returnKeyType="send"
          />
          <Pressable
            onPress={() => send(input)}
            style={[styles.sendBtn, !input.trim() && { opacity: 0.4 }]}
            disabled={!input.trim()}
          >
            <Ionicons name="arrow-up" size={18} color="#0B0F0E" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const Bubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.role === 'user';
  return (
    <Animated.View entering={FadeIn.duration(280)}>
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}>
        <Text style={[styles.bubbleText, isUser && { color: '#0B0F0E' }]}>{message.text}</Text>
      </View>
      {message.suggestions && message.suggestions.length > 0 && (
        <View style={styles.suggestionList}>
          <Text style={styles.suggestTitle}>Here are some ideas:</Text>
          {message.suggestions.map((s, i) => (
            <View key={s.title} style={styles.suggestion}>
              <View style={styles.suggestNum}>
                <Text style={{ color: colors.green, fontWeight: '700' }}>{i + 1}.</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.suggestTitleText}>{s.title}</Text>
                <Text style={styles.suggestDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  online: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green },
  onlineText: { color: colors.textMuted, fontSize: 12 },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.greenSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.green + '60',
  },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  subtitle: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  bubble: {
    padding: 12,
    borderRadius: 14,
    maxWidth: '85%',
  },
  aiBubble: { backgroundColor: colors.card, alignSelf: 'flex-start', borderTopLeftRadius: 4, borderWidth: 1, borderColor: colors.borderSubtle },
  userBubble: { backgroundColor: colors.green, alignSelf: 'flex-end', borderTopRightRadius: 4 },
  bubbleText: { color: colors.text, fontSize: 14, lineHeight: 20 },
  startersWrap: { marginTop: 12, gap: 8 },
  startersTitle: { color: colors.textMuted, fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase' },
  starter: {
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  starterText: { color: colors.text, fontSize: 13 },
  suggestionList: { marginTop: 8, gap: 8, alignSelf: 'flex-start', maxWidth: '90%' },
  suggestTitle: { color: colors.textMuted, fontSize: 12, marginBottom: 4 },
  suggestion: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  suggestNum: { width: 24, alignItems: 'center' },
  suggestTitleText: { color: colors.text, fontWeight: '600', fontSize: 14 },
  suggestDesc: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.borderSubtle,
    backgroundColor: colors.bg,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    color: colors.text,
    fontSize: 14,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
