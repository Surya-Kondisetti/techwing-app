import { useTheme } from '@/contexts/ThemeContext';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SYMBOLS = ['☁️', '🐧', '☕', '⚙️', '🌐', '🤖', '📱', '🎨'];
const GRID_SIZE = 4;

interface Card {
  id: number;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryGameScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const selectedSymbols = SYMBOLS.slice(0, (GRID_SIZE * GRID_SIZE) / 2);
    const gameSymbols = [...selectedSymbols, ...selectedSymbols];
    const shuffled = gameSymbols.sort(() => Math.random() - 0.5);
    
    const newCards: Card[] = shuffled.map((symbol, index) => ({
      id: index,
      symbol,
      isFlipped: false,
      isMatched: false,
    }));
    
    setCards(newCards);
    setFlippedCards([]);
    setMoves(0);
  };

  const handleCardPress = (id: number) => {
    if (isChecking || flippedCards.length >= 2) return;
    
    const card = cards.find(c => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves(moves + 1);
      
      const [first, second] = newFlipped;
      if (cards[first].symbol === cards[second].symbol) {
        setTimeout(() => {
          const matched = [...cards];
          matched[first].isMatched = true;
          matched[second].isMatched = true;
          setCards(matched);
          setFlippedCards([]);
          setIsChecking(false);
        }, 500);
      } else {
        setTimeout(() => {
          const unflipped = [...cards];
          unflipped[first].isFlipped = false;
          unflipped[second].isFlipped = false;
          setCards(unflipped);
          setFlippedCards([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  };

  const isGameWon = cards.length > 0 && cards.every(card => card.isMatched);

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Memory Match',
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={styles.header}>
          <View style={[styles.statBox, { backgroundColor: colors.card }]}>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Moves</Text>
            <Text style={[styles.statValue, { color: colors.text }]}>{moves}</Text>
          </View>
        </View>

        <View style={styles.grid}>
          {cards.map((card) => (
            <Pressable
              key={card.id}
              style={[
                styles.card,
                {
                  backgroundColor: card.isFlipped || card.isMatched ? colors.primary : colors.card,
                },
              ]}
              onPress={() => handleCardPress(card.id)}
            >
              <Text style={styles.cardSymbol}>
                {card.isFlipped || card.isMatched ? card.symbol : '?'}
              </Text>
            </Pressable>
          ))}
        </View>

        {isGameWon && (
          <View style={[styles.winMessage, { backgroundColor: colors.card }]}>
            <Text style={[styles.winText, { color: colors.text }]}>
              🎉 You Won! 🎉
            </Text>
            <Text style={[styles.winSubtext, { color: colors.textSecondary }]}>
              Completed in {moves} moves
            </Text>
            <Pressable
              style={[styles.resetButton, { backgroundColor: colors.primary }]}
              onPress={initializeGame}
            >
              <Text style={styles.resetButtonText}>Play Again</Text>
            </Pressable>
          </View>
        )}

        <Pressable
          style={[styles.resetButton, { backgroundColor: colors.primary, marginTop: 20 }]}
          onPress={initializeGame}
        >
          <Text style={styles.resetButtonText}>Reset Game</Text>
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
  header: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    marginBottom: 20,
  },
  statBox: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center' as const,
    minWidth: 100,
  },
  statLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700' as const,
  },
  grid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: 12,
    justifyContent: 'center' as const,
  },
  card: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  cardSymbol: {
    fontSize: 32,
  },
  winMessage: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center' as const,
    marginTop: 20,
  },
  winText: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  winSubtext: {
    fontSize: 16,
    marginBottom: 16,
  },
  resetButton: {
    paddingHorizontal: 32,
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
