import { useConexionSimulada } from "@/hooks/useConexionSimulada"
import { StyleSheet, Text, View, Pressable } from 'react-native'

interface PropsTarjeta {
  nombre: string
  hook: ReturnType<typeof useConexionSimulada>
}

// Un solo objeto por estado (color + textos) para no repetir tres Record separados
const infoEstado: Record<string, { color: string; etiqueta: string; boton: string }> = {
  desconectado: { color: '#757575', etiqueta: 'SIN SEÑAL GPS',     boton: 'Ubicar unidad' },
  conectando:   { color: '#1565c0', etiqueta: 'BUSCANDO GPS',      boton: 'Ubicando…' },
  conectado:    { color: '#2e7d32', etiqueta: 'EN RUTA',           boton: 'Actualizar ubicación' },
  error:        { color: '#c62828', etiqueta: 'FUERA DE SERVICIO', boton: 'Reintentar' },
}

export function TarjetaUnidad({ nombre, hook }: PropsTarjeta) {
  const { estado, intentos, latencia, reconectar, reiniciar } = hook
  const info = infoEstado[estado]

  return (
    <View style={[styles.tarjeta, { borderColor: info.color }]}>
      <View style={styles.fila}>
        <Text style={styles.nombreUnidad}>{nombre}</Text>
        <Text style={[styles.etiqueta, { color: info.color, borderColor: info.color }]}>
          {info.etiqueta}
        </Text>
      </View>

      <Text style={styles.detalle}>
        Intentos de ubicación: {intentos}
        {latencia !== null ? `  ·  Llega en: ${Math.ceil(latencia / 20)} min` : ''}
      </Text>

      <View style={[styles.fila, { gap: 8, marginTop: 8 }]}>
        <Pressable
          style={({ pressed }) => [
            styles.boton,
            styles.botonActivo,
            estado === 'conectando' && styles.botonDeshabilitado,
            pressed && { opacity: 0.75 },
          ]}
          onPress={reconectar}
          disabled={estado === 'conectando'}
        >
          <Text style={styles.textoBoton}>{info.boton}</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.botonSecundario, pressed && { opacity: 0.75 }]}
          onPress={reiniciar}
        >
          <Text style={styles.textoSecundario}>Reiniciar</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  tarjeta: {
    width: '100%',
    padding: 16,
    borderRadius: 10,
    borderWidth: 2,
    backgroundColor: '#fff8e1',
    gap: 6,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiqueta: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    fontSize: 12,
    fontWeight: '700',
  },
  nombreUnidad: {
    fontSize: 15,
    fontWeight: '600',
  },
  detalle: {
    fontSize: 13,
    color: '#666',
  },
  boton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botonActivo: {
    backgroundColor: '#e65100',
  },
  botonDeshabilitado: {
    backgroundColor: '#ffcc80',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  botonSecundario: {
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e65100',
    justifyContent: 'center',
  },
  textoSecundario: {
    color: '#e65100',
    fontSize: 13,
  },
})
