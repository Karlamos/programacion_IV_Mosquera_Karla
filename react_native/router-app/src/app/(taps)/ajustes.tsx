// app/(tabs)/ajustes.tsx
import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'

const AJUSTES: string[] = [
  'Actualización de GPS: cada 15 s',
  'Notificaciones de retraso: activas',
  'Zona horaria: UTC-5 (Ecuador)',
  'Tarifa general: $0.35',
]

export default function TabAjustes() {
  return (
    <View style={styles.contenedor}>
      <Stack.Screen options={{ title: 'Ajustes' }} />
      <Text style={styles.titulo}>Configuración</Text>
      {AJUSTES.map((a) => (
        <Text key={a} style={styles.item}>{a}</Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff8e1',
    padding: 24,
    gap: 16,
  },
  titulo: { fontSize: 20, fontWeight: '700', color: '#bf360c' },
  item:   { fontSize: 15, color: '#4e342e' },
})
