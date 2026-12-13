// components/paso6_mp.tsx — SafeArea: paradas de la ruta Trolebús
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

// Arreglo de paradas reales (antes era la misma lista de 5 nombres copiada 4 veces,
// lo que además repetía las key de React)
const PARADAS: { nombre: string; operativa: boolean }[] = [
  'Quitumbe', 'Morán Valverde', 'Ajaví', 'El Recreo', 'Villaflora',
  'Chimbacalle', 'Colina', 'Jefferson Pérez', 'Recoleta', 'Cumandá',
  'Santo Domingo', 'Plaza Grande', 'Hermano Miguel', 'Banco Central', 'Alameda',
  'El Ejido', 'Mariscal Sucre', 'Colón', 'Cuero y Caicedo', 'La Y',
].map((nombre, i) => ({ nombre, operativa: i % 7 !== 3 })) // algunas cerradas para el ejemplo

export function Paso6mp() {
  const insets = useSafeAreaInsets()
  const operativas = PARADAS.filter((p) => p.operativa).length

  return (
    <View style={{ flex: 1, backgroundColor: '#0d1117', paddingTop: insets.top }}>

      {/* Barra de cabecera pegada al área segura superior */}
      <View style={estilosPaso6.appBar}>
        <Text style={estilosPaso6.appBarTitulo}>Trolebús · Paradas</Text>
        <Text style={estilosPaso6.appBarMeta}>{operativas}/{PARADAS.length} operativas</Text>
      </View>

      {/* Contenido scrolleable */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 10 }}
      >
        {PARADAS.map((p, i) => (
          <View key={p.nombre} style={estilosPaso6.fila}>
            <View style={[estilosPaso6.punto, !p.operativa && estilosPaso6.puntoCerrado]} />
            <Text style={estilosPaso6.nombreParada}>{i + 1}. {p.nombre}</Text>
          </View>
        ))}

        {/* Panel de depuración: insets actuales */}
        <View style={estilosPaso6.debug}>
          <Text style={estilosPaso6.debugTitulo}>Safe Area Insets (dp)</Text>
          {(['top', 'bottom', 'left', 'right'] as const).map((lado) => (
            <Text key={lado} style={estilosPaso6.debugLinea}>
              {lado.padEnd(7)} {insets[lado]}
            </Text>
          ))}
        </View>
      </ScrollView>

      {/* Barra inferior flotante — respeta el inset inferior manualmente */}
      <View style={[estilosPaso6.barraInferior, { paddingBottom: insets.bottom + 10 }]}>
        <Text style={estilosPaso6.barraInferiorTexto}>
          Próximo trolebús: 4 minutos
        </Text>
      </View>

    </View>
  )
}

const estilosPaso6 = StyleSheet.create({
  appBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#161b22',
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
  },
  appBarTitulo: { fontSize: 18, fontWeight: '700', color: '#e6edf3' },
  appBarMeta:   { fontSize: 13, color: '#8b949e' },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b22',
    borderRadius: 8,
    padding: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  punto: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3fb950',
  },
  puntoCerrado: { backgroundColor: '#f85149' },
  nombreParada: { fontSize: 14, color: '#e6edf3', fontWeight: '500' },
  debug: {
    backgroundColor: '#21262d',
    borderRadius: 8,
    padding: 12,
    gap: 2,
    marginTop: 8,
  },
  debugTitulo: { fontSize: 12, color: '#ffb74d', fontWeight: '600', marginBottom: 4 },
  debugLinea:  { fontSize: 12, color: '#8b949e', fontFamily: 'monospace' },
  barraInferior: {
    backgroundColor: '#161b22',
    paddingTop: 10,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#30363d',
    alignItems: 'center',
  },
  barraInferiorTexto: { fontSize: 12, color: '#8b949e' },
})
