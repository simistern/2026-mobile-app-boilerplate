import { View, StyleSheet, Image } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { Button } from '@/components';
import { useAppTheme } from '@/hooks';

interface Props {
  food: string;
  calories: number;
  imageUri: string;
  onDismiss: () => void;
}

export const AnalysisResult = ({ food, calories, imageUri, onDismiss }: Props) => {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <Card style={[styles.resultCard, { backgroundColor: colors.surface }]}>
        <Card.Content>
          <Text variant="labelMedium" style={{ color: colors.onSurfaceVariant }}>
            Detected Food
          </Text>
          <Text variant="headlineMedium" style={[styles.foodName, { color: colors.onSurface }]}>
            {food}
          </Text>
          <View style={styles.calorieRow}>
            <Text variant="displaySmall" style={{ color: colors.primary, fontWeight: '700' }}>
              {calories}
            </Text>
            <Text variant="titleMedium" style={{ color: colors.onSurfaceVariant, marginLeft: 4 }}>
              kcal
            </Text>
          </View>
        </Card.Content>
      </Card>
      <View style={styles.actions}>
        <Button mode="contained" fullWidth onPress={onDismiss}>
          Scan Another
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  resultCard: {
    margin: 24,
    marginTop: -40,
    borderRadius: 24,
    elevation: 4,
  },
  foodName: {
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 16,
  },
  calorieRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  actions: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
    paddingBottom: 120,
  },
});

