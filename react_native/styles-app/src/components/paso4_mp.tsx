// components/paso4_mp.tsx — Platform.OS y sombras: estaciones con estado
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native'

// Función utilitaria que devuelve el estilo de sombra correcto según plataforma
function sombra(nivel: 1 | 2 | 3): object {
  return Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: nivel },
      shadowOpacity: 0.08 + nivel * 0.04,
      shadowRadius: nivel * 2,
    },
    android: {
      elevation: nivel * 3,
    },
    default: {},
  }) ?? {}
}

type EstadoEstacion = 'operativa' | 'congestionada' | 'cerrada'

// Arreglo de estaciones: reemplaza las tres tarjetas escritas a mano
const ESTACIONES: { nivel: 1 | 2 | 3; titulo: string; estado: EstadoEstacion; linea: string }[] = [
  { nivel: 1, titulo: 'Estación El Ejido', estado: 'operativa',     linea: 'Trolebús' },
  { nivel: 2, titulo: 'Estación La Marín', estado: 'congestionada', linea: 'Ecovía' },
  { nivel: 3, titulo: 'Estación Recreo',   estado: 'cerrada',       linea: 'Trolebús' },
]

const COLORES_ESTADO: Record<EstadoEstacion, string> = {
  operativa:     '#2e7d32',
  congestionada: '#e65100',
  cerrada:       '#6b7280',
}

export function Paso4mp() {
  const plataforma = Platform.OS

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#fff8e1' }}
      contentContainerStyle={{ padding: 16, gap: 16 }}
    >
      <View style={estilosPaso4.cabecera}>
        <Text style={estilosPaso4.plataforma}>
          Plataforma detectada: {plataforma}
        </Text>
      </View>

      {/* ── Una tarjeta por estación, cada una con su nivel de sombra ── */}
      {ESTACIONES.map((e) => (
        <TarjetaSombreada key={e.titulo} {...e} />
      ))}

      {/* ── Comparativa visual del código ──────────────────────── */}
      <View style={estilosPaso4.bloque}>
        <Text style={estilosPaso4.bloqueTexto}>
          {Platform.OS === 'ios'
            ? 'iOS: usando shadowColor + shadowOffset + shadowOpacity + shadowRadius'
            : Platform.OS === 'android'
              ? 'Android: usando elevation'
              : 'Web: sin sombras nativas'}
        </Text>
      </View>

    </ScrollView>
  )
}

function TarjetaSombreada({
  nivel,
  titulo,
  estado,
  linea,
}: {
  nivel: 1 | 2 | 3
  titulo: string
  estado: EstadoEstacion
  linea: string
}) {
  return (
    <View style={[estilosPaso4.tarjeta, sombra(nivel)]}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={estilosPaso4.titulo}>{titulo}</Text>
        <View style={[estilosPaso4.badge, { backgroundColor: COLORES_ESTADO[estado] }]}>
          <Text style={estilosPaso4.badgeTexto}>{estado}</Text>
        </View>
      </View>
      <Text style={estilosPaso4.linea}>Línea: {linea}</Text>
      <Text style={estilosPaso4.nivelTexto}>Sombra nivel {nivel}</Text>
    </View>
  )
}

const estilosPaso4 = StyleSheet.create({
  cabecera: {
    backgroundColor: '#e65100',
    borderRadius: 8,
    padding: 12,
  },
  plataforma: { color: '#fff', fontWeight: '700', fontSize: 14 },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },
  titulo:     { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  linea:      { fontSize: 12, color: '#6b7280' },
  nivelTexto: { fontSize: 11, color: '#9ca3af', marginTop: 4 },
  badge: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeTexto: { color: '#fff', fontSize: 11, fontWeight: '600' },
  bloque: {
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#f59e0b',
  },
  bloqueTexto: { fontSize: 13, color: '#92400e' },
})
