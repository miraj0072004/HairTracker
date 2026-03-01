import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

export function ConsentScreen({ setSession }) {
  const [accepted, setAccepted] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Before You Start</Text>
      <Text style={styles.copy}>
        HairTracker provides wellness tracking only and is not a medical diagnostic tool.
      </Text>
      <Text style={styles.copy}>
        Your photos may include sensitive health-related data. Continue only if you consent to secure storage and processing.
      </Text>

      <View style={styles.actions}>
        <PrimaryButton
          label={accepted ? 'Consent Accepted' : 'Accept Consent'}
          onPress={() => setAccepted(true)}
        />
        <PrimaryButton
          label="Continue"
          disabled={!accepted}
          onPress={() => setSession((prev) => ({ ...prev, consentAccepted: true }))}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0fdfa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 14, color: '#134e4a' },
  copy: { fontSize: 16, marginBottom: 12, lineHeight: 22, color: '#1f2937' },
  actions: { marginTop: 20 }
});
