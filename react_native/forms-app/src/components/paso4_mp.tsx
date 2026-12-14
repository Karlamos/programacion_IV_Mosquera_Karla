// components/paso4_mp.tsx — TextInput tipado: registro de unidad en ruta
import { ComponentRef, useRef, useState } from 'react'
import { SafeAreaView, TextInput, Text, View, Pressable, StyleSheet } from 'react-native'

export function Paso4mp() {
  const [unidad, setUnidad] = useState('')
  const [placa, setPlaca] = useState('')
  const [ruta, setRuta] = useState('')
  const [pin, setPin] = useState('')
  const [mostrarPin, setMostrarPin] = useState(false)

  const refPlaca = useRef<ComponentRef<typeof TextInput>>(null)
  const refRuta = useRef<ComponentRef<typeof TextInput>>(null)
  const refPin = useRef<ComponentRef<typeof TextInput>>(null)

  return (
    <SafeAreaView style={styles4.contenedor}>
      <Text style={styles4.titulo}>Inicio de jornada del conductor</Text>

      {/* Unidad */}
      <Text style={styles4.etiqueta}>Código de la unidad</Text>
      <TextInput
        style={styles4.campo}
        value={unidad}
        onChangeText={setUnidad}
        placeholder="ej. Trole-04"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={() => refPlaca.current?.focus()}
      />

      {/* Placa */}
      <Text style={styles4.etiqueta}>Placa</Text>
      <TextInput
        ref={refPlaca}
        style={styles4.campo}
        value={placa}
        onChangeText={(v) => setPlaca(v.toUpperCase())}
        placeholder="PQA-1234"
        autoCapitalize="characters"
        returnKeyType="next"
        onSubmitEditing={() => refRuta.current?.focus()}
      />

      {/* Ruta */}
      <Text style={styles4.etiqueta}>Número de ruta</Text>
      <TextInput
        ref={refRuta}
        style={styles4.campo}
        value={ruta}
        onChangeText={setRuta}
        placeholder="14"
        keyboardType="number-pad"
        returnKeyType="next"
        onSubmitEditing={() => refPin.current?.focus()}
      />

      {/* PIN del conductor */}
      <Text style={styles4.etiqueta}>PIN del conductor</Text>
      <View style={styles4.campoConIcono}>
        <TextInput
          ref={refPin}
          style={[styles4.campo, { flex: 1, marginBottom: 0 }]}
          value={pin}
          onChangeText={setPin}
          placeholder="••••"
          secureTextEntry={!mostrarPin}
          keyboardType="number-pad"
          returnKeyType="done"
        />
        <Pressable
          onPress={() => setMostrarPin((v) => !v)}
          style={styles4.togglePass}
        >
          <Text style={styles4.togglePassTexto}>
            {mostrarPin ? 'Ocultar' : 'Ver'}
          </Text>
        </Pressable>
      </View>

      {/* Vista previa */}
      <View style={styles4.preview}>
        <Text style={styles4.previewTexto}>
          Unidad {unidad || '<unidad>'} · {placa || '<placa>'} · Ruta {ruta || '<n°>'}
        </Text>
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
  campoConIcono: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  togglePass: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#ffe0b2',
    borderRadius: 8,
  },
  togglePassTexto: { fontSize: 13, color: '#e65100', fontWeight: '600' },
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
  },
})
