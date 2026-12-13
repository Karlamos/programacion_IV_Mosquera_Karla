import { useMemo, useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';


interface Pasaje {
  tipo: string;
  tarifa: number;
  cantidad: number;
}


// Arreglo de pasajes que se pueden agregar, uno por cada clic
const pasajesExtra: Pasaje[] = [
  { tipo: 'Tercera edad', tarifa: 0.17, cantidad: 1 },
  { tipo: 'Discapacidad', tarifa: 0.17, cantidad: 1 },
  { tipo: 'Metro integrado', tarifa: 0.45, cantidad: 1 },
];


export function Paso6mp() {
  const [pasajes, setPasajes] = useState<Pasaje[]>([
    { tipo: 'General', tarifa: 0.35, cantidad: 2 },
    { tipo: 'Estudiante', tarifa: 0.17, cantidad: 3 },
    { tipo: 'Niño', tarifa: 0.17, cantidad: 1 },
  ]);


  const [contador, setContador] = useState<number>(0);


  // Memoriza el cálculo del total recaudado
  const total = useMemo(() => {
    console.log('Calculando recaudación...');


    return pasajes.reduce(
      (acumulado, pasaje) =>
        acumulado + pasaje.tarifa * pasaje.cantidad,
      0
    );
  }, [pasajes]);


  function agregarPasaje() {
    setPasajes((actuales) => {
      const siguiente = pasajesExtra[(actuales.length - 3) % pasajesExtra.length];
      return [...actuales, siguiente];
    });
  }


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Boletería Trolebús
      </Text>


      <Text>Tipos de pasaje vendidos: {pasajes.length}</Text>


      <Text style={styles.total}>
        Recaudación: ${total.toFixed(2)}
      </Text>


      <Button
        title="Pasajeros que entran al andén"
        onPress={() => setContador((c) => c + 1)}
      />


      <Text>Pasajeros en andén: {contador}</Text>


      <Button
        title="Vender otro tipo de pasaje"
        onPress={agregarPasaje}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
