// app/paso3Suma_mp.tsx — useRef: suma de pasajeros que suben en dos paradas
import { useRef, useState, useEffect, ComponentRef } from 'react'
import { StyleSheet, Text, TextInput, View, Pressable } from 'react-native'

// Arreglo de paradas: cada una tiene su campo, su ref y su valor
const PARADAS = ['El Recreo', 'La Marín'] as const

export function Paso3Sumamp() {
  // ── Uso 1: referencias a los TextInput para foco programático ───────
  const refs = [
    useRef<ComponentRef<typeof TextInput>>(null),
    useRef<ComponentRef<typeof TextInput>>(null),
  ]

  // Se guardan como texto (el TextInput solo maneja string) y se convierten al sumar
  const [valores, setValores] = useState<string[]>(['', ''])

  // Foco automático al montar la pantalla
  useEffect(() => {
    refs[0].current?.focus()
  }, [])

  // ── Uso 2: contador de cálculos silencioso (sin re-render) ───────────
  const calculosRef = useRef<number>(0)
  const [resultado, setResultado] = useState<string>('—')

  function actualizar(indice: number, texto: string) {
    setValores((prev) => prev.map((v, i) => (i === indice ? texto : v)))
  }

  function sumarPasajeros() {
    calculosRef.current += 1   // muta sin re-render
    const total = valores.reduce((suma, v) => suma + (parseInt(v, 10) || 0), 0)
    setResultado(`${total} pasajeros — cálculo #${calculosRef.current}`)
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Pasajeros que suben</Text>

      <View style={styles.formulario}>
        {PARADAS.map((parada, i) => (
          <View key={parada} style={{ gap: 6 }}>
            <Text style={styles.etiqueta}>Parada {parada}</Text>
            <TextInput
              ref={refs[i]}
              style={styles.input}
              value={valores[i]}
              onChangeText={(t) => actualizar(i, t)}
              placeholder="ej. 25"
              placeholderTextColor="#aaa"
              keyboardType="number-pad"
              returnKeyType={i < PARADAS.length - 1 ? 'next' : 'done'}
              onSubmitEditing={() =>
                i < PARADAS.length - 1 ? refs[i + 1].current?.focus() : sumarPasajeros()
              }
            />
          </View>
        ))}
      </View>

      <Pressable
        style={({ pressed }) => [styles.boton, pressed && { opacity: 0.75 }]}
        onPress={sumarPasajeros}
      >
        <Text style={styles.textoBoton}>SUMAR PASAJEROS</Text>
      </Pressable>

      <Text style={styles.detalle}>Resultado: {resultado}</Text>
      <Text style={styles.detalle}>
        (el contador de cálculos no causa re-renders)
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff8e1',
    gap: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  formulario: {
    width: '100%',
    gap: 12,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cfd8dc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1a1a1a',
  },
  boton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#e65100',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  detalle: {
    fontSize: 13,
    color: '#666',
  },
})
