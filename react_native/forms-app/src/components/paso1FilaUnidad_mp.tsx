// components/paso1FilaUnidad_mp.tsx — fila reutilizable (se usa en Paso1, 2 y 3)
import { StyleSheet, Text, View } from 'react-native'
import { Unidad } from './Paso1_mp'

export function Paso1FilaUnidad({ unidad }: { unidad: Unidad }) {
  return (
    <View style={styles1.fila}>
      <View style={styles1.info}>
        <Text style={styles1.nombre}>{unidad.nombre}</Text>
        <Text style={styles1.placa}>{unidad.placa}</Text>
      </View>
      <View
        style={[
          styles1.estado,
          unidad.activo ? styles1.estadoActivo : styles1.estadoInactivo,
        ]}
      >
        <Text style={styles1.textoEstado}>
          {unidad.activo ? 'EN SERVICIO' : 'EN TALLER'}
        </Text>
      </View>
    </View>
  )
}

const styles1 = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginTop: 8,
    borderRadius: 8,
    padding: 12,
  },
  info: { flex: 1 },
  nombre: { fontSize: 15, fontWeight: '600', color: '#1a1a1a' },
  placa: { fontSize: 12, color: '#666', marginTop: 2 },
  estado: {
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  estadoActivo: { backgroundColor: '#e8f5e9' },
  estadoInactivo: { backgroundColor: '#ffebee' },
  textoEstado: { fontSize: 11, fontWeight: '700' },
})
