package com.ute.components.ui.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.KeyboardOptions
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

// Ejercicio básico: ciclo for + condicional sobre el valor de un TextField
// Frecuencia: sale un trolebús cada 5 minutos desde la terminal
@Composable
fun EjercicioBasicoTextFieldConteoMp() {
    var minutosTexto by remember { mutableStateOf("") }
    val minutos = minutosTexto.toIntOrNull() ?: 0

    // El ciclo recorre 1..minutos y en cada minuto revisa si toca una salida.
    // Las horas de salida se guardan en un arreglo para mostrarlas después.
    val salidas = mutableListOf<Int>()
    var minutosSinSalida = 0
    for (minuto in 1..minutos) {
        if (minuto % 5 == 0) salidas.add(minuto) else minutosSinSalida++
    }

    Column(
        modifier = Modifier.fillMaxWidth().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("Salidas desde la terminal", style = MaterialTheme.typography.titleMedium)

        OutlinedTextField(
            value = minutosTexto,
            onValueChange = { minutosTexto = it },
            label = { Text("Minutos de servicio") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        // Condicional: si el usuario no escribió un número válido o positivo,
        // mostramos un mensaje en vez del conteo
        if (minutos <= 0) {
            Text(
                text  = "Escribe un número de minutos mayor a 0",
                color = MaterialTheme.colorScheme.error
            )
        } else {
            Text("En $minutos min salen ${salidas.size} trolebuses ($minutosSinSalida min sin salida)")
            if (salidas.isNotEmpty()) {
                Text(
                    "Minutos de salida: ${salidas.take(12).joinToString(", ")}${if (salidas.size > 12) "…" else ""}",
                    style = MaterialTheme.typography.bodySmall
                )
            }
        }
    }
}
