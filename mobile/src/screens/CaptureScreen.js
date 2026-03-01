import React, { useState } from 'react';
import { Alert, Image, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { uploadPhoto } from '../services/api';
import { PrimaryButton } from '../components/PrimaryButton';
import { captureInstructions } from '../utils/scalpGuide';

export function CaptureScreen({ session }) {
  const [image, setImage] = useState(null);
  const [scalpLocation, setScalpLocation] = useState('frontal');
  const [postTxDays, setPostTxDays] = useState('0');
  const [result, setResult] = useState(null);

  const pickImage = async (fromCamera) => {
    const permissionResult = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.status !== 'granted') {
      Alert.alert('Permission denied', 'Camera/gallery permission is required.');
      return;
    }

    const selected = fromCamera
      ? await ImagePicker.launchCameraAsync({ quality: 0.7 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });

    if (!selected.canceled) {
      setImage(selected.assets[0]);
      setResult(null);
    }
  };

  const submit = async () => {
    if (!image) {
      Alert.alert('No image selected', 'Capture or choose a photo first.');
      return;
    }

    try {
      const payload = await uploadPhoto({
        userId: session.userId,
        imageUri: image.uri,
        fileName: image.fileName || 'capture.jpg',
        scalpLocation,
        timeSinceTransplantDays: Number(postTxDays)
      });
      setResult(payload);
    } catch (error) {
      Alert.alert('Upload failed', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Capture Guidance</Text>
      {captureInstructions.map((entry) => (
        <Text style={styles.guide} key={entry}>- {entry}</Text>
      ))}

      <View style={styles.row}>
        <PrimaryButton label="Use Camera" onPress={() => pickImage(true)} />
        <PrimaryButton label="From Gallery" onPress={() => pickImage(false)} />
      </View>

      {image ? <Image source={{ uri: image.uri }} style={styles.preview} /> : null}

      <TextInput style={styles.input} value={scalpLocation} onChangeText={setScalpLocation} placeholder="scalp location" />
      <TextInput
        style={styles.input}
        value={postTxDays}
        onChangeText={setPostTxDays}
        keyboardType="numeric"
        placeholder="days since transplant (0 if none)"
      />

      <PrimaryButton label="Upload & Analyze" onPress={submit} />

      {result ? (
        <View style={styles.analysisCard}>
          <Text style={styles.analysisTitle}>Mock Analysis</Text>
          <Text>Density score: {result.photo.analysis.densityScore}</Text>
          <Text>Pattern: {result.photo.analysis.thinningPattern}</Text>
          <Text>Risk: {result.photo.analysis.riskLevel}</Text>
          <Text>Trend: {result.densityDeltaPercent}%</Text>
          <Text>Advice: {result.feedback.advice}</Text>
          <Text style={styles.disclaimer}>Not a diagnosis. Consult a dermatologist for medical decisions.</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontWeight: '700', fontSize: 20, marginBottom: 10 },
  guide: { color: '#334155', marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginVertical: 10 },
  preview: { width: '100%', height: 210, borderRadius: 10, marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#fff'
  },
  analysisCard: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#ecfccb',
    borderWidth: 1,
    borderColor: '#d9f99d'
  },
  analysisTitle: { fontWeight: '700', marginBottom: 6 },
  disclaimer: { marginTop: 8, color: '#7f1d1d' }
});
