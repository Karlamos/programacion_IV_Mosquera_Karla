// app/paso8_mp.tsx — Paso 8 con el tema de transporte público
import { useConexionSimulada } from '@/hooks/useConexionSimulada'
import { StyleSheet, Text, View } from 'react-native'
import { TarjetaUnidad } from './paso8TarjetaUnidad_mp'

export function Paso8mp() {
  // Cada unidad tiene su propia conexión GPS simulada.
  // Los hooks se llaman siempre en el mismo orden (arreglo fijo), así que es válido.
  const unidades = [
    { nombre: 'Trole-01', hook: useConexionSimulada('Trole-01') },
    { nombre: 'Eco-07',   hook: useConexionSimulada('Eco-07') },
    { nombre: 'Metro-03', hook: useConexionSimulada('Metro-03') },
  ]

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Monitoreo GPS de Unidades</Text>

      {unidades.map(u => (
        <TarjetaUnidad key={u.nombre} nombre={u.nombre} hook={u.hook} />
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
    gap: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
})
