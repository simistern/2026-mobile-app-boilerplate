import { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components';
import { useAppTheme } from '@/hooks';
import { StepProps } from '../types';

const goals = [
  { id: 'lose', label: 'Lose Weight', icon: 'trending-down' },
  { id: 'maintain', label: 'Maintain Weight', icon: 'remove' },
  { id: 'gain', label: 'Gain Weight', icon: 'trending-up' },
] as const;

export const GoalStep = ({ onNext, onBack, isFirst }: StepProps) => {
  const { colors } = useAppTheme();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={[styles.title, { color: colors.onBackground }]}>
          What's your goal?
        </Text>
        <Text variant="bodyLarge" style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
          We'll personalize your experience
        </Text>
        <View style={styles.options}>
          {goals.map((goal) => (
            <Pressable
              key={goal.id}
              onPress={() => setSelected(goal.id)}
              style={[
                styles.option,
                {
                  backgroundColor: selected === goal.id ? colors.primaryContainer : colors.surface,
                  borderColor: selected === goal.id ? colors.primary : colors.outline,
                },
              ]}
            >
              <Ionicons
                name={goal.icon as any}
                size={24}
                color={selected === goal.id ? colors.primary : colors.onSurfaceVariant}
              />
              <Text
                variant="titleMedium"
                style={{
                  color: selected === goal.id ? colors.onPrimaryContainer : colors.onSurface,
                  marginLeft: 12,
                }}
              >
                {goal.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        {!isFirst && (
          <Button mode="outlined" onPress={onBack} style={styles.backButton}>
            Back
          </Button>
        )}
        <Button
          mode="contained"
          onPress={onNext}
          disabled={!selected}
          style={styles.nextButton}
        >
          Continue
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 32,
  },
  options: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    borderWidth: 2,
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    paddingBottom: 16,
    gap: 12,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
});

