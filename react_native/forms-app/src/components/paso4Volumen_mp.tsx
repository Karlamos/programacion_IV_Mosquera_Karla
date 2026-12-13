// components/paso4Volumen_mp.tsx — cálculo de aforo de una unidad (antes: área y volumen)
import { ComponentRef, useRef, useState } from 'react'
import { SafeAreaView, TextInput, Text, View, StyleSheet } from 'react-native'

// Espacio que ocupa un pasajero de pie (m²)
const M2_POR_PASAJERO = 0.25

export function Paso4Volumenmp() {
  const [largo, setLargo] = useState('')
  const [ancho, setAncho] = useState('')
  const [asientos, setAsientos] = useState('')

  const refLargo = useRef<ComponentRef<typeof TextInput>>(null)
  const refAncho = useRef<ComponentRef<typeof TextInput>>(null)
  const refAsientos = useRef<ComponentRef<typeof TextInput>>(null)

  // 1. Convertimos los valores a números (si está vacío, toma 0 para que no dé NaN)
  const numLargo = parseFloat(largo) || 0
  const numAncho = parseFloat(ancho) || 0
  const numAsientos = parseInt(asientos, 10) || 0

  // 2. Hacemos las operaciones
  const area = numLargo * numAncho
  const dePie = Math.floor(area / M2_POR_PASAJERO)
  const aforo = dePie + numAsientos

  // Arreglo de resultados: se recorre en la vista previa
  const resultados = [
    `Área de piso (largo × ancho): ${area.toFixed(2)} m²`,
    `Pasajeros de pie (${M2_POR_PASAJERO} m² c/u): ${dePie}`,
    `Aforo total (+ asientos): ${aforo}`,
  ]

  return (
    <SafeAreaView style={styles4.contenedor}>
      <Text style={styles4.titulo}>Aforo de la unidad</Text>

      {/* Largo */}
      <Text style={styles4.etiqueta}>Largo útil del piso (m)</Text>
      <TextInput
        ref={refLargo}
        style={styles4.campo}
        value={largo}
        onChangeText={setLargo}
        placeholder="Ej. 10"
        keyboardType="numeric"
        returnKeyType="next"
        onSubmitEditing={() => refAncho.current?.focus()}
      />

      {/* Ancho */}
      <Text style={styles4.etiqueta}>Ancho útil del piso (m)</Text>
      <TextInput
        ref={refAncho}
        style={styles4.campo}
        value={ancho}
        onChangeText={setAncho}
        placeholder="Ej. 2.3"
        keyboardType="numeric"
        returnKeyType="next"
        onSubmitEditing={() => refAsientos.current?.focus()}
      />

      {/* Asientos */}
      <Text style={styles4.etiqueta}>Número de asientos</Text>
      <TextInput
        ref={refAsientos}
        style={styles4.campo}
        value={asientos}
        onChangeText={setAsientos}
        placeholder="Ej. 32"
        keyboardType="number-pad"
        returnKeyType="done"
      />

      {/* Vista previa con los resultados en tiempo real */}
      <View style={styles4.preview}>
        {resultados.map((r) => (
          <Text key={r} style={styles4.previewTexto}>{r}</Text>
        ))}
      </View>
    </SafeAreaView>
  )
}

const styles4 = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff8e1', padding: 16 },
  titulo: { fontSize: 18, fontWeight: '700', color: '#e65100', marginBottom: 20 },
  etiqueta: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 4 },
  campo: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cfd8dc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 14,
    color: '#1a1a1a',
  },
  preview: {
    marginTop: 8,
    backgroundColor: '#1a1a2e',
    borderRadius: 8,
    padding: 12,
  },
  previewTexto: {
    fontFamily: 'monospace',
    fontSize: 13,
    color: '#ffb74d',
    marginBottom: 4,
  },
})
