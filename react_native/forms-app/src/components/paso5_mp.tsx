// components/paso5_mp.tsx — Formulario con validación: agregar unidad a la flota
import { useState } from 'react'
import { Alert, ScrollView, View, Text, StyleSheet, SafeAreaView, TextInput, Pressable, KeyboardTypeOptions } from 'react-native'

// Placa de Ecuador: 3 letras, guion, 3 o 4 números (ej. PQA-1234)
const REGEX_PLACA = /^[A-Z]{3}-\d{3,4}$/

type CamposFormulario = {
  nombre: string
  placa: string
  capacidad: string
}

type ErroresFormulario = Record<keyof CamposFormulario, string | null>

const CAMPOS_VACIOS: CamposFormulario = { nombre: '', placa: '', capacidad: '80' }
const SIN_ERRORES: ErroresFormulario = { nombre: null, placa: null, capacidad: null }

// Arreglo de configuración: un elemento por campo.
// Así el JSX no repite tres bloques TextInput casi iguales.
const CONFIG_CAMPOS: {
  clave: keyof CamposFormulario
  etiqueta: string
  placeholder: string
  teclado: KeyboardTypeOptions
}[] = [
  { clave: 'nombre',    etiqueta: 'Código de la unidad *', placeholder: 'ej. Trole-04', teclado: 'default' },
  { clave: 'placa',     etiqueta: 'Placa *',               placeholder: 'PQA-1234',     teclado: 'default' },
  { clave: 'capacidad', etiqueta: 'Capacidad (pasajeros) *', placeholder: '80',         teclado: 'number-pad' },
]

function validar(campos: CamposFormulario): ErroresFormulario {
  const errores: ErroresFormulario = { ...SIN_ERRORES }

  // Código: obligatorio, al menos 2 caracteres, sin espacios
  if (campos.nombre.trim().length === 0) {
    errores.nombre = 'El código es obligatorio'
  } else if (campos.nombre.trim().length < 2) {
    errores.nombre = 'El código debe tener al menos 2 caracteres'
  } else if (/\s/.test(campos.nombre)) {
    errores.nombre = 'El código no puede contener espacios'
  }

  // Placa: formato ecuatoriano
  if (campos.placa.trim().length === 0) {
    errores.placa = 'La placa es obligatoria'
  } else if (!REGEX_PLACA.test(campos.placa.trim().toUpperCase())) {
    errores.placa = 'Formato inválido (ej. PQA-1234)'
  }

  // Capacidad: número entre 1 y 300
  const numeroCapacidad = Number(campos.capacidad)
  if (campos.capacidad.trim().length === 0) {
    errores.capacidad = 'La capacidad es obligatoria'
  } else if (!Number.isInteger(numeroCapacidad) || numeroCapacidad < 1 || numeroCapacidad > 300) {
    errores.capacidad = 'Capacidad inválida (1 – 300)'
  }

  return errores
}

function hayErrores(errores: ErroresFormulario): boolean {
  return Object.values(errores).some((e) => e !== null)
}

function CampoConError({
  etiqueta,
  children,
  error,
}: {
  etiqueta: string
  children: React.ReactNode
  error: string | null
}) {
  return (
    <View style={styles5.campoWrapper}>
      <Text style={styles5.etiqueta}>{etiqueta}</Text>
      {children}
      {error !== null && <Text style={styles5.textoError}>{error}</Text>}
    </View>
  )
}

export function Paso5mp() {
  const [campos, setCampos] = useState<CamposFormulario>(CAMPOS_VACIOS)
  const [errores, setErrores] = useState<ErroresFormulario>(SIN_ERRORES)
  const [enviado, setEnviado] = useState(false)
  // Arreglo de unidades ya registradas en esta sesión
  const [registradas, setRegistradas] = useState<string[]>([])

  function actualizarCampo(campo: keyof CamposFormulario, valor: string) {
    setCampos((prev) => ({ ...prev, [campo]: valor }))
    // Borra el error del campo mientras el usuario escribe
    if (errores[campo] !== null) {
      setErrores((prev) => ({ ...prev, [campo]: null }))
    }
  }

  function onSubmit() {
    const nuevosErrores = validar(campos)
    setErrores(nuevosErrores)
    if (hayErrores(nuevosErrores)) return

    setEnviado(true)
    setRegistradas((prev) => [...prev, campos.nombre])
    Alert.alert(
      'Unidad agregada',
      `${campos.nombre} · ${campos.placa.toUpperCase()} · ${campos.capacidad} pasajeros`,
      [
        {
          text: 'Agregar otra',
          onPress: () => {
            setCampos(CAMPOS_VACIOS)
            setErrores(SIN_ERRORES)
            setEnviado(false)
          },
        },
      ]
    )
  }

  return (
    <SafeAreaView style={styles5.contenedor}>
      <ScrollView
        contentContainerStyle={styles5.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles5.titulo}>Agregar unidad a la flota</Text>
        <Text style={styles5.subtitulo}>
          Los campos marcados con * son obligatorios
        </Text>

        {CONFIG_CAMPOS.map((c, i) => (
          <CampoConError key={c.clave} etiqueta={c.etiqueta} error={errores[c.clave]}>
            <TextInput
              style={[
                styles5.campo,
                errores[c.clave] !== null && styles5.campoError,
              ]}
              value={campos[c.clave]}
              onChangeText={(v) => actualizarCampo(c.clave, v)}
              placeholder={c.placeholder}
              keyboardType={c.teclado}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType={i === CONFIG_CAMPOS.length - 1 ? 'done' : 'next'}
              onSubmitEditing={i === CONFIG_CAMPOS.length - 1 ? onSubmit : undefined}
            />
          </CampoConError>
        ))}

        <Pressable
          style={({ pressed }) => [
            styles5.botonEnviar,
            pressed && styles5.botonEnviarPresionado,
            enviado && styles5.botonEnviarExito,
          ]}
          onPress={onSubmit}
        >
          <Text style={styles5.textoBoton}>
            {enviado ? '✓ Registrada' : 'Agregar unidad'}
          </Text>
        </Pressable>

        {registradas.length > 0 && (
          <Text style={styles5.subtitulo}>
            Registradas hoy: {registradas.join(', ')}
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles5 = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff8e1' },
  scroll: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 20, fontWeight: '700', color: '#e65100', marginBottom: 4 },
  subtitulo: { fontSize: 12, color: '#888', marginBottom: 20, marginTop: 8 },
  campoWrapper: { marginBottom: 16 },
  etiqueta: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 4 },
  campo: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cfd8dc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1a1a1a',
  },
  campoError: {
    borderColor: '#e53935',
    backgroundColor: '#fff8f8',
  },
  textoError: {
    fontSize: 12,
    color: '#e53935',
    marginTop: 4,
  },
  botonEnviar: {
    backgroundColor: '#e65100',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  botonEnviarPresionado: { backgroundColor: '#bf360c' },
  botonEnviarExito: { backgroundColor: '#2e7d32' },
  textoBoton: { color: '#fff', fontWeight: '700', fontSize: 16 },
})
