// app/(tabs)/index.tsx
import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router'

// Arreglo de indicadores del día
const RESUMEN: string[] = [
  '42 unidades en ruta',
  '3 alertas activas',
  'Puntualidad promedio: 94.6 %',
  '128 450 pasajeros transportados hoy',
]

export default function TabInicio() {
  return (
    <View style={styles.contenedor}>
      <Stack.Screen options={{ title: 'Panel de Control' }} />
      <Text style={styles.titulo}>Resumen de la flota</Text>
      {RESUMEN.map((dato) => (
        <Text key={dato} style={styles.dato}>{dato}</Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff8e1',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  titulo: { fontSize: 20, fontWeight: '700', color: '#bf360c' },
  dato:   { fontSize: 15, color: '#4e342e' },
})
