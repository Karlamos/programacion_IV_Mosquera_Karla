// components/Paso1_mp.tsx — FlatList básica con unidades de transporte
import { FlatList, SafeAreaView, StyleSheet, Text } from 'react-native'
import { Paso1FilaUnidad } from './paso1FilaUnidad_mp'

export type Unidad = {
  id: string
  nombre: string
  placa: string
  activo: boolean
}

export const UNIDADES: Unidad[] = [
  { id: '1', nombre: 'Trole-01',  placa: 'PQA-1001', activo: true  },
  { id: '2', nombre: 'Trole-02',  placa: 'PQA-1002', activo: true  },
  { id: '3', nombre: 'Eco-07',    placa: 'PQB-2007', activo: true  },
  { id: '4', nombre: 'Eco-08',    placa: 'PQB-2008', activo: false },
  { id: '5', nombre: 'Alim-12',   placa: 'PQC-3012', activo: true  },
  { id: '6', nombre: 'Alim-13',   placa: 'PQC-3013', activo: false },
  { id: '7', nombre: 'Metro-03',  placa: 'MET-0003', activo: true  },
  { id: '8', nombre: 'Bus-25',    placa: 'PQD-4025', activo: true  },
]

export function Paso1mp() {
  return (
    <SafeAreaView style={styles1.contenedor}>
      <Text style={styles1.titulo}>Flota de transporte público</Text>
      <FlatList<Unidad>
        data={UNIDADES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Paso1FilaUnidad unidad={item} />}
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
