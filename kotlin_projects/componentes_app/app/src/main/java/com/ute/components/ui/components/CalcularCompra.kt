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

// Función independiente que calcula y devuelve el valor final a pagar
fun calcularCompra(
    precioP: String,
    cantidadP: String,
    tipoClienteP: String
): Double {
    val precio = precioP.toDoubleOrNull() ?: 0.0
    val cantidad = cantidadP.toIntOrNull() ?: 0
    val tipoCliente = tipoClienteP.toIntOrNull() ?: 0

    val porcentajeBase = when (tipoCliente) {
        1 -> 0.0
        2 -> 0.05
        3 -> 0.15
        else -> 0.0
    }

    val subtotal = precio * cantidad
    val porcentajeExtra = if (subtotal > 200.0) 0.05 else 0.0
    val descuentoTotal = subtotal * (porcentajeBase + porcentajeExtra)

    return subtotal - descuentoTotal
}

// Función auxiliar para validar entradas y armar el resumen a mostrar en pantalla
private fun generarResumenCompra(
    precioP: String,
    cantidadP: String,
    tipoClienteP: String
): String {
    val precio = precioP.toDoubleOrNull()
    val cantidad = cantidadP.toIntOrNull()
    val tipoCliente = tipoClienteP.toIntOrNull()

    if (precio == null || precio <= 0.0) {
        return "Error: ingrese un precio válido mayor que 0."
    }
    if (cantidad == null || cantidad <= 0) {
        return "Error: ingrese una cantidad entera mayor que 0."
    }
    if (tipoCliente == null || tipoCliente !in 1..3) {
        return "Error: el tipo de cliente debe ser 1 (Normal), 2 (Frecuente) o 3 (VIP)."
    }

    val subtotal = precio * cantidad
    val totalFinal = calcularCompra(precioP, cantidadP, tipoClienteP)
    val descuentoAplicado = subtotal - totalFinal

    return """
        Subtotal: $%.2f
        Descuento aplicado: $%.2f
        Total final a pagar: $%.2f
    """.trimIndent().format(subtotal, descuentoAplicado, totalFinal)
}

// COMPOSABLE PARA INGRESAR LOS DATOS Y MOSTRAR EL RESULTADO
@Composable
fun EjercicioCalculadoraDescuento() {
    var precioP by remember { mutableStateOf("") }
    var cantidadP by remember { mutableStateOf("") }
    var tipoClienteP by remember { mutableStateOf("") }
    var resultadoTexto by remember { mutableStateOf<String?>(null) }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = "Calculadora de descuento en una compra",
            style = MaterialTheme.typography.titleMedium
        )

        OutlinedTextField(
            value = precioP,
            onValueChange = { precioP = it },
            label = { Text("Precio del producto") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = cantidadP,
            onValueChange = { cantidadP = it },
            label = { Text("Cantidad") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = tipoClienteP,
            onValueChange = { tipoClienteP = it },
            label = { Text("Tipo de cliente (1=Normal, 2=Frecuente, 3=VIP)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        Button(
            onClick = {
                resultadoTexto = generarResumenCompra(precioP, cantidadP, tipoClienteP)
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Calcular compra")
        }

        resultadoTexto?.let { texto ->
            Text(
                text = texto,
                style = MaterialTheme.typography.bodyLarge
            )
        }
    }
}