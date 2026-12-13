// components/Paso1FilaServidorRepasomp.tsx — fila del repaso de transporte
import { StyleSheet, Text, View } from 'react-native'
import { UnidadTransporte } from './Paso1Repaso_mp'


export function Paso1FilaUnidadRepaso({ unidad }: { unidad: UnidadTransporte }) {
  return (
    <View style={styles1.fila}>
      <View style={styles1.info}>
        <Text style={styles1.nombre}>{unidad.nombre}</Text>
        <Text style={styles1.tipo}>{unidad.tipo}</Text>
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
  tipo: { fontSize: 12, color: '#666', marginTop: 2 },
})
