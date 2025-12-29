import { useRouter } from 'expo-router';
import {
  Wizard,
  WelcomeStep,
  GoalStep,
  NotificationPermissionStep,
} from '@/features/onboarding';

const STEPS = [WelcomeStep, GoalStep, NotificationPermissionStep];

const OnboardingScreen = () => {
  const router = useRouter();

  const handleComplete = () => {
    router.replace('/(auth)/login');
  };

  return <Wizard steps={STEPS} onComplete={handleComplete} />;
};

export default OnboardingScreen;
