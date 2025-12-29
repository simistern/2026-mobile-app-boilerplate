import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/hooks';
import { StepComponent } from '../types';
import { ProgressBar } from './ProgressBar';

interface Props {
  steps: StepComponent[];
  onComplete: () => void;
}

export const Wizard = ({ steps, onComplete }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { colors } = useAppTheme();

  const handleNext = () => {
    if (currentIndex === steps.length - 1) {
      onComplete();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const CurrentStep = steps[currentIndex];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ProgressBar current={currentIndex} total={steps.length} />
      <View style={styles.content}>
        <CurrentStep
          onNext={handleNext}
          onBack={handleBack}
          isFirst={currentIndex === 0}
          isLast={currentIndex === steps.length - 1}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

