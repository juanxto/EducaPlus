import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Member = { id: string; name: string; photo: any };

const MEMBERS: Member[] = [
  { id: '1', name: 'Juan Pablo Coelho', photo: require('../assets/icon.png') },
  { id: '2', name: 'Maria Souza', photo: require('../assets/icon.png') },
  { id: '3', name: 'Carlos Lima', photo: require('../assets/icon.png') },
];

export default function Membros() {
  return (
    <LinearGradient colors={['#e8f0ff', '#ffffff']} style={styles.container}>
      <Text style={styles.title}>👨‍💻 Integrantes do Projeto</Text>

      <FlatList
        data={MEMBERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.photo} style={styles.avatar} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.role}>Desenvolvedor</Text>
            </View>
          </View>
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#1e3a8a',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  info: {
    marginLeft: 15,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1f2937',
  },
  role: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
});
