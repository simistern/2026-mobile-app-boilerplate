import { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, List, Divider, Portal, Modal } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth, useAppTheme } from '@/hooks';
import { useSubscription } from '@/hooks/useSubscription';
import { signOut, supabase } from '@/services/supabase';
import { Button } from '@/components';
import { Paywall } from '@/features/subscription';

const ProfileScreen = () => {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const { isPro, isLoading: subscriptionLoading } = useSubscription();
  const [showPaywall, setShowPaywall] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSignOut = async () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(onboarding)');
        },
      },
    ]);
  };

  const handleDeleteAccount = async () => {
    Alert.alert(
      'Delete Account',
      'This action is permanent and cannot be undone. All your data will be deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeleting(true);
            try {
              const { error } = await supabase.rpc('delete_user');
              if (error) throw error;
              await signOut();
              router.replace('/(onboarding)');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete account. Please contact support.');
            } finally {
              setDeleting(false);
            }
          },
        },
      ]
    );
  };

  const subscriptionStatus = subscriptionLoading
    ? 'Loading...'
    : isPro
    ? 'Pro'
    : 'Free';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={[styles.title, { color: colors.onBackground }]}>
          Settings
        </Text>
      </View>
      <View style={styles.content}>
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <List.Item
            title="Email"
            description={user?.email ?? 'Not signed in'}
            left={(props) => <List.Icon {...props} icon="email" />}
          />
          <Divider />
          <List.Item
            title="Subscription"
            description={subscriptionStatus}
            left={(props) => <List.Icon {...props} icon="crown" />}
            right={() =>
              !isPro && (
                <Button mode="text" compact onPress={() => setShowPaywall(true)}>
                  Upgrade
                </Button>
              )
            }
          />
          <Divider />
          <List.Item
            title="App Version"
            description="1.0.0"
            left={(props) => <List.Icon {...props} icon="information" />}
          />
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, marginTop: 16 }]}>
          <List.Item
            title="Sign Out"
            titleStyle={{ color: colors.error }}
            left={(props) => <List.Icon {...props} icon="logout" color={colors.error} />}
            onPress={handleSignOut}
          />
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, marginTop: 16 }]}>
          <List.Item
            title="Delete Account"
            titleStyle={{ color: colors.error }}
            description="Permanently delete your account and data"
            descriptionStyle={{ color: colors.onSurfaceVariant }}
            left={(props) => <List.Icon {...props} icon="delete" color={colors.error} />}
            onPress={handleDeleteAccount}
            disabled={deleting}
          />
        </View>
      </View>

      <Portal>
        <Modal
          visible={showPaywall}
          onDismiss={() => setShowPaywall(false)}
          contentContainerStyle={[styles.modal, { backgroundColor: colors.background }]}
        >
          <Paywall
            onPurchaseComplete={() => setShowPaywall(false)}
            onClose={() => setShowPaywall(false)}
          />
        </Modal>
      </Portal>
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
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  modal: {
    margin: 24,
    borderRadius: 24,
    overflow: 'hidden',
    maxHeight: '80%',
  },
});

export default ProfileScreen;
