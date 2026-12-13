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

// Espacio mínimo por pasajero de pie en el andén (m²)
private const val M2_POR_PASAJERO = 0.5

// FUNCIÓN PARA CALCULAR EL ÁREA DEL ANDÉN (tiene forma de trapecio)
// y cuántos pasajeros caben en él
fun calcularAreaAnden(
    ladoMayor: String,
    ladoMenor: String,
    ancho: String
): String {
    val bMayor = ladoMayor.toDoubleOrNull()
    val bMenor = ladoMenor.toDoubleOrNull()
    val h = ancho.toDoubleOrNull()

    if (
        bMayor != null &&
        bMenor != null &&
        h != null &&
        bMayor > 0 &&
        bMenor > 0 &&
        h > 0
    ) {
        val area = ((bMayor + bMenor) * h) / 2
        val aforo = (area / M2_POR_PASAJERO).toInt()
        return "Área del andén: %.2f m²\nAforo máximo: %d pasajeros".format(area, aforo)
    } else {
        return "Ingrese valores numéricos mayores que cero"
    }
}

// COMPOSABLE PARA INGRESAR LOS DATOS Y MOSTRAR EL RESULTADO
@Composable
fun EjercicioTrapecioBotonMp() {
    var ladoMayor by remember { mutableStateOf("") }
    var ladoMenor by remember { mutableStateOf("") }
    var ancho by remember { mutableStateOf("") }
    var resultadoTexto by remember { mutableStateOf<String?>(null) }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("Área y aforo del andén", style = MaterialTheme.typography.titleMedium)

        OutlinedTextField(
            value = ladoMayor,
            onValueChange = { ladoMayor = it },
            label = { Text("Largo mayor del andén (m)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = ladoMenor,
            onValueChange = { ladoMenor = it },
            label = { Text("Largo menor del andén (m)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = ancho,
            onValueChange = { ancho = it },
            label = { Text("Ancho del andén (m)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        Button(
            onClick = {
                resultadoTexto = calcularAreaAnden(ladoMayor, ladoMenor, ancho)
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Calcular aforo")
        }

        resultadoTexto?.let { texto ->
            Text(
                text = texto,
                style = MaterialTheme.typography.bodyLarge
            )
        }
    }
}
