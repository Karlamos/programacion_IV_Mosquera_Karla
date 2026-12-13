let memoriaDroide = 1024;
let memoriaDroideMax = 2048;

while (memoriaDroide < memoriaDroideMax) {
    console.log(`Capacidad de la ruta: ${memoriaDroide}`);
    memoriaDroide += 256;
}

let intentosValidacion = 0;
let validacionesAprobadas = 0;

while (intentosValidacion < 10) {
    intentosValidacion++;
    let acierto = Math.random() < 0.5;
    if (acierto) {
        validacionesAprobadas++;
        console.log(`Validación ${intentosValidacion}: ¡Aprobada! Total aprobadas: ${validacionesAprobadas}`);
    } else {
        console.log(`Validación ${intentosValidacion}: Rechazada. Total aprobadas: ${validacionesAprobadas}`);
    }
}

let guerras = 0;
do {
    guerras++;
    console.log(`Inspección número: ${guerras}`);
} while (guerras < 5);

interface Unidad {
    nombre: string;
    tipo: string;
    velocidad: number;
}

const unidadesRevisadas: Unidad[] = [
    { nombre: "Trolebus 01", tipo: "Electrico", velocidad: 1050 },
    { nombre: "Ecovia 02", tipo: "Articulado", velocidad: 1200 },
    { nombre: "Metro L1", tipo: "Subterraneo", velocidad: 900 },
    { nombre: "Alimentador 03", tipo: "Urbano", velocidad: 800 },
];

let indice = 0;
while (indice < unidadesRevisadas.length) {
    const unidad = unidadesRevisadas[indice];
    if (unidad?.tipo === "Electrico") {
        indice++;
        continue;
    }
    if (unidad?.velocidad < 1000) {
        break;
    }
    console.log(`Unidad: ${unidad.nombre}, Tipo: ${unidad.tipo}, Velocidad: ${unidad.velocidad}`);
    indice++;
}