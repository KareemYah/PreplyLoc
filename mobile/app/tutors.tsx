import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

const tutors = [
  { id: '1', name: 'Yael Cohen', languages: ['Hebrew', 'English'], rate: 35 },
  { id: '2', name: 'Carlos Ruiz', languages: ['Spanish'], rate: 28 },
];

export default function TutorsScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={tutors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{item.languages.join(', ')}</Text>
            <Text style={styles.meta}>${item.rate}/hr</Text>
            <Link href={{ pathname: '/booking', params: { tutorId: item.id } }} asChild>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Book</Text>
              </TouchableOpacity>
            </Link>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f8fafc' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  name: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
  meta: { fontSize: 14, color: '#475569', marginTop: 4 },
  button: {
    marginTop: 12,
    backgroundColor: '#6C63FF',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
});
