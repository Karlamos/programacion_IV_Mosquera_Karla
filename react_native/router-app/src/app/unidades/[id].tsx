// app/unidades/[id].tsx
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { Stack, useLocalSearchParams, router } from 'expo-router'

interface DetalleUnidad {
  codigo:      string
  placa:       string
  modelo:      string
  conductor:   string
  ocupacion:   string
  combustible: string
  paradas:     string[]   // arreglo con el recorrido de la unidad
  ultimoGps:   string
}

const DB_UNIDADES: Record<string, DetalleUnidad> = {
  '1': {
    codigo: 'Trole-01', placa: 'PQA-1001', modelo: 'Trolebús Yutong 2023',
    conductor: 'Carlos Pérez', ocupacion: '180 plazas · 42 %',
    combustible: 'Eléctrico · catenaria',
    paradas: ['Quitumbe', 'El Recreo', 'La Marín', 'El Ejido', 'La Y'],
    ultimoGps: 'hace 12 s',
  },
  '2': {
    codigo: 'Eco-07', placa: 'PQB-2007', modelo: 'Volvo B12M',
    conductor: 'María López', ocupacion: '160 plazas · 88 %',
    combustible: 'Diésel · 64 %',
    paradas: ['Guamaní', 'La Marín', 'Baca Ortiz', 'Río Coca'],
    ultimoGps: 'hace 5 s',
  },
  '3': {
    codigo: 'Alim-12', placa: 'PQC-3012', modelo: 'Hino AK',
    conductor: 'Luis Andrade', ocupacion: '90 plazas · 60 %',
    combustible: 'Diésel · 30 %',
    paradas: ['Chillogallo', 'Santa Rita', 'Quitumbe'],
    ultimoGps: 'hace 2 min',
  },
  '4': {
    codigo: 'Bus-25', placa: 'PQD-4025', modelo: 'Mercedes-Benz OF 1721',
    conductor: 'Jorge Vega', ocupacion: '80 plazas · 0 %',
    combustible: 'Diésel · 12 %',
    paradas: ['Carcelén', 'Cotocollao', 'Centro'],
    ultimoGps: 'sin señal',
  },
  '5': {
    codigo: 'Metro-03', placa: 'MET-0003', modelo: 'CAF 2019',
    conductor: 'Ana Torres', ocupacion: '1 500 plazas · 35 %',
    combustible: 'Eléctrico',
    paradas: ['Quitumbe', 'Recreo', 'San Francisco', 'Carolina', 'El Labrador'],
    ultimoGps: 'hace 8 s',
  },
}

function FilaDetalle({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <View style={styles.fila}>
      <Text style={styles.etiqueta}>{etiqueta}</Text>
      <Text style={styles.valor}>{valor}</Text>
    </View>
  )
}

export default function DetalleUnidadPantalla() {
  // useLocalSearchParams lee el segmento capturado por [id].tsx
  const { id } = useLocalSearchParams<{ id: string }>()
  const unidad = DB_UNIDADES[id ?? '']

  if (!unidad) {
    return (
      <View style={styles.centrado}>
        <Stack.Screen options={{ title: 'No encontrada' }} />
        <Text style={styles.error}>Unidad "{id}" no encontrada</Text>
        <Text style={styles.enlace} onPress={() => router.back()}>
          ← Volver a la lista
        </Text>
      </View>
    )
  }

  // Arreglo de filas de "Operación": evita escribir FilaDetalle tres veces
  const operacion: [string, string][] = [
    ['Conductor',   unidad.conductor],
    ['Ocupación',   unidad.ocupacion],
    ['Combustible', unidad.combustible],
  ]

  // Arreglo de acciones de navegación (push / replace / back)
  const acciones = [
    { texto: 'Ver Eco-07 (push)',     color: '#e65100', accion: () => router.push('/unidades/2') },
    { texto: 'Ir a Eco-07 (replace)', color: '#4e342e', accion: () => router.replace('/unidades/2') },
    { texto: 'Volver (back)',         color: '#c62828', accion: () => router.back() },
  ]

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.contenido}>
      <Stack.Screen options={{ title: unidad.codigo }} />

      <View style={styles.encabezado}>
        <Text style={styles.nombreUnidad}>{unidad.codigo}</Text>
        <Text style={styles.placaUnidad}>{unidad.placa}</Text>
        <Text style={styles.modeloUnidad}>{unidad.modelo}</Text>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.tituloSeccion}>OPERACIÓN</Text>
        {operacion.map(([etiqueta, valor]) => (
          <FilaDetalle key={etiqueta} etiqueta={etiqueta} valor={valor} />
        ))}
      </View>

      <View style={styles.seccion}>
        <Text style={styles.tituloSeccion}>RECORRIDO</Text>
        <FilaDetalle etiqueta="Último GPS" valor={unidad.ultimoGps} />
        {unidad.paradas.map((p, i) => (
          <FilaDetalle key={p} etiqueta={`Parada ${i + 1}`} valor={p} />
        ))}
      </View>

      <View style={styles.botonera}>
        {acciones.map((a) => (
          <Pressable
            key={a.texto}
            style={[styles.botonAccion, { backgroundColor: a.color }]}
            onPress={a.accion}
          >
            <Text style={styles.botonAccionTexto}>{a.texto}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll:      { flex: 1, backgroundColor: '#fff8e1' },
  contenido:   { padding: 16, gap: 16 },
  centrado:    { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  error:       { fontSize: 16, color: '#c62828' },
  enlace:      { fontSize: 14, color: '#e65100' },
  encabezado: {
    backgroundColor: '#e65100',
    borderRadius: 12,
    padding: 20,
    gap: 4,
  },
  nombreUnidad: { fontSize: 22, fontWeight: '700', color: '#fff' },
  placaUnidad:  { fontSize: 14, color: '#ffe0b2', fontFamily: 'monospace' },
  modeloUnidad: { fontSize: 13, color: '#ffcc80' },
  seccion: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    gap: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tituloSeccion: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8d6e63',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  fila:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  etiqueta: { fontSize: 13, color: '#6d4c41', fontWeight: '500' },
  valor:    { fontSize: 13, color: '#1a1a1a', fontFamily: 'monospace', flexShrink: 1, textAlign: 'right' },
  botonera: {
    gap: 10,
    marginTop: 8,
    marginBottom: 32,
  },
  botonAccion: {
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  botonAccionTexto: { color: '#fff', fontWeight: '600', fontSize: 14 },
})
