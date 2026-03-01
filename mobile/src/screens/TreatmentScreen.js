import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { fetchTreatments, logTreatment } from '../services/api';
import { PrimaryButton } from '../components/PrimaryButton';

export function TreatmentScreen({ session }) {
  const [form, setForm] = useState({
    name: 'Minoxidil 5%',
    dosage: '1 ml',
    frequency: 'twice_daily',
    reminderTime: '20:00'
  });
  const [items, setItems] = useState([]);

  const load = async () => {
    const data = await fetchTreatments(session.userId);
    setItems(data.treatments || []);
  };

  useEffect(() => {
    load();
  }, []);

  const onLog = async () => {
    try {
      await logTreatment({ ...form, userId: session.userId });
      await load();
      Alert.alert('Saved', 'Treatment log updated.');
    } catch (error) {
      Alert.alert('Failed', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Medication & Treatment Tracker</Text>
      {Object.keys(form).map((key) => (
        <TextInput
          key={key}
          style={styles.input}
          value={form[key]}
          onChangeText={(v) => setForm((prev) => ({ ...prev, [key]: v }))}
          placeholder={key}
        />
      ))}
      <PrimaryButton label="Log Entry" onPress={onLog} />

      <Text style={styles.listTitle}>Recent Entries</Text>
      {items.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.dosage} | {item.frequency}</Text>
          <Text>{item.loggedAt.slice(0, 10)}</Text>
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#fff'
  },
  listTitle: { marginTop: 14, fontWeight: '700' },
  card: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 10,
    marginTop: 8,
    backgroundColor: '#fff'
  },
  name: { fontWeight: '700' }
});
