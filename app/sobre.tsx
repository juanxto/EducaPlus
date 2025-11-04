import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Sobre() {
  return (
    <LinearGradient colors={['#e0f2fe', '#f8fafc']} style={styles.container}>
      <Text style={styles.title}>Sobre o EducaPlus</Text>
      <Text style={styles.paragraph}>
        O EducaPlus é um aplicativo educacional criado para facilitar o acesso ao
        aprendizado digital. Desenvolvido por estudantes apaixonados por
        tecnologia, o app conecta pessoas ao conhecimento de forma moderna e
        acessível.
      </Text>
      <Text style={styles.paragraph}>
        🚀 Versão 1.0 — Desenvolvido com Expo + React Native
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0c4a6e', marginBottom: 20 },
  paragraph: { fontSize: 16, color: '#0369a1', lineHeight: 24, marginBottom: 10 },
});
