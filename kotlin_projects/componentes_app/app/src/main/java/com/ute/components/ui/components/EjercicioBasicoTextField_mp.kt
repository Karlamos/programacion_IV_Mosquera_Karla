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

// Ejercicio básico: tiempo de viaje de dos tramos con condicional
// Si el viaje completo tarda 45 minutos o menos, la unidad llegó a tiempo
@Composable
fun EjercicioBasicoTextFieldMp() {
    var tramo1 by remember { mutableStateOf("") }
    var tramo2 by remember { mutableStateOf("") }

    // toDoubleOrNull() evita que la app truene si el campo está vacío o
    // tiene texto no numérico — devuelve null y usamos 0.0 como respaldo
    val t1 = tramo1.toDoubleOrNull() ?: 0.0
    val t2 = tramo2.toDoubleOrNull() ?: 0.0
    val total = t1 + t2

    Column(
        modifier = Modifier.fillMaxWidth().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("Tiempo de viaje Quitumbe → La Y", style = MaterialTheme.typography.titleMedium)

        OutlinedTextField(
            value = tramo1,
            onValueChange = { tramo1 = it },
            label = { Text("Tramo 1: Quitumbe → El Recreo (min)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )
        OutlinedTextField(
            value = tramo2,
            onValueChange = { tramo2 = it },
            label = { Text("Tramo 2: El Recreo → La Y (min)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        Text("Tiempo total: %.1f min".format(total))

        // Condicional simple: el texto y el color dependen del valor calculado
        Text(
            text  = if (total <= 45.0) "A tiempo ✓" else "Con retraso ✗",
            color = if (total <= 45.0) MaterialTheme.colorScheme.primary
            else MaterialTheme.colorScheme.error
        )
    }
}
