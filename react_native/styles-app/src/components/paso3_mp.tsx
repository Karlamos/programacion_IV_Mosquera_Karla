// components/paso3_mp.tsx — grid responsivo: tablero de unidades en ruta
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native'

type Unidad = {
  id: string
  nombre: string
  ruta: string
  estado: 'en_ruta' | 'retraso' | 'fuera'
  ocupacion: number
}

const UNIDADES: Unidad[] = [
  { id: '1', nombre: 'Trole-01',  ruta: 'Quitumbe – La Y',   estado: 'en_ruta', ocupacion: 42 },
  { id: '2', nombre: 'Trole-02',  ruta: 'Quitumbe – La Y',   estado: 'en_ruta', ocupacion: 38 },
  { id: '3', nombre: 'Eco-07',    ruta: 'Guamaní – Río Coca', estado: 'retraso', ocupacion: 91 },
  { id: '4', nombre: 'Eco-08',    ruta: 'Guamaní – Río Coca', estado: 'en_ruta', ocupacion: 55 },
  { id: '5', nombre: 'Alim-12',   ruta: 'Chillogallo',        estado: 'en_ruta', ocupacion: 12 },
  { id: '6', nombre: 'Alim-13',   ruta: 'Chillogallo',        estado: 'fuera',   ocupacion: 0  },
  { id: '7', nombre: 'Metro-03',  ruta: 'Quitumbe – El Labrador', estado: 'en_ruta', ocupacion: 7 },
  { id: '8', nombre: 'Bus-25',    ruta: 'Carcelén – Centro',  estado: 'retraso', ocupacion: 78 },
]

const COLOR_ESTADO: Record<Unidad['estado'], string> = {
  en_ruta: '#2e7d32',
  retraso: '#e65100',
  fuera:   '#6b7280',
}

export function Paso3mp() {
  const { width } = useWindowDimensions()

  // Grid responsivo: 2 columnas en teléfono, 4 en pantallas anchas
  const columnas = width >= 400 ? 4 : 2
  const GAP = 12
  const anchoTarjeta = (width - 32 - GAP * (columnas - 1)) / columnas

  // Arreglo derivado: promedio de ocupación de las unidades en servicio
  const enServicio = UNIDADES.filter((u) => u.estado !== 'fuera')
  const promedio = Math.round(enServicio.reduce((s, u) => s + u.ocupacion, 0) / enServicio.length)

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#fff8e1' }}
      contentContainerStyle={{ padding: 16, gap: GAP }}
    >
      <Text style={estilosPaso3.cabecera}>
        Tablero · {width}dp · {columnas} col · ocupación media {promedio}%
      </Text>

      <View style={[estilosPaso3.rejilla, { gap: GAP }]}>
        {UNIDADES.map((u) => (
          <TarjetaUnidad key={u.id} unidad={u} ancho={anchoTarjeta} />
        ))}
      </View>
    </ScrollView>
  )
}

function TarjetaUnidad({ unidad, ancho }: { unidad: Unidad; ancho: number }) {
  const colorEstado = COLOR_ESTADO[unidad.estado]

  return (
    <View style={[estilosPaso3.tarjeta, { width: ancho }]}>
      {/* Indicador de estado */}
      <View style={[estilosPaso3.indicadorEstado, { backgroundColor: colorEstado }]} />

      <Text style={estilosPaso3.nombreUnidad} numberOfLines={1}>
        {unidad.nombre}
      </Text>
      <Text style={estilosPaso3.ruta} numberOfLines={1}>{unidad.ruta}</Text>

      {/* Barra de ocupación */}
      <View style={estilosPaso3.barraFondo}>
        <View
          style={[
            estilosPaso3.barraRelleno,
            {
              width: `${unidad.ocupacion}%`,
              backgroundColor: unidad.ocupacion > 80 ? '#c62828' : '#e65100',
            },
          ]}
        />
      </View>
      <Text style={estilosPaso3.ocupacion}>Ocupación: {unidad.ocupacion}%</Text>
    </View>
  )
}

const estilosPaso3 = StyleSheet.create({
  cabecera: {
    fontSize: 13,
    color: '#6b7280',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  rejilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
    gap: 4,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  indicadorEstado: {
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: 'flex-end',
    marginBottom: 4,
  },
  nombreUnidad: { fontSize: 13, fontWeight: '700', color: '#1a1a2e' },
  ruta:         { fontSize: 11, color: '#6b7280' },
  barraFondo: {
    height: 6,
    backgroundColor: '#e2e8f0',
    borderRadius: 3,
    marginTop: 6,
    overflow: 'hidden',
  },
  barraRelleno: { height: 6, borderRadius: 3 },
  ocupacion:    { fontSize: 11, color: '#6b7280' },
})
