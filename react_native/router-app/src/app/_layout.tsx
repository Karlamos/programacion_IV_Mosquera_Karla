// app/_layout.tsx — versión transporte público
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle:      { backgroundColor: '#e65100' },
        headerTintColor:  '#ffffff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      {/* Pantallas normales — no necesitan declaración explícita */}
      {/* Modal — debe declararse aquí con presentation: 'modal' */}
      <Stack.Screen
        name="(modals)/agregar"
        options={{
          presentation:  'modal',
          title:         'Agregar unidad',
          headerStyle:   { backgroundColor: '#3e2723' },
          headerTintColor: '#efebe9',
        }}
      />
    </Stack>
  )
}
