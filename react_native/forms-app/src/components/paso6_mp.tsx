// components/paso6_mp.tsx — KeyboardAvoidingView: reportar incidente en ruta
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, Text, View, StyleSheet, Alert, SafeAreaView, ScrollView, TextInput, Pressable } from 'react-native'

// Arreglo de tipos de incidente: se eligen con chips en vez de escribirlos
const TIPOS_INCIDENTE: string[] = ['Retraso', 'Avería', 'Accidente', 'Desvío', 'Sobrecupo']

export function Paso6mp() {
  const [unidad, setUnidad] = useState('')
  const [estacion, setEstacion] = useState('')
  const [minutos, setMinutos] = useState('10')
  const [tipo, setTipo] = useState<string>(TIPOS_INCIDENTE[0])
  const [detalle, setDetalle] = useState('')
  const [error, setError] = useState<string | null>(null)

  function onReportar() {
    if (!unidad.trim() || !estacion.trim() || !minutos.trim()) {
      setError('Completa todos los campos antes de continuar')
      return
    }
    setError(null)
    Alert.alert(
      'Incidente reportado',
      `${tipo} · ${unidad} en ${estacion} (+${minutos} min)\nDetalle: ${detalle || 'sin detalle'}`
    )
  }

  return (
    <KeyboardAvoidingView
      style={styles6.raiz}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={Platform.select({ ios: 0, android: 24 })}
    >
      <SafeAreaView style={{ flex: 1 }}>
        {/* Cabecera fija */}
        <View style={styles6.cabecera}>
          <Text style={styles6.cabeceraTitulo}>Reportar incidente</Text>
          <Text style={styles6.cabeceraPlataforma}>
            {Platform.OS === 'ios' ? 'iOS · padding mode' : 'Android · height mode'}
          </Text>
        </View>

        {/* Cuerpo con scroll — los campos inferiores no quedan tapados */}
        <ScrollView
          contentContainerStyle={styles6.cuerpo}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles6.etiquetaCampo}>Tipo de incidente</Text>
          <View style={styles6.chips}>
            {TIPOS_INCIDENTE.map((t) => (
              <Pressable
                key={t}
                onPress={() => setTipo(t)}
                style={[styles6.chip, tipo === t && styles6.chipActivo]}
              >
                <Text style={[styles6.chipTexto, tipo === t && styles6.chipTextoActivo]}>{t}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles6.etiquetaCampo}>Unidad</Text>
          <TextInput
            style={styles6.campo}
            value={unidad}
            onChangeText={setUnidad}
            placeholder="Eco-07"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles6.etiquetaCampo}>Estación más cercana</Text>
          <TextInput
            style={styles6.campo}
            value={estacion}
            onChangeText={setEstacion}
            placeholder="La Marín"
          />

          <Text style={styles6.etiquetaCampo}>Minutos de retraso</Text>
          <TextInput
            style={styles6.campo}
            value={minutos}
            onChangeText={setMinutos}
            placeholder="10"
            keyboardType="number-pad"
          />

          <Text style={styles6.etiquetaCampo}>Detalle (opcional)</Text>
          <TextInput
            style={[styles6.campo, styles6.campoMultilinea]}
            value={detalle}
            onChangeText={setDetalle}
            placeholder="Llanta baja cerca de la parada. Se pidió unidad de reemplazo."
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          {error !== null && (
            <View style={styles6.bannerError}>
              <Text style={styles6.bannerErrorTexto}>{error}</Text>
            </View>
          )}

          <Pressable
            style={({ pressed }) => [
              styles6.boton,
              pressed && { opacity: 0.8 },
            ]}
            onPress={onReportar}
          >
            <Text style={styles6.textoBoton}>Enviar reporte</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  )
}

const styles6 = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: '#fff8e1' },
  cabecera: {
    backgroundColor: '#e65100',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  cabeceraTitulo: { fontSize: 18, fontWeight: '700', color: '#fff' },
  cabeceraPlataforma: { fontSize: 11, color: '#ffcc80', marginTop: 2 },
  cuerpo: { padding: 20, paddingBottom: 40 },
  etiquetaCampo: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e65100',
  },
  chipActivo: { backgroundColor: '#e65100' },
  chipTexto: { fontSize: 13, color: '#e65100' },
  chipTextoActivo: { color: '#fff', fontWeight: '600' },
  campo: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cfd8dc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1a1a1a',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 1 },
      },
      android: { elevation: 1 },
    }),
  },
  campoMultilinea: { height: 80, paddingTop: 10 },
  bannerError: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#e53935',
  },
  bannerErrorTexto: { fontSize: 13, color: '#c62828' },
  boton: {
    backgroundColor: '#e65100',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  textoBoton: { color: '#fff', fontWeight: '700', fontSize: 16 },
})
