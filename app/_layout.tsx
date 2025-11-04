import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Layout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0ea5e9' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: '🏫 EducaPlus',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="cursos"
          options={{
            title: '📘 Nossos Cursos',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="membros"
          options={{
            title: '👥 Integrantes do Projeto',
            headerTitleAlign: 'center',
          }}
        />
        <Stack.Screen
          name="sobre"
          options={{
            title: 'ℹ️ Sobre o EducaPlus',
            headerTitleAlign: 'center',
          }}
        />
      </Stack>

      <StatusBar style="light" />
    </>
  );
}
