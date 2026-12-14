// components/paso1_mp.tsx — Flexbox con el tema de transporte
import { ScrollView, StyleSheet, Text, View } from 'react-native'

// Arreglos con los datos de cada bloque: el JSX solo los recorre
const LINEAS = [
  { nombre: 'Trolebús', color: '#e65100' },
  { nombre: 'Ecovía',   color: '#ef6c00' },
  { nombre: 'Metro',    color: '#f57c00' },
]

const INDICADORES = [
  { nombre: 'Pasajeros', color: '#2e7d32' },
  { nombre: 'Unidades',  color: '#388e3c' },
  { nombre: 'Retrasos',  color: '#43a047' },
]

const OCUPACION = [
  { nombre: 'Hora pico (flex: 2)', flex: 2, color: '#c62828' },
  { nombre: 'Tarde',               flex: 1, color: '#e53935' },
  { nombre: 'Noche',               flex: 1, color: '#ef5350' },
]

const ESTACIONES = ['Quitumbe', 'El Recreo', 'La Marín', 'El Ejido', 'La Y', 'Carcelén']

export function Paso1mp() {
  return (
    <ScrollView style={estilosPaso1.pantalla} contentContainerStyle={{ gap: 24, padding: 16 }}>

      {/* ── Columna (por defecto) ───────────────────────────────── */}
      <Text style={estilosPaso1.etiqueta}>flexDirection: 'column' (por defecto)</Text>
      <View style={estilosPaso1.columna}>
        {LINEAS.map((l) => (
          <View key={l.nombre} style={[estilosPaso1.caja, { backgroundColor: l.color }]}>
            <Text style={estilosPaso1.textoCaja}>{l.nombre}</Text>
          </View>
        ))}
      </View>

      {/* ── Fila con justifyContent: 'space-between' ───────────── */}
      <Text style={estilosPaso1.etiqueta}>
        flexDirection: 'row' + justifyContent: 'space-between'
      </Text>
      <View style={estilosPaso1.fila}>
        {INDICADORES.map((i) => (
          <View key={i.nombre} style={[estilosPaso1.caja, { backgroundColor: i.color }]}>
            <Text style={estilosPaso1.textoCaja}>{i.nombre}</Text>
          </View>
        ))}
      </View>

      {/* ── flex: 1 proporcional ───────────────────────────────── */}
      <Text style={estilosPaso1.etiqueta}>flex proporcional: 2 / 1 / 1</Text>
      <View style={estilosPaso1.filaFlex}>
        {OCUPACION.map((o) => (
          <View key={o.nombre} style={{ flex: o.flex, backgroundColor: o.color, padding: 8, borderRadius: 6 }}>
            <Text style={estilosPaso1.textoCaja}>{o.nombre}</Text>
          </View>
        ))}
      </View>

      {/* ── flexWrap + gap ──────────────────────────────────────── */}
      <Text style={estilosPaso1.etiqueta}>flexWrap: 'wrap' + gap: 8</Text>
      <View style={estilosPaso1.rejilla}>
        {ESTACIONES.map((nombre) => (
          <View key={nombre} style={estilosPaso1.chip}>
            <Text style={estilosPaso1.textoChip}>{nombre}</Text>
          </View>
        ))}
      </View>

    </ScrollView>
  )
}

const estilosPaso1 = StyleSheet.create({
  pantalla:   { flex: 1, backgroundColor: '#fff8e1' },
  etiqueta:   { fontSize: 12, color: '#6b7280', fontFamily: 'monospace' },
  columna: {
    flexDirection: 'column', // explícito para que sea visible
    gap: 8,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filaFlex: {
    flexDirection: 'row',
    gap: 6,
  },
  caja: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoCaja: { color: '#fff', fontWeight: '600', fontSize: 13 },
  rejilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#e65100',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  textoChip: { color: '#fff', fontSize: 13 },
})
