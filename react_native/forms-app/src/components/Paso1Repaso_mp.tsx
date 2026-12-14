// components/Paso1Repaso_mp.tsx — repaso: tipos de transporte (antes figuras)
import { FlatList, SafeAreaView, StyleSheet, Text } from 'react-native'
import { Paso1FilaUnidadRepaso } from './Paso1FilaServidorRepasomp'

export type UnidadTransporte = {
  id: string
  nombre: string
  tipo: string
}

const UNIDADES_REPASO: UnidadTransporte[] = [
  { id: '1', nombre: 'Trolebús', tipo: 'Eléctrico' },
  { id: '2', nombre: 'Ecovía',   tipo: 'Diésel' },
  { id: '3', nombre: 'Metro',    tipo: 'Eléctrico subterráneo' },
  { id: '4', nombre: 'Alimentador', tipo: 'Diésel' },
]

export function Paso1Repasomp() {
  return (
    <SafeAreaView style={styles1.contenedor}>
      <Text style={styles1.titulo}>Tipos de transporte</Text>
      <FlatList<UnidadTransporte>
        data={UNIDADES_REPASO}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Paso1FilaUnidadRepaso unidad={item} />}
      />
    </SafeAreaView>
  )
}

const styles1 = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff8e1' },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    padding: 16,
    backgroundColor: '#e65100',
    color: '#fff',
  },
})
