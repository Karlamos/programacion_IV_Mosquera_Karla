// components/Paso2_mp.tsx — FlatList avanzada: refresh y paginación de unidades
import { StyleSheet, ActivityIndicator, Text, SafeAreaView, FlatList } from 'react-native'
import { useState, useCallback } from 'react'
import { Unidad, UNIDADES } from './Paso1_mp'
import { Paso2ListaVaciamp } from './paso2ListaVacia_mp'
import { Paso1FilaUnidad } from './paso1FilaUnidad_mp'
import { Paso2Separador } from './paso2Separador' // el separador no tiene tema, se reutiliza


// Simula una página extra de unidades (llegará del backend)
const PAGINA_2: Unidad[] = [
  { id: '9',  nombre: 'Metro-04', placa: 'MET-0004', activo: true  },
  { id: '10', nombre: 'Bus-26',   placa: 'PQD-4026', activo: false },
]


export function Paso2mp() {
  const [datos, setDatos] = useState<Unidad[]>(UNIDADES)
  const [refrescando, setRefrescando] = useState(false)
  const [cargandoMas, setCargandoMas] = useState(false)
  const [paginaActual, setPaginaActual] = useState(1)

  const onRefresh = useCallback(() => {
    setRefrescando(true)
    // Simula llamada a la API (1 segundo)
    setTimeout(() => {
      setDatos(UNIDADES) // restaura la lista original
      setPaginaActual(1)
      setRefrescando(false)
    }, 1000)
  }, [])

  const onEndReached = useCallback(() => {
    if (cargandoMas || paginaActual >= 2) return
    setCargandoMas(true)
    setTimeout(() => {
      setDatos((prev) => [...prev, ...PAGINA_2])
      setPaginaActual(2)
      setCargandoMas(false)
    }, 800)
  }, [cargandoMas, paginaActual])

  // Arreglo derivado: cuántas unidades están circulando ahora
  const enServicio = datos.filter((u) => u.activo).length

  return (
    <SafeAreaView style={styles2.contenedor}>
      <Text style={styles2.titulo}>
        Unidades · p.{paginaActual} · {enServicio}/{datos.length} en servicio
      </Text>
      <FlatList<Unidad>
        data={datos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Paso1FilaUnidad unidad={item} />}
        ItemSeparatorComponent={Paso2Separador}
        ListEmptyComponent={<Paso2ListaVaciamp />}
        refreshing={refrescando}
        onRefresh={onRefresh}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          cargandoMas ? (
            <ActivityIndicator style={{ margin: 16 }} color="#e65100" />
          ) : <></>
        }
      />
    </SafeAreaView>
  )
}

const styles2 = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff8e1' },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    padding: 16,
    backgroundColor: '#e65100',
    color: '#fff',
  },
})
