import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const CURSOS = [
  { id: '1', nome: 'Desenvolvimento Web' },
  { id: '2', nome: 'Inteligência Artificial' },
  { id: '3', nome: 'Design UX/UI' },
  { id: '4', nome: 'Cibersegurança' },
];

export default function Cursos() {
  return (
    <LinearGradient colors={['#bae6fd', '#f0f9ff']} style={styles.container}>
      <Text style={styles.title}>📘 Cursos Disponíveis</Text>
      <FlatList
        data={CURSOS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.courseName}>{item.nome}</Text>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#0c4a6e' },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseName: { fontSize: 18, color: '#0369a1', fontWeight: '500' },
});
