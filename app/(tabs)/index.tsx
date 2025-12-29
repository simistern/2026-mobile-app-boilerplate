import { View, StyleSheet, FlatList, Image } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/hooks';
import { useFoodLogs, useTodayCalories } from '@/features/calorie-cam';

const HomeScreen = () => {
  const { colors } = useAppTheme();
  const { data: logs = [] } = useFoodLogs();
  const { data: todayCalories = 0 } = useTodayCalories();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={[styles.title, { color: colors.onBackground }]}>
          Today
        </Text>
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
          Track your meals
        </Text>
      </View>
      <View style={styles.content}>
        <Card style={[styles.summaryCard, { backgroundColor: colors.primaryContainer }]}>
          <Card.Content>
            <Text variant="labelMedium" style={{ color: colors.onPrimaryContainer }}>
              Calories Today
            </Text>
            <Text variant="displaySmall" style={{ color: colors.onPrimaryContainer, fontWeight: '700' }}>
              {Math.round(todayCalories)}
            </Text>
          </Card.Content>
        </Card>

        <Text variant="titleMedium" style={[styles.sectionTitle, { color: colors.onBackground }]}>
          Recent Logs
        </Text>

        {logs.length === 0 ? (
          <View style={[styles.emptyState, { backgroundColor: colors.surfaceVariant }]}>
            <Text variant="bodyLarge" style={{ color: colors.onSurfaceVariant }}>
              No food logged yet
            </Text>
            <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>
              Use the camera to scan your first meal
            </Text>
          </View>
        ) : (
          <FlatList
            data={logs}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <Card style={[styles.logCard, { backgroundColor: colors.surface }]}>
                <View style={styles.logCardContent}>
                  {item.imageUri && (
                    <Image source={{ uri: item.imageUri }} style={styles.logImage} />
                  )}
                  <View style={styles.logInfo}>
                    <Text variant="titleMedium" style={{ color: colors.onSurface }}>
                      {item.name}
                    </Text>
                    <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                      {new Date(item.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Text>
                  </View>
                  <Text variant="titleMedium" style={{ color: colors.primary, fontWeight: '600' }}>
                    {item.calories} kcal
                  </Text>
                </View>
              </Card>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  summaryCard: {
    marginBottom: 24,
    borderRadius: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  emptyState: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 120,
  },
  logCard: {
    marginBottom: 12,
    borderRadius: 16,
  },
  logCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  logImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 12,
  },
  logInfo: {
    flex: 1,
  },
});

export default HomeScreen;
