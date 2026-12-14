// app/index.tsx
import { StyleSheet, Text, View } from 'react-native'

export default function Inicio() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Transporte Público Quito</Text>
      <Text style={styles.subtitulo}>Centro de control de flota</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff8e1',
    gap: 8,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#bf360c',
  },
  subtitulo: {
    fontSize: 15,
    color: '#6d4c41',
  },
})
