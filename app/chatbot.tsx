import { useTheme } from '@/contexts/ThemeContext';
import { useRorkAgent, createRorkTool } from '@rork/toolkit-sdk';
import { Stack } from 'expo-router';
import { Bot, Send } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { z } from 'zod';

export default function ChatBotScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const { messages, sendMessage } = useRorkAgent({
    tools: {
      getCourseInfo: createRorkTool({
        description: 'Get information about available courses',
        zodSchema: z.object({
          courseName: z.string().describe('Name of the course to get information about'),
        }),
        execute(input) {
          return `Information about ${input.courseName}: This is a comprehensive course covering industry-standard technologies and practices.`;
        },
      }),
    },
  });

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(input.trim());
      setInput('');
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Chat Buddy',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
        }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[styles.container, { backgroundColor: colors.background }]}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          ref={scrollRef}
          style={styles.messagesContainer}
          contentContainerStyle={[styles.messagesContent, { paddingBottom: insets.bottom + 20 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.welcomeMessage}>
            <View style={[styles.botIcon, { backgroundColor: colors.primary + '20' }]}>
              <Bot color={colors.primary} size={32} />
            </View>
            <Text style={[styles.welcomeText, { color: colors.text }]}>
              Hi! I&apos;m Chat Buddy, your TechWing AI assistant. Ask me anything about our courses!
            </Text>
          </View>

          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageBubble,
                {
                  backgroundColor:
                    message.role === 'user' ? colors.primary : colors.card,
                  alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              {message.parts.map((part, index) => {
                if (part.type === 'text') {
                  return (
                    <Text
                      key={index}
                      style={[
                        styles.messageText,
                        {
                          color: message.role === 'user' ? '#FFFFFF' : colors.text,
                        },
                      ]}
                    >
                      {part.text}
                    </Text>
                  );
                }
                if (part.type === 'tool') {
                  if (part.state === 'input-streaming' || part.state === 'input-available') {
                    return (
                      <Text
                        key={index}
                        style={[styles.messageText, { color: colors.textSecondary }]}
                      >
                        Looking up course information...
                      </Text>
                    );
                  }
                  if (part.state === 'output-available') {
                    return (
                      <Text
                        key={index}
                        style={[styles.messageText, { color: colors.text }]}
                      >
                        {JSON.stringify(part.output)}
                      </Text>
                    );
                  }
                }
                return null;
              })}
            </View>
          ))}
        </ScrollView>

        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Ask about courses, certifications..."
            placeholderTextColor={colors.textSecondary}
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
          />
          <Pressable
            style={[styles.sendButton, { backgroundColor: colors.primary }]}
            onPress={handleSend}
          >
            <Send color="#FFFFFF" size={20} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
  },
  welcomeMessage: {
    alignItems: 'center' as const,
    marginBottom: 24,
  },
  botIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 16,
  },
  welcomeText: {
    fontSize: 16,
    textAlign: 'center' as const,
    lineHeight: 24,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  inputContainer: {
    flexDirection: 'row' as const,
    alignItems: 'flex-end' as const,
    padding: 12,
    gap: 12,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
});
