// components/paso3_mp.tsx — SectionList: unidades agrupadas por corredor
import { SectionList, View, Text, SafeAreaView, StyleSheet } from 'react-native'
import { Paso3EncabezadoSeccion } from './paso3Encabezado' // solo recibe props, se reutiliza
import { Unidad } from './Paso1_mp'
import { Paso1FilaUnidad } from './paso1FilaUnidad_mp'

type SeccionCorredor = {
  title: string
  region: string
  data: Unidad[]
}

const SECCIONES: SeccionCorredor[] = [
  {
    title: 'Corredor Trolebús',
    region: 'Quitumbe – La Y',
    data: [
      { id: 's1', nombre: 'Trole-01', placa: 'PQA-1001', activo: true  },
      { id: 's2', nombre: 'Trole-02', placa: 'PQA-1002', activo: true  },
      { id: 's3', nombre: 'Trole-03', placa: 'PQA-1003', activo: true  },
    ],
  },
  {
    title: 'Corredor Ecovía',
    region: 'Guamaní – Río Coca',
    data: [
      { id: 's4', nombre: 'Eco-07', placa: 'PQB-2007', activo: true  },
      { id: 's5', nombre: 'Eco-08', placa: 'PQB-2008', activo: false },
    ],
  },
  {
    title: 'Corredor Sur Occidental',
    region: 'Quitumbe – Seminario Mayor',
    data: [
      { id: 's6', nombre: 'SurOcc-01', placa: 'PQE-5001', activo: true  },
      { id: 's7', nombre: 'SurOcc-02', placa: 'PQE-5002', activo: false },
      { id: 's8', nombre: 'Alim-12',   placa: 'PQC-3012', activo: true  },
    ],
  },
]


export function Paso3mp() {
  return (
    <SafeAreaView style={styles3.contenedor}>
      <Text style={styles3.tituloPantalla}>Corredores de Quito</Text>
      <SectionList<Unidad, SeccionCorredor>
        sections={SECCIONES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Paso1FilaUnidad unidad={item} />}
        renderSectionHeader={({ section }) => (
          <Paso3EncabezadoSeccion
            titulo={`${section.title} (${section.data.length})`}
            region={section.region}
          />
        )}
        stickySectionHeadersEnabled
        ItemSeparatorComponent={() => (
          <View style={{ height: 1, backgroundColor: '#e0e0e0', marginHorizontal: 12 }} />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </SafeAreaView>
  )
}

const styles3 = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff8e1' },
  tituloPantalla: {
    fontSize: 20,
    fontWeight: '700',
    padding: 16,
    backgroundColor: '#e65100',
    color: '#fff',
  },
})
