import React from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';

type Member = { id: string; name: string; photo: any };

const MEMBERS: Member[] = [
  { id: '1', name: 'Juan Pablo Coelho', photo: require('../assets/icon.png') },
  { id: '2', name: 'Maria Souza', photo: require('../assets/icon.png') },
  { id: '3', name: 'Carlos Lima', photo: require('../assets/icon.png') },
];

export default function Membros() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Integrantes do Projeto</Text>
      <FlatList
        data={MEMBERS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.photo} style={styles.avatar} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  card: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#ccc' },
  info: { marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '500' },
});
