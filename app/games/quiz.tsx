import { useTheme } from '@/contexts/ThemeContext';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

const QUESTIONS: Question[] = [
  {
    question: 'What does AWS stand for?',
    options: ['Amazon Web Services', 'Advanced Web System', 'Amazon Website Server', 'Automated Web Services'],
    correctAnswer: 0,
  },
  {
    question: 'Which programming language is known as the "language of the web"?',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
    correctAnswer: 2,
  },
  {
    question: 'What does HTML stand for?',
    options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'],
    correctAnswer: 0,
  },
  {
    question: 'Which company developed React Native?',
    options: ['Google', 'Apple', 'Facebook/Meta', 'Microsoft'],
    correctAnswer: 2,
  },
  {
    question: 'What is the purpose of Docker?',
    options: ['Database management', 'Containerization', 'Version control', 'Testing'],
    correctAnswer: 1,
  },
];

export default function QuizGameScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    if (answerIndex === QUESTIONS[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    setShowResult(true);

    setTimeout(() => {
      if (currentQuestion < QUESTIONS.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameFinished(true);
      }
    }, 1500);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameFinished(false);
  };

  if (gameFinished) {
    const percentage = (score / QUESTIONS.length) * 100;
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Tech Quiz',
            headerStyle: { backgroundColor: colors.card },
            headerTintColor: colors.text,
          }}
        />
        <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
          <View style={[styles.resultCard, { backgroundColor: colors.card }]}>
            <Text style={styles.resultEmoji}>
              {percentage >= 80 ? '🏆' : percentage >= 60 ? '🎉' : '📚'}
            </Text>
            <Text style={[styles.resultTitle, { color: colors.text }]}>
              Quiz Complete!
            </Text>
            <Text style={[styles.resultScore, { color: colors.primary }]}>
              {score} / {QUESTIONS.length}
            </Text>
            <Text style={[styles.resultPercentage, { color: colors.textSecondary }]}>
              {percentage.toFixed(0)}% Correct
            </Text>
            <Pressable
              style={[styles.playAgainButton, { backgroundColor: colors.primary }]}
              onPress={resetGame}
            >
              <Text style={styles.playAgainButtonText}>Play Again</Text>
            </Pressable>
          </View>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Tech Quiz',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={styles.header}>
          <Text style={[styles.questionNumber, { color: colors.textSecondary }]}>
            Question {currentQuestion + 1} of {QUESTIONS.length}
          </Text>
          <View style={[styles.scoreBox, { backgroundColor: colors.card }]}>
            <Text style={[styles.scoreText, { color: colors.text }]}>Score: {score}</Text>
          </View>
        </View>

        <View style={[styles.questionCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.questionText, { color: colors.text }]}>
            {QUESTIONS[currentQuestion].question}
          </Text>
        </View>

        <View style={styles.options}>
          {QUESTIONS[currentQuestion].options.map((option, index) => {
            let backgroundColor = colors.card;
            if (showResult && index === QUESTIONS[currentQuestion].correctAnswer) {
              backgroundColor = colors.success + '30';
            } else if (showResult && index === selectedAnswer && index !== QUESTIONS[currentQuestion].correctAnswer) {
              backgroundColor = colors.error + '30';
            }

            return (
              <Pressable
                key={index}
                style={[styles.optionButton, { backgroundColor }]}
                onPress={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
              >
                <Text style={[styles.optionText, { color: colors.text }]}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    marginBottom: 24,
  },
  questionNumber: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  scoreBox: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  questionCard: {
    padding: 24,
    borderRadius: 16,
    marginBottom: 24,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  options: {
    gap: 12,
  },
  optionButton: {
    padding: 20,
    borderRadius: 12,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500' as const,
  },
  resultCard: {
    flex: 1,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    padding: 32,
    borderRadius: 24,
    margin: 20,
  },
  resultEmoji: {
    fontSize: 80,
    marginBottom: 24,
  },
  resultTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    marginBottom: 16,
  },
  resultScore: {
    fontSize: 48,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  resultPercentage: {
    fontSize: 20,
    marginBottom: 32,
  },
  playAgainButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  playAgainButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600' as const,
  },
});
