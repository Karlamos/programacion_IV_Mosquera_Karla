import {
  View,
  Text,
  Button,
  StyleSheet,
} from 'react-native';


import {
  UsuarioProvider,
  useUsuario,
} from '../context/UsuarioContext';


// Arreglo de turnos: cada botón rota al siguiente conductor/cargo
// en vez de escribir un nombre fijo en cada botón
const conductores: string[] = ['Carlos Pérez', 'María López', 'Luis Andrade'];
const cargos: string[] = ['Conductor de Trolebús', 'Conductor de Ecovía', 'Supervisor de Ruta'];

function siguiente(lista: string[], actual: string): string {
  const indice = lista.indexOf(actual);
  return lista[(indice + 1) % lista.length];
}


// Componente que consume el contexto
function PerfilOperador() {
  const { usuario, setUsuario, cargo, setCargo } = useUsuario();


  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        Operador: {usuario}
      </Text>


      <Button
        title="Cambiar operador"
        onPress={() => setUsuario(siguiente(conductores, usuario))}
      />

      <Text style={styles.texto}>
        Cargo: {cargo}
      </Text>


      <Button
        title="Cambiar cargo"
        onPress={() => setCargo(siguiente(cargos, cargo))}
      />
    </View>
  );
}


// Componente principal
export function Paso5mp() {
  return (
    <UsuarioProvider>
      <PerfilOperador />
    </UsuarioProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  texto: {
    fontSize: 24,
    marginBottom: 20,
  },
});
