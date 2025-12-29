import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, ActivityIndicator } from 'react-native-paper';
import { PurchasesPackage } from 'react-native-purchases';
import { Button } from '@/components';
import { useAppTheme } from '@/hooks';
import { useSubscription } from '@/hooks/useSubscription';

interface Props {
  onPurchaseComplete?: () => void;
  onClose?: () => void;
}

export const Paywall = ({ onPurchaseComplete, onClose }: Props) => {
  const { colors } = useAppTheme();
  const { packages, isLoading, purchase, restore, isPro } = useSubscription();

  const handlePurchase = async (pkg: PurchasesPackage) => {
    const success = await purchase(pkg);
    if (success) {
      onPurchaseComplete?.();
    }
  };

  const handleRestore = async () => {
    const restored = await restore();
    if (restored) {
      onPurchaseComplete?.();
    }
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (isPro) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <Text variant="headlineMedium" style={{ color: colors.onBackground }}>
          You're already a Pro! 🎉
        </Text>
        {onClose && (
          <Button mode="contained" onPress={onClose} style={styles.closeButton}>
            Close
          </Button>
        )}
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Text variant="headlineLarge" style={[styles.title, { color: colors.onBackground }]}>
        Unlock Pro
      </Text>
      <Text variant="bodyLarge" style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
        Get unlimited access to all features
      </Text>

      <View style={styles.features}>
        {['Unlimited food scans', 'Detailed nutrition info', 'Export history', 'Priority support'].map(
          (feature, index) => (
            <View key={index} style={styles.featureRow}>
              <Text style={{ color: colors.primary, fontSize: 18, marginRight: 12 }}>✓</Text>
              <Text variant="bodyLarge" style={{ color: colors.onBackground }}>
                {feature}
              </Text>
            </View>
          )
        )}
      </View>

      <View style={styles.packages}>
        {packages.map((pkg) => (
          <Card
            key={pkg.identifier}
            style={[styles.packageCard, { backgroundColor: colors.surface }]}
            onPress={() => handlePurchase(pkg)}
          >
            <Card.Content style={styles.packageContent}>
              <View>
                <Text variant="titleMedium" style={{ color: colors.onSurface }}>
                  {pkg.product.title}
                </Text>
                <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant }}>
                  {pkg.product.description}
                </Text>
              </View>
              <Text variant="titleLarge" style={{ color: colors.primary, fontWeight: '700' }}>
                {pkg.product.priceString}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      {packages.length === 0 && (
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant, textAlign: 'center' }}>
          No packages available. Check back later.
        </Text>
      )}

      <Button mode="text" onPress={handleRestore} style={styles.restoreButton}>
        Restore Purchases
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    padding: 24,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
  },
  features: {
    marginBottom: 32,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  packages: {
    gap: 12,
    marginBottom: 24,
  },
  packageCard: {
    borderRadius: 16,
  },
  packageContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restoreButton: {
    marginTop: 8,
  },
  closeButton: {
    marginTop: 24,
  },
});

