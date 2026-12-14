// app/index.tsx
import { StyleSheet, Text, View } from 'react-native'
import { Paso1 } from '../components/Paso1'
import { Paso2 } from '@/components/Paso2'
import { Paso3 } from '@/components/paso3'
import { Paso4 } from '@/components/paso4'
import { Paso5 } from '@/components/paso5'
import { Paso6 } from '@/components/paso6'
import { Paso1mp } from '@/components/Paso1_mp'
import { Paso1Repasomp } from '@/components/Paso1Repaso_mp'
import { Paso2mp } from '@/components/Paso2_mp'
import { Paso3mp } from '@/components/paso3_mp'
import { Paso4mp } from '@/components/paso4_mp'
import { Paso5mp } from '@/components/paso5_mp'
import { Paso6mp } from '@/components/paso6_mp'
import { Paso4Volumenmp } from '@/components/paso4Volumen_mp'

// ┌──────────────────────────────────────────────────────────────────────┐
// │  Cambia este número y guarda (Ctrl+S) para navegar entre pasos.     │
// │  1  FlatList básica — servidores con nombre/IP/estado               │
// │  2  FlatList avanzada — separadores, vacío, refresh, paginación     │
// │  3  SectionList — servidores agrupados por datacenter               │
// │  4  TextInput tipado — campo de IP con teclado controlado           │
// │  5  Formulario con validación — agregar servidor                    │
// │  6  KeyboardAvoidingView — formulario sin tapado de teclado         │
// └──────────────────────────────────────────────────────────────────────┘
const PASO: number = 7   // 7-12 = Paso1_mp … paso6_mp, 13 = repaso mp, 14 = aforo (paso4Volumen_mp)

export default function Index() {
  switch (PASO) {
    case 1:
      return <Paso1 />
    case 2:
      return <Paso2 />
    case 3:
      return <Paso3 />
    case 4:
      return <Paso4 />
    case 5:
      return <Paso5 />
    case 6:
      return <Paso6/>
    // ── mp: transporte público ──
    case 7:
      return <Paso1mp />
    case 8:
      return <Paso2mp />
    case 9:
      return <Paso3mp />
    case 10:
      return <Paso4mp />
    case 11:
      return <Paso5mp />
    case 12:
      return <Paso6mp />
    case 13:
      return <Paso1Repasomp />
    case 14:
      return <Paso4Volumenmp />
    case 7:
      return <Paso7mp />
    case 8:
      return <Paso8mp />
    case 9:
      return <Paso9mp />
    case 10:
      return <Paso10mp />
    case 11:
      return <Paso11mp />
    case 12:
      return <Paso12mp />
    default:
      return (
        <View style={styles.centrado}>
          <Text>Paso {PASO}: crea la pantalla primero</Text>
        </View>
      )
  }
}

const styles = StyleSheet.create({
  centrado: { flex: 1, justifyContent: 'center', alignItems: 'center' },
})

// Los componentes Paso1…Paso6 se añaden en cada sección del tutorial.