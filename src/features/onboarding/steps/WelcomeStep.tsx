import { View, StyleSheet, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { Button } from '@/components';
import { useAppTheme } from '@/hooks';
import { StepProps } from '../types';

export const WelcomeStep = ({ onNext }: StepProps) => {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: colors.primaryContainer }]}>
          <Text style={{ fontSize: 64 }}>🍎</Text>
        </View>
        <Text variant="headlineLarge" style={[styles.title, { color: colors.onBackground }]}>
          Track Your Nutrition
        </Text>
        <Text variant="bodyLarge" style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
          Snap a photo of your food and instantly get calorie information powered by AI.
        </Text>
      </View>
      <View style={styles.footer}>
        <Button mode="contained" fullWidth onPress={onNext}>
          Get Started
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    padding: 24,
    paddingBottom: 16,
  },
});

