import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao Educa+</Text>
      <Text style={styles.subtitle}>
        Aplicativo voltado a divulgar cursos e programas de educação pública.
      </Text>

      <View style={styles.btnContainer}>
        <Button title="Ver Integrantes" onPress={() => router.push('/membros')} />
      </View>
      <View style={styles.btnContainer}>
        <Button title="Ver Cursos" onPress={() => router.push('/cursos')} />
      </View>
      <View style={styles.btnContainer}>
        <Button title="Sobre o Projeto" onPress={() => router.push('/sobre')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { textAlign: 'center', color: '#555', marginBottom: 20 },
  btnContainer: { marginVertical: 6, width: '70%' },
});
