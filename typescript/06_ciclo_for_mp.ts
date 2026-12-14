for (let i = 2; i < 50; i += 5) {
    console.log(`Frecuencia de ruta: ${i}`);
}

for (let i = 50; i > 0; i -= 5) {
    console.log(`Control de unidades: ${i}`);
}

for (let i = 40; i > 0; i -= 5) {
    if (i === 20) {
        console.log("El recorrido de la unidad ha terminado");
        break;
    }
    if (i === 30) {
        console.log("El recorrido de la unidad ha sido interrumpido");
        continue;
    }
    console.log(`Frecuencia de ruta: ${i}`);
}


const estaciones: string[] = ["Quitumbe", "El Recreo", "La Marín", "El Ejido", "La Y"];
for (let i = 0; i < estaciones.length; i++) {
    console.log(`Estación ${i + 1}: ${estaciones[i]}`);
}

for (const estacion of estaciones) {
    console.log(`Parada: ${estacion}`);
}

const nombreRuta: string = "Trolebus";
for (const letra of nombreRuta) {
const personajes: string[] = ["Autobus 01", "Trolebus 05", "Metro L1", "Ecovia 02", "Alimentador 12"];
for (let i = 0; i < personajes.length; i++) {
    console.log(`Unidad: ${personajes[i]}`);
} 

for (const personaje of personajes) {
    console.log(`Unidad: ${personaje}`);
}

const cineMovie: string = "Sistema de Transporte Urbano";
for (const letra of cineMovie) {
    console.log(`Letra: ${letra}`);
}


interface Conductor {
    nombre: string;
    aniosExperiencia: number;
    tieneLicenciaProfesional: boolean;
}

const conductores: Conductor[] = [
    { nombre: "Carlos Pérez", aniosExperiencia: 12, tieneLicenciaProfesional: true },
    { nombre: "María López", aniosExperiencia: 8, tieneLicenciaProfesional: true },
    { nombre: "Luis Andrade", aniosExperiencia: 15, tieneLicenciaProfesional: true },
    { nombre: "Ana Torres", aniosExperiencia: 5, tieneLicenciaProfesional: true },
    { nombre: "Jorge Vega", aniosExperiencia: 2, tieneLicenciaProfesional: false }
];

for (const conductor of conductores) {
    console.log(`Conductor: ${conductor.nombre}, Experiencia: ${conductor.aniosExperiencia} años, Licencia profesional: ${conductor.tieneLicenciaProfesional}`);
}


interface Unidad {
    nombre: string;
    tipo: string;
    capacidad: number;
}

const unidades: Unidad[] = [
    { nombre: "Trole-01", tipo: "Trolebús", capacidad: 180 },
    { nombre: "Eco-07", tipo: "Ecovía", capacidad: 160 },
    { nombre: "Metro-03", tipo: "Metro", capacidad: 1500 },
    { nombre: "Alim-12", tipo: "Alimentador", capacidad: 90 },
    { nombre: "Bus-25", tipo: "Bus urbano", capacidad: 80 }
];

for (const unidad of unidades) {
    console.log(`Unidad: ${unidad.nombre}, Tipo: ${unidad.tipo}, Capacidad: ${unidad.capacidad}`);
}

// Arreglo extra: sumar la capacidad total de la flota con el mismo for...of
let capacidadTotal: number = 0;
for (const unidad of unidades) {
    capacidadTotal += unidad.capacidad;
}
console.log(`Capacidad total de la flota: ${capacidadTotal} pasajeros`);


const terminales: Record<string, number> = {
    "Quitumbe": 0,
    "La Y": 12,
    "Carcelén": 18
};

for (const terminal in terminales) {
    console.log(`Terminal: ${terminal}, Distancia desde el sur: ${terminales[terminal]} km`);
}

const lineas: string[] = ["Trolebús", "Ecovía", "Metro", "Corredor Sur Occidental", "Alimentadores"];

lineas.forEach((linea, index) => {
    console.log(`Línea ${index + 1}: ${linea}`);
});

// map devuelve un nuevo arreglo: lo usamos para crear los códigos de cada línea
const codigosLineas: string[] = lineas.map((linea, index) => `L${index + 1}-${linea.substring(0, 3).toUpperCase()}`);
console.log(codigosLineas);
interface Jedi {
    nombre: string;
    nivelFuerza: number;
    tieneSableLuz: boolean;
}

const jedis: Jedi[] = [
    { nombre: "Unidad 01", nivelFuerza: 90, tieneSableLuz: true },
    { nombre: "Unidad 02", nivelFuerza: 100, tieneSableLuz: true },
    { nombre: "Unidad 03", nivelFuerza: 85, tieneSableLuz: true },
    { nombre: "Unidad 04", nivelFuerza: 95, tieneSableLuz: true },
    { nombre: "Unidad 05", nivelFuerza: 80, tieneSableLuz: false }
];


for (const jedi of jedis) {
    console.log(`Unidad: ${jedi.nombre}, Capacidad: ${jedi.nivelFuerza}, Aire Acondicionado: ${jedi.tieneSableLuz}`);
}


interface Nave {
    nombre: string;
    tipo: string;
    velocidad: number;
}

const naves: Nave[] = [
    { nombre: "Trolebus", tipo: "Electrico", velocidad: 60 },
    { nombre: "Ecovia", tipo: "Articulado", velocidad: 50 },
    { nombre: "Metro", tipo: "Subterraneo", velocidad: 80 },
    { nombre: "Alimentador", tipo: "Urbano", velocidad: 45 },
    { nombre: "Buseta", tipo: "Convencional", velocidad: 55 }
];

for (const nave of naves) {
    console.log(`Vehículo: ${nave.nombre}, Tipo: ${nave.tipo}, Velocidad: ${nave.velocidad}`);
}


const planetas: Record<string, number> = {
    "Terminal Sur": 1000,
    "Estacion Central": 500,
    "Terminal Norte": 2000
};

for (const planeta in planetas) {
    console.log(`Estacion: ${planeta}, Distancia: ${planetas[planeta]}`);
}

const distancias: Record<string, number> = {
    "Terminal Sur": 1000,
    "Estacion Central": 500,
    "Terminal Norte": 2000
};

const criaturasStarWars: string[] = ["Ruta 1", "Ruta 2", "Ruta 3", "Ruta 4", "Ruta 5"];

criaturasStarWars.forEach((criatura, index) => {
    console.log(`Ruta ${index + 1}: ${criatura}`);
});

criaturasStarWars.map((criatura, index) => {
    console.log(`Ruta ${index + 1}: ${criatura}`);
});
