import React from 'react';
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Educa+' }} />
      <Stack.Screen name="membros" options={{ title: 'Integrantes' }} />
      <Stack.Screen name="cursos" options={{ title: 'Cursos Públicos' }} />
      <Stack.Screen name="sobre" options={{ title: 'Sobre o Projeto' }} />
    </Stack>
  );
}
