import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

const conversations = [
  { id: '1', name: 'Yael Cohen', lastMessage: 'See you tomorrow!' },
  { id: '2', name: 'Carlos Ruiz', lastMessage: 'Gracias!' }
];

export default function MessagingScreen() {
  const [message, setMessage] = useState('');

  return (
    <View style={styles.container}>
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{item.lastMessage}</Text>
          </View>
        )}
      />
      <View style={styles.composer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Write a message"
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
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
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  name: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  meta: { fontSize: 14, color: '#475569', marginTop: 4 },
  composer: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#cbd5f5',
  },
  sendButton: { backgroundColor: '#6C63FF', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
