// app/(modals)/agregar.tsx
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { router } from 'expo-router'
import { useState } from 'react'

export default function ModalAgregarUnidad() {
  const [codigo, setCodigo] = useState('')
  const [placa,  setPlaca]  = useState('')

  function guardar() {
    if (!codigo.trim() || !placa.trim()) return
    // En una app real: persistes en el store o llamas a la API
    console.log('Nueva unidad:', { codigo, placa })
    router.back()   // cierra el modal
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.instruccion}>
        Ingresa los datos de la nueva unidad de la flota.
      </Text>

      <View style={styles.grupo}>
        <Text style={styles.etiqueta}>Código de la unidad</Text>
        <TextInput
          style={styles.input}
          value={codigo}
          onChangeText={setCodigo}
          placeholder="ej. Trole-06"
          placeholderTextColor="#a1887f"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.grupo}>
        <Text style={styles.etiqueta}>Placa</Text>
        <TextInput
          style={styles.input}
          value={placa}
          onChangeText={(v) => setPlaca(v.toUpperCase())}
          placeholder="ej. PQA-1006"
          placeholderTextColor="#a1887f"
          autoCapitalize="characters"
        />
      </View>

      <Pressable
        style={({ pressed }) => [styles.boton, pressed && styles.botonPresionado]}
        onPress={guardar}
      >
        <Text style={styles.botonTexto}>Registrar unidad</Text>
      </Pressable>

      <Pressable onPress={() => router.back()}>
        <Text style={styles.cancelar}>Cancelar</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#3e2723',
    padding: 24,
    gap: 20,
  },
  instruccion: { fontSize: 14, color: '#bcaaa4', lineHeight: 20 },
  grupo:       { gap: 6 },
  etiqueta:    { fontSize: 13, color: '#d7ccc8', fontWeight: '500' },
  input: {
    backgroundColor: '#4e342e',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#efebe9',
    fontFamily: 'monospace',
    borderWidth: 1,
    borderColor: '#6d4c41',
  },
  boton: {
    backgroundColor: '#e65100',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  botonPresionado: { backgroundColor: '#bf360c' },
  botonTexto:      { color: '#fff', fontWeight: '700', fontSize: 16 },
  cancelar:        { textAlign: 'center', color: '#a1887f', fontSize: 14, padding: 8 },
})
