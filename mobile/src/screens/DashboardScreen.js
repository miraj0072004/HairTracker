import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';
import { fetchEducation } from '../services/api';
import { requestNotificationPermission, scheduleReminder } from '../services/notifications';

export function DashboardScreen({ navigation, session }) {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    fetchEducation(session.userId)
      .then((res) => setTips(res.tips || []))
      .catch(() => setTips([]));
  }, [session.userId]);

  const enableDailyReminder = async () => {
    const granted = await requestNotificationPermission();
    if (!granted) {
      Alert.alert('Permission required', 'Enable notifications to receive reminders.');
      return;
    }
    await scheduleReminder('HairTracker', 'Take your weekly progress photo and update treatments.', 20, 0);
    Alert.alert('Scheduled', 'Daily reminder is active.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Consistency matters more than frequency.</Text>

      <PrimaryButton label="Capture New Photo" onPress={() => navigation.navigate('Capture')} />
      <PrimaryButton label="View Timeline" onPress={() => navigation.navigate('Timeline')} />
      <PrimaryButton label="Log Treatment" onPress={() => navigation.navigate('Treatment')} />
      <PrimaryButton label="Enable Reminders" onPress={enableDailyReminder} />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Education Tips</Text>
        {tips.map((tip) => (
          <Text key={tip} style={styles.tip}>
            - {tip}
          </Text>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#ecfeff' },
  title: { fontSize: 24, fontWeight: '700', color: '#164e63' },
  subtitle: { marginBottom: 16, color: '#0f172a' },
  card: {
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderColor: '#bae6fd',
    borderWidth: 1
  },
  cardTitle: { fontWeight: '700', marginBottom: 8 },
  tip: { marginBottom: 4, color: '#1f2937' }
});
