package com.ute.components.ui.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp

// Arreglo de tipos de pasajero: posición 0 = tipo 1, posición 1 = tipo 2, ...
// Se usa para la etiqueta del campo y para el mensaje de error, así no se repite el texto
private val tiposPasajero = arrayOf("General", "Estudiante", "Tercera edad / Discapacidad")

// Función independiente que calcula y devuelve el valor final a pagar por los pasajes
fun calcularPasaje(
    tarifaP: String,
    viajesP: String,
    tipoPasajeroP: String
): Double {
    val tarifa = tarifaP.toDoubleOrNull() ?: 0.0
    val viajes = viajesP.toIntOrNull() ?: 0
    val tipoPasajero = tipoPasajeroP.toIntOrNull() ?: 0

    val porcentajeBase = when (tipoPasajero) {
        1 -> 0.0     // General
        2 -> 0.50    // Estudiante: medio pasaje
        3 -> 0.50    // Tercera edad / Discapacidad: medio pasaje
        else -> 0.0
    }

    val subtotal = tarifa * viajes
    // Descuento extra por viajero frecuente (más de 40 viajes en el mes)
    val porcentajeExtra = if (viajes > 40) 0.05 else 0.0
    val descuentoTotal = subtotal * (porcentajeBase + porcentajeExtra)

    return subtotal - descuentoTotal
}

// Función auxiliar para validar entradas y armar el resumen a mostrar en pantalla
private fun generarResumenPasaje(
    tarifaP: String,
    viajesP: String,
    tipoPasajeroP: String
): String {
    val tarifa = tarifaP.toDoubleOrNull()
    val viajes = viajesP.toIntOrNull()
    val tipoPasajero = tipoPasajeroP.toIntOrNull()

    if (tarifa == null || tarifa <= 0.0) {
        return "Error: ingrese una tarifa válida mayor que 0."
    }
    if (viajes == null || viajes <= 0) {
        return "Error: ingrese una cantidad de viajes entera mayor que 0."
    }
    if (tipoPasajero == null || tipoPasajero !in 1..tiposPasajero.size) {
        return "Error: el tipo de pasajero debe ser ${opcionesPasajero()}."
    }

    val subtotal = tarifa * viajes
    val totalFinal = calcularPasaje(tarifaP, viajesP, tipoPasajeroP)
    val descuentoAplicado = subtotal - totalFinal

    return """
        Pasajero: ${tiposPasajero[tipoPasajero - 1]}
        Subtotal: $%.2f
        Descuento aplicado: $%.2f
        Total a pagar en la tarjeta: $%.2f
    """.trimIndent().format(subtotal, descuentoAplicado, totalFinal)
}

// "1=General, 2=Estudiante, 3=Tercera edad / Discapacidad" generado desde el arreglo
private fun opcionesPasajero(): String =
    tiposPasajero.mapIndexed { i, tipo -> "${i + 1}=$tipo" }.joinToString(", ")

// COMPOSABLE PARA INGRESAR LOS DATOS Y MOSTRAR EL RESULTADO
@Composable
fun EjercicioCalculadoraPasajeMp() {
    var tarifaP by remember { mutableStateOf("0.35") }
    var viajesP by remember { mutableStateOf("") }
    var tipoPasajeroP by remember { mutableStateOf("") }
    var resultadoTexto by remember { mutableStateOf<String?>(null) }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = "Calculadora de pasajes del mes",
            style = MaterialTheme.typography.titleMedium
        )

        OutlinedTextField(
            value = tarifaP,
            onValueChange = { tarifaP = it },
            label = { Text("Tarifa por viaje") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = viajesP,
            onValueChange = { viajesP = it },
            label = { Text("Cantidad de viajes") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = tipoPasajeroP,
            onValueChange = { tipoPasajeroP = it },
            label = { Text("Tipo de pasajero (${opcionesPasajero()})") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        Button(
            onClick = {
                resultadoTexto = generarResumenPasaje(tarifaP, viajesP, tipoPasajeroP)
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Calcular pasajes")
        }

        resultadoTexto?.let { texto ->
            Text(
                text = texto,
                style = MaterialTheme.typography.bodyLarge
            )
        }
    }
}
