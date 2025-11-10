import { useTheme } from '@/contexts/ThemeContext';
import { Stack, router } from 'expo-router';
import { Brain, Gamepad2, Zap } from 'lucide-react-native';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const GAMES = [
  {
    id: 'memory',
    name: 'Memory Match',
    description: 'Test your memory with tech symbols',
    icon: Brain,
    color: '#FF6B35',
    route: '/games/memory',
  },
  {
    id: 'quiz',
    name: 'Tech Quiz',
    description: 'Answer questions about technology',
    icon: Zap,
    color: '#FFB800',
    route: '/games/quiz',
  },
  {
    id: 'typing',
    name: 'Typing Speed',
    description: 'Improve your typing skills',
    icon: Gamepad2,
    color: '#8B5CF6',
    route: '/games/typing',
  },
];

export default function GamesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Games',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
        }}
      />
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={[styles.content, { paddingTop: insets.top, paddingBottom: insets.bottom + 20 }]}
      >
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Fun Learning Games
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            Sharpen your tech skills while having fun
          </Text>
        </View>

        {GAMES.map((game) => {
          const Icon = game.icon;
          return (
            <Pressable
              key={game.id}
              style={[styles.gameCard, { backgroundColor: colors.card }]}
              onPress={() => router.push(game.route as any)}
            >
              <View style={[styles.gameIcon, { backgroundColor: game.color + '20' }]}>
                <Icon color={game.color} size={32} />
              </View>
              <View style={styles.gameInfo}>
                <Text style={[styles.gameName, { color: colors.text }]}>
                  {game.name}
                </Text>
                <Text style={[styles.gameDescription, { color: colors.textSecondary }]}>
                  {game.description}
                </Text>
              </View>
              <View style={[styles.playButton, { backgroundColor: game.color }]}>
                <Text style={styles.playButtonText}>Play</Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
  },
  gameCard: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  gameIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginRight: 16,
  },
  gameInfo: {
    flex: 1,
  },
  gameName: {
    fontSize: 20,
    fontWeight: '700' as const,
    marginBottom: 4,
  },
  gameDescription: {
    fontSize: 14,
  },
  playButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600' as const,
  },
});
