import { useTheme } from '@/contexts/ThemeContext';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SAMPLE_TEXTS = [
  'The quick brown fox jumps over the lazy dog',
  'Technology is best when it brings people together',
  'Code is like humor When you have to explain it its bad',
  'First solve the problem Then write the code',
  'Make it work make it right make it fast',
];

export default function TypingGameScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [targetText, setTargetText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [, setGameStarted] = useState(false);

  useEffect(() => {
    startNewGame();
  }, []);

  useEffect(() => {
    if (userInput.length > 0 && !startTime) {
      setStartTime(Date.now());
      setGameStarted(true);
    }

    if (userInput === targetText && startTime && !endTime) {
      const end = Date.now();
      setEndTime(end);
      const timeTaken = end - startTime;
      const minutes = timeTaken / 60000;
      const words = targetText.split(' ').length;
      const wordsPerMinute = Math.round(words / minutes);
      setWpm(wordsPerMinute);
    }

    if (userInput.length > 0) {
      const correctChars = userInput.split('').filter((char, i) => char === targetText[i]).length;
      const acc = (correctChars / userInput.length) * 100;
      setAccuracy(Math.round(acc));
    }
  }, [userInput, startTime, endTime, targetText]);

  const startNewGame = () => {
    const randomText = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
    setTargetText(randomText);
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setWpm(0);
    setAccuracy(100);
    setGameStarted(false);
  };

  const renderText = () => {
    return targetText.split('').map((char, index) => {
      let color = colors.textSecondary;
      if (index < userInput.length) {
        color = userInput[index] === char ? colors.success : colors.error;
      }
      return (
        <Text key={index} style={[styles.char, { color }]}>
          {char}
        </Text>
      );
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Typing Speed',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={styles.stats}>
          <View style={[styles.statBox, { backgroundColor: colors.card }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>{wpm}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>WPM</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: colors.card }]}>
            <Text style={[styles.statValue, { color: colors.text }]}>{accuracy}%</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Accuracy</Text>
          </View>
        </View>

        <View style={[styles.textDisplay, { backgroundColor: colors.card }]}>
          <Text style={styles.textContent}>{renderText()}</Text>
        </View>

        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={userInput}
          onChangeText={setUserInput}
          placeholder="Start typing..."
          placeholderTextColor={colors.textSecondary}
          multiline
          editable={!endTime}
          autoFocus
        />

        {endTime && (
          <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.resultTitle, { color: colors.text }]}>
              Great Job! 🎉
            </Text>
            <Text style={[styles.resultText, { color: colors.textSecondary }]}>
              You typed {targetText.split(' ').length} words with {accuracy}% accuracy
            </Text>
          </View>
        )}

        <Pressable
          style={[styles.resetButton, { backgroundColor: colors.primary }]}
          onPress={startNewGame}
        >
          <Text style={styles.resetButtonText}>New Text</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  stats: {
    flexDirection: 'row' as const,
    gap: 12,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center' as const,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  textDisplay: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    minHeight: 100,
  },
  textContent: {
    fontSize: 20,
    lineHeight: 32,
    flexWrap: 'wrap' as const,
  },
  char: {
    fontSize: 20,
  },
  input: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 18,
    minHeight: 100,
    textAlignVertical: 'top' as const,
    marginBottom: 20,
  },
  resultCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  resultText: {
    fontSize: 16,
    lineHeight: 24,
  },
  resetButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center' as const,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
});
