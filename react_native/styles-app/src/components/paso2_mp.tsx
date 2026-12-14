// components/paso2_mp.tsx — Unidades dp y '%': ocupación de las unidades
import { Dimensions, StyleSheet, Text, View } from 'react-native'

// Arreglo con la ocupación de cada unidad (el ancho de la barra es el % de ocupación)
const OCUPACION_UNIDADES = [
  { unidad: 'Trole-01', ocupacion: '100%' },
  { unidad: 'Eco-07',   ocupacion: '75%' },
  { unidad: 'Alim-12',  ocupacion: '50%' },
  { unidad: 'Bus-25',   ocupacion: '25%' },
] as const

export function Paso2mp() {
  const anchoPantalla = Dimensions.get('window').width

  return (
    <View style={estilosPaso2.pantalla}>

      {/* ── dp fijos: tamaño de los íconos de parada ─────────────── */}
      <Text style={estilosPaso2.seccion}>Íconos de parada en dp (fijos)</Text>
      <View style={estilosPaso2.fila}>
        {([32, 48, 64, 80] as const).map((dp) => (
          <View key={dp} style={[estilosPaso2.cuadrado, { width: dp, height: dp }]}>
            <Text style={estilosPaso2.etiqueta}>{dp}</Text>
          </View>
        ))}
      </View>

      {/* ── % en width ──────────────────────────────────────────── */}
      <Text style={estilosPaso2.seccion}>Ocupación de unidades en '%'</Text>
      {OCUPACION_UNIDADES.map(({ unidad, ocupacion }) => (
        <View key={unidad} style={[estilosPaso2.barra, { width: ocupacion }]}>
          <Text style={estilosPaso2.etiqueta}>{unidad} · {ocupacion}</Text>
        </View>
      ))}

      {/* ── Ancho real de la pantalla ───────────────────────────── */}
      <Text style={estilosPaso2.seccion}>
        Ancho de pantalla detectado: {anchoPantalla} dp
      </Text>
      <View style={[estilosPaso2.indicador, { width: anchoPantalla * 0.6 }]}>
        <Text style={estilosPaso2.etiqueta}>60% de {anchoPantalla} dp</Text>
      </View>

      {/* ── Nota: fontSize no acepta '%' ────────────────────────── */}
      <View style={estilosPaso2.nota}>
        <Text style={{ fontSize: 13, color: '#92400e' }}>
          fontSize: 16 (dp) · borderRadius: 8 (dp){'\n'}
          Estas propiedades NO aceptan '%' — solo números dp.
        </Text>
      </View>

    </View>
  )
}

const estilosPaso2 = StyleSheet.create({
  pantalla:   { flex: 1, backgroundColor: '#fff8e1', padding: 16, gap: 12 },
  seccion:    { fontSize: 12, color: '#6b7280', fontFamily: 'monospace', marginTop: 8 },
  fila:       { flexDirection: 'row', gap: 8, alignItems: 'flex-end' },
  cuadrado: {
    backgroundColor: '#e65100',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  barra: {
    height: 32,
    backgroundColor: '#e65100',
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  etiqueta:   { color: '#fff', fontSize: 11, fontWeight: '600' },
  indicador: {
    height: 40,
    backgroundColor: '#2e7d32',
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  nota: {
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#f59e0b',
  },
})
