import {
  useState,
  useCallback,
  memo,
} from 'react';


import {
  View,
  Text,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';


interface Parada {
  id: number;
  nombre: string;
  minutosDesdeTerminal: number;
}


interface ParadaItemProps {
  parada: Parada;
  onEliminar: (id: number) => void;
}


// Paradas disponibles para ir agregando a la ruta
const paradasDisponibles: Omit<Parada, 'id'>[] = [
  { nombre: 'La Marín', minutosDesdeTerminal: 25 },
  { nombre: 'El Ejido', minutosDesdeTerminal: 32 },
  { nombre: 'La Y', minutosDesdeTerminal: 45 },
  { nombre: 'Carcelén', minutosDesdeTerminal: 60 },
];


// Componente memorizado
const ParadaItem = memo(
  ({ parada, onEliminar }: ParadaItemProps) => {
    console.log('Renderizando:', parada.nombre);


    return (
      <View style={styles.parada}>
        <Text>
          {parada.nombre} - {parada.minutosDesdeTerminal} min
        </Text>


        <Button
          title="Quitar parada"
          onPress={() => onEliminar(parada.id)}
        />
      </View>
    );
  }
);


export function Paso7mp() {
  const [paradas, setParadas] = useState<Parada[]>([
    { id: 1, nombre: 'Quitumbe', minutosDesdeTerminal: 0 },
    { id: 2, nombre: 'El Recreo', minutosDesdeTerminal: 15 },
  ]);


  const [contador, setContador] = useState(0);


  // Función memorizada para eliminar paradas
  const eliminarParada = useCallback((id: number) => {
    setParadas((actuales) =>
      actuales.filter((parada) => parada.id !== id)
    );
  }, []);


  // Función memorizada para agregar la siguiente parada del arreglo
  const agregarParada = useCallback(() => {
    setParadas((actuales) => {
      const siguiente = paradasDisponibles[actuales.length % paradasDisponibles.length];
      return [...actuales, { id: Date.now(), ...siguiente }];
    });
  }, []);


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Ruta Trolebús Sur - Norte
      </Text>


      <Text>Vueltas completadas: {contador}</Text>


      <Button
        title="Registrar vuelta"
        onPress={() => setContador((c) => c + 1)}
      />


      <Button
        title="Agregar parada"
        onPress={agregarParada}
      />


      <FlatList
        data={paradas}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ParadaItem
            parada={item}
            onEliminar={eliminarParada}
          />
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
    gap: 12,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  parada: {
    padding: 12,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    gap: 8,
  },
});
