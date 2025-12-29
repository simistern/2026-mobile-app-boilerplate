import { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Text } from 'react-native-paper';
import * as Notifications from 'expo-notifications';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components';
import { useAppTheme } from '@/hooks';
import { StepProps } from '../types';

export const NotificationPermissionStep = ({ onNext, onBack, isFirst }: StepProps) => {
  const { colors } = useAppTheme();
  const [requesting, setRequesting] = useState(false);

  const requestPermission = async () => {
    setRequesting(true);

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
      });
    }

    await Notifications.requestPermissionsAsync();
    setRequesting(false);
    onNext();
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: colors.secondaryContainer }]}>
          <Ionicons name="notifications" size={48} color={colors.secondary} />
        </View>
        <Text variant="headlineMedium" style={[styles.title, { color: colors.onBackground }]}>
          Stay on Track
        </Text>
        <Text variant="bodyLarge" style={[styles.subtitle, { color: colors.onSurfaceVariant }]}>
          Get reminders to log your meals and track your progress throughout the day.
        </Text>
      </View>
      <View style={styles.footer}>
        {!isFirst && (
          <Button mode="outlined" onPress={onBack} style={styles.backButton}>
            Back
          </Button>
        )}
        <Button
          mode="contained"
          onPress={requestPermission}
          loading={requesting}
          style={styles.nextButton}
        >
          Enable Notifications
        </Button>
      </View>
      <Button
        mode="text"
        onPress={onNext}
        style={styles.skipButton}
      >
        Skip for now
      </Button>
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
    width: 100,
    height: 100,
    borderRadius: 50,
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
    flexDirection: 'row',
    padding: 24,
    paddingBottom: 8,
    gap: 12,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
  skipButton: {
    marginHorizontal: 24,
    marginBottom: 16,
  },
});

