import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

export function PrimaryButton({ label, onPress, disabled }) {
  return (
    <Pressable style={[styles.button, disabled && styles.disabled]} onPress={onPress} disabled={disabled}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0f766e',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 6
  },
  disabled: {
    opacity: 0.4
  },
  text: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center'
  }
});
