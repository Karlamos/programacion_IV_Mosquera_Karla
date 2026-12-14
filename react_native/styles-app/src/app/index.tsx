// app/index.tsx
import { Paso1 } from '@/components/paso1'
import { Paso1Simpson } from '@/components/paso1Simpson'
import { Paso2 } from '@/components/paso2'
import { Paso3 } from '@/components/paso3'
import { Paso4 } from '@/components/paso4'
import { Paso5 } from '@/components/paso5'
import { Paso6 } from '@/components/paso6'
import { Paso1mp } from '@/components/paso1_mp'
import { Paso2mp } from '@/components/paso2_mp'
import { Paso3mp } from '@/components/paso3_mp'
import { Paso4mp } from '@/components/paso4_mp'
import { Paso5mp } from '@/components/paso5_mp'
import { Paso6mp } from '@/components/paso6_mp'
import { Text, View, StyleSheet } from 'react-native'

// ┌──────────────────────────────────────────────────────────────────┐
// │  Cambia este número y guarda (Ctrl+S) para navegar entre pasos. │
// │  1  Paso 1  Flexbox — flexDirection, justify, align, gap        │
// │  2  Paso 2  Unidades dp y la excepción del '%'                  │
// │  3  Paso 3  Dimensions vs useWindowDimensions — grid responsivo │
// │  4  Paso 4  Platform.OS y Platform.select — sombras             │
// │  5  Paso 5  useColorScheme — tema claro/oscuro                  │
// │  6  Paso 6  SafeAreaView y useSafeAreaInsets                    │
// │  7  Paso 7  Dashboard responsivo combinado                      │
// └──────────────────────────────────────────────────────────────────┘
const PASO: number = 8   // 8-13 = paso1_mp … paso6_mp


export default function Index() {
  switch (PASO) {
    case 1:
      return <Paso1 />
    case 2:
      return <Paso1Simpson />
    case 3:
      return <Paso2 />
    case 4:
      return <Paso3 />
    case 5:
      return <Paso4 />
    case 6:
      return <Paso5 />
    case 7:
      return <Paso6 />
    // ── mp: transporte público ──
    case 8:
      return <Paso1mp />
    case 9:
      return <Paso2mp />
    case 10:
      return <Paso3mp />
    case 11:
      return <Paso4mp />
    case 12:
      return <Paso5mp />
    case 13:
      return <Paso6mp />
    default:
      return (
        <View style={estilos.centrado}>
          <Text>Paso {PASO}: crea la pantalla primero</Text>
        </View>
      )
  }
}

const estilos = StyleSheet.create({
  centrado: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titulo:   { fontSize: 18, fontWeight: '600' },
})