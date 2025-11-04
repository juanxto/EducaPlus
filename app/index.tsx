import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <LinearGradient colors={['#0ea5e9', '#38bdf8']} style={styles.container}>
      <Text style={styles.title}>EducaPlus</Text>
      <Text style={styles.subtitle}>
        Aprenda, cresça e transforme seu futuro!
      </Text>

      <View style={styles.buttons}>
        <Link href="/cursos" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Ver Cursos</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/membros" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Membros</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/sobre" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Sobre o App</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 36, color: '#fff', fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#e0f2fe', textAlign: 'center', marginBottom: 40 },
  buttons: { width: '100%', gap: 16 },
  button: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#0369a1' },
});
