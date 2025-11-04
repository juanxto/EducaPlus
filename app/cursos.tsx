import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const COURSES = [
  { id: '1', title: 'Educação de Jovens e Adultos (EJA)', desc: 'Programa gratuito de alfabetização e ensino fundamental para adultos.' },
  { id: '2', title: 'Cursos Técnicos Gratuitos', desc: 'Capacitação profissional oferecida por escolas técnicas estaduais.' },
  { id: '3', title: 'Programa de Bolsas Universitárias', desc: 'Auxílio para ingresso em universidades públicas e privadas.' },
];

export default function Cursos() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cursos e Programas Públicos</Text>
      <FlatList
        data={COURSES}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.course}>{item.title}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  card: { marginBottom: 14, borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8 },
  course: { fontSize: 16, fontWeight: '500' },
  desc: { color: '#555', marginTop: 4 },
});
