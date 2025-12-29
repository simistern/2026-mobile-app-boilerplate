import { useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { CameraView as ExpoCameraView, useCameraPermissions } from 'expo-camera';
import * as ImageManipulator from 'expo-image-manipulator';
import { Text, IconButton, ActivityIndicator } from 'react-native-paper';
import { Button } from '@/components';
import { useAppTheme } from '@/hooks';
import { useFoodAnalysis } from '../hooks/useFoodAnalysis';
import { AnalysisResult } from './AnalysisResult';

export const CameraView = () => {
  const { colors } = useAppTheme();
  const cameraRef = useRef<ExpoCameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [lastResult, setLastResult] = useState<{
    food: string;
    calories: number;
    imageUri: string;
  } | null>(null);

  const { mutate: analyze, isPending } = useFoodAnalysis();

  const takePicture = async () => {
    if (!cameraRef.current) return;

    const photo = await cameraRef.current.takePictureAsync({
      quality: 0.7,
      base64: false,
    });

    if (!photo) return;

    const manipulated = await ImageManipulator.manipulateAsync(
      photo.uri,
      [{ resize: { width: 512 } }],
      { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG, base64: true }
    );

    analyze(
      { base64: manipulated.base64!, imageUri: photo.uri },
      {
        onSuccess: (result) => {
          setLastResult({
            food: result.food,
            calories: result.calories,
            imageUri: result.imageUri,
          });
        },
      }
    );
  };

  if (!permission) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <Text variant="bodyLarge" style={{ color: colors.onBackground, marginBottom: 16 }}>
          Camera access is required
        </Text>
        <Button mode="contained" onPress={requestPermission}>
          Grant Permission
        </Button>
      </View>
    );
  }

  if (lastResult) {
    return (
      <AnalysisResult
        food={lastResult.food}
        calories={lastResult.calories}
        imageUri={lastResult.imageUri}
        onDismiss={() => setLastResult(null)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ExpoCameraView
        ref={cameraRef}
        style={styles.camera}
        facing="back"
      >
        {isPending && (
          <View style={styles.overlay}>
            <ActivityIndicator size="large" color="#fff" />
            <Text variant="bodyLarge" style={styles.overlayText}>
              Analyzing...
            </Text>
          </View>
        )}
        <View style={styles.controls}>
          <IconButton
            icon="camera"
            mode="contained"
            size={36}
            iconColor="#fff"
            containerColor={colors.primary}
            onPress={takePicture}
            disabled={isPending}
          />
        </View>
      </ExpoCameraView>
    </View>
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
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayText: {
    color: '#fff',
    marginTop: 16,
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});

