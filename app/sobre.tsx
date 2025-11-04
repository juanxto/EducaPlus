import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o Projeto</Text>
      <Text style={styles.text}>
        O Educa+ é um aplicativo desenvolvido com React Native e Expo Router, com o objetivo de apresentar informações sobre programas e serviços públicos de educação.
      </Text>

      <Text style={[styles.text, { marginTop: 12 }]}>
        Este projeto foi criado para fins acadêmicos e demonstra o uso de navegação entre telas com Expo Router e TypeScript.
      </Text>

      <Text style={[styles.text, { marginTop: 20 }]}>
        Consulte o README no GitHub para mais detalhes e o link do vídeo de demonstração.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  text: { color: '#444', lineHeight: 22 },
});
