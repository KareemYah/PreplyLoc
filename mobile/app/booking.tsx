import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function BookingScreen() {
  const { tutorId } = useLocalSearchParams();
  const router = useRouter();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book lesson</Text>
      <Text style={styles.subtitle}>Tutor: {tutorId}</Text>
      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={setDate}
      />
      <TextInput style={styles.input} placeholder="Time (HH:MM)" value={time} onChangeText={setTime} />
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push({ pathname: '/messaging', params: { tutorId } })}
      >
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f8fafc' },
  title: { fontSize: 24, fontWeight: '700', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#475569', marginTop: 8 },
  input: {
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5f5',
    backgroundColor: '#fff',
  },
  button: {
    marginTop: 24,
    backgroundColor: '#6C63FF',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
});
