import { Link } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PreplyLoc</Text>
      <Text style={styles.subtitle}>Book lessons with trusted tutors near you.</Text>
      <View style={styles.actions}>
        <Link href="/tutors" asChild>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryText}>Browse tutors</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/messaging" asChild>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>Messages</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#f8fafc' },
  title: { fontSize: 32, fontWeight: '700', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#475569', marginTop: 12 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24 },
  primaryButton: { backgroundColor: '#6C63FF', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12 },
  primaryText: { color: '#fff', fontWeight: '600' },
  secondaryButton: { borderColor: '#6C63FF', borderWidth: 2, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12 },
  secondaryText: { color: '#6C63FF', fontWeight: '600' },
});
