import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { getApiBaseUrl, registerUser, upsertProfile } from '../services/api';
import { PrimaryButton } from '../components/PrimaryButton';

const fields = [
  {
    key: 'name',
    label: 'Full Name',
    placeholder: 'e.g. Alex Johnson',
    helper: 'Used to personalize your profile.'
  },
  {
    key: 'email',
    label: 'Email',
    placeholder: 'e.g. alex@email.com',
    helper: 'Used as your account identifier.',
    keyboardType: 'email-address'
  },
  {
    key: 'age',
    label: 'Age',
    placeholder: 'e.g. 33',
    helper: 'Helps contextualize pattern changes.',
    keyboardType: 'numeric'
  },
  {
    key: 'gender',
    label: 'Gender',
    placeholder: 'e.g. male, female, non-binary',
    helper: 'Optional context for analysis grouping.'
  },
  {
    key: 'hairType',
    label: 'Hair Type',
    placeholder: 'e.g. straight, wavy, curly, coily',
    helper: 'Used to guide capture consistency.'
  },
  {
    key: 'treatmentHistory',
    label: 'Treatment History',
    placeholder: 'e.g. none, minoxidil since Jan 2026',
    helper: 'Tracks regimen against progress over time.'
  }
];

export function ProfileScreen({ setSession }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    hairType: '',
    treatmentHistory: ''
  });
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const apiBaseUrl = getApiBaseUrl();
  const requiredMissing = !form.name.trim() || !form.email.trim() || !form.age.trim() || !form.gender.trim() || !form.hairType.trim();
  const invalidAge = Number.isNaN(Number(form.age)) || Number(form.age) <= 0;
  const canSubmit = !requiredMissing && !invalidAge && !loading;

  const onSubmit = async () => {
    if (!canSubmit) {
      Alert.alert('Incomplete profile', 'Please complete required fields with valid values.');
      return;
    }

    try {
      setLoading(true);
      setStatusText('Creating account...');
      const auth = await registerUser(form.email);

      setStatusText('Saving profile...');
      await upsertProfile({
        userId: auth.userId,
        name: form.name,
        age: Number(form.age),
        gender: form.gender,
        hairType: form.hairType,
        treatmentHistory: form.treatmentHistory || 'none',
        consentAccepted: true
      });

      setStatusText('Done. Opening dashboard...');
      setSession({ userId: auth.userId, consentAccepted: true });
    } catch (error) {
      setStatusText('');
      Alert.alert('Unable to save profile', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Create Your Profile</Text>
          <Text style={styles.subtitle}>
            This information is saved to your account to track progress over time. It is for wellness tracking, not diagnosis.
          </Text>

          {fields.map((field) => (
            <View key={field.key} style={styles.fieldGroup}>
              <Text style={styles.label}>
                {field.label}
                {field.key !== 'treatmentHistory' ? ' *' : ''}
              </Text>
              <TextInput
                placeholder={field.placeholder}
                style={styles.input}
                autoCapitalize="none"
                keyboardType={field.keyboardType || 'default'}
                value={form[field.key]}
                onChangeText={(value) => update(field.key, value)}
              />
              <Text style={styles.helper}>{field.helper}</Text>
            </View>
          ))}

          <PrimaryButton label={loading ? 'Saving...' : 'Save Profile'} onPress={onSubmit} disabled={!canSubmit} />
          {statusText ? <Text style={styles.status}>{statusText}</Text> : null}
          <Text style={styles.small}>API endpoint: {apiBaseUrl}</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: '#f8fafc' },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8, color: '#0f172a' },
  subtitle: { fontSize: 14, lineHeight: 20, color: '#334155', marginBottom: 16 },
  fieldGroup: { marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#0f172a' },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#fff'
  },
  helper: { marginTop: 4, color: '#64748b', fontSize: 12 },
  status: { marginTop: 8, color: '#0369a1', fontSize: 13, fontWeight: '600' },
  small: { marginTop: 10, fontSize: 12, color: '#64748b' }
});
