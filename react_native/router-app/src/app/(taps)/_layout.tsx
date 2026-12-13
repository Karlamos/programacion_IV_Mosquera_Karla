// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router'
import { Text } from 'react-native'

// Arreglo de pestañas: un solo Tabs.Screen recorriendo la lista
// en vez de copiar el mismo bloque tres veces
const PESTANAS: { name: string; title: string; icono: string; badge?: number }[] = [
  { name: 'index',   title: 'Inicio',  icono: '🚌' },
  { name: 'alertas', title: 'Alertas', icono: '🔔', badge: 3 }, // alertas no leídas
  { name: 'ajustes', title: 'Ajustes', icono: '⚙' },
]

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor:   '#e65100',
        tabBarInactiveTintColor: '#a1887f',
        tabBarStyle:             { backgroundColor: '#ffffff', borderTopColor: '#e0e0e0' },
        headerStyle:             { backgroundColor: '#e65100' },
        headerTintColor:         '#ffffff',
        headerTitleStyle:        { fontWeight: '700' },
      }}
    >
      {PESTANAS.map((p) => (
        <Tabs.Screen
          key={p.name}
          name={p.name}
          options={{
            title: p.title,
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size * 0.8, color }}>{p.icono}</Text>
            ),
            tabBarBadge: p.badge,
          }}
        />
      ))}
    </Tabs>
  )
}
