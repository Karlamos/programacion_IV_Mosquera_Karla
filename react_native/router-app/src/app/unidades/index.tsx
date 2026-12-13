// app/unidades/index.tsx
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Link, router } from 'expo-router'

interface Unidad {
  id: string
  codigo: string
  placa: string
  estado: 'en ruta' | 'retrasada' | 'averiada'
}

const UNIDADES: Unidad[] = [
  { id: '1', codigo: 'Trole-01', placa: 'PQA-1001', estado: 'en ruta'   },
  { id: '2', codigo: 'Eco-07',   placa: 'PQB-2007', estado: 'en ruta'   },
  { id: '3', codigo: 'Alim-12',  placa: 'PQC-3012', estado: 'retrasada' },
  { id: '4', codigo: 'Bus-25',   placa: 'PQD-4025', estado: 'averiada'  },
  { id: '5', codigo: 'Metro-03', placa: 'MET-0003', estado: 'en ruta'   },
]

const COLOR_ESTADO: Record<Unidad['estado'], string> = {
  'en ruta':   '#2e7d32',
  'retrasada': '#e65100',
  'averiada':  '#c62828',
}

export default function ListaUnidades() {
  return (
    <View style={styles.contenedor}>
      <FlatList
        data={UNIDADES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.tarjeta, pressed && styles.tarjetaPresionada]}
            onPress={() => router.push(`/unidades/${item.id}`)}
          >
            <View style={styles.fila}>
              <Text style={styles.nombre}>{item.codigo}</Text>
              <View style={[styles.badge, { backgroundColor: COLOR_ESTADO[item.estado] }]}>
                <Text style={styles.badgeTexto}>{item.estado.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.placa}>{item.placa}</Text>
          </Pressable>
        )}
      />

      {/* Alternativa declarativa — un Link que lleva a la primera unidad */}
      <Link href="/unidades/1" style={styles.enlaceDirecto}>
        Ir directo a Trole-01 (Link declarativo)
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#fff8e1' },
  lista:      { padding: 16, gap: 10 },
  tarjeta: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 16,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  tarjetaPresionada: { backgroundColor: '#ffe0b2' },
  fila:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nombre:     { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  placa:      { fontSize: 13, color: '#e65100', fontFamily: 'monospace' },
  badge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeTexto:      { color: '#fff', fontSize: 11, fontWeight: '700' },
  enlaceDirecto: {
    textAlign: 'center',
    padding: 12,
    color: '#e65100',
    fontSize: 14,
  },
})
