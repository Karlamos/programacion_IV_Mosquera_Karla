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

// FUNCIÓN PARA CONTAR PARADAS POR ANDÉN
// En la ruta, las paradas pares abren puertas por el andén derecho
// y las impares por el andén izquierdo
fun contarParadasPorAnden(totalParadasTexto: String): String {

    val totalParadas = totalParadasTexto.toIntOrNull()

    if (totalParadas == null || totalParadas <= 0) {
        return "Escribe un número de paradas entero mayor a 0"
    }

    var andenDerecho = 0
    var andenIzquierdo = 0

    for (parada in 1..totalParadas) {
        if (parada % 2 == 0) {
            andenDerecho++
        } else {
            andenIzquierdo++
        }
    }

    return "En $totalParadas paradas: $andenDerecho por el andén derecho y $andenIzquierdo por el izquierdo"
}

// COMPOSABLE
@Composable
fun ConteoConBotonMp() {

    var totalParadasTexto by remember { mutableStateOf("") }

    var resultado by remember { mutableStateOf("") }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {

        Text(
            "Paradas por andén",
            style = MaterialTheme.typography.titleMedium
        )

        OutlinedTextField(
            value = totalParadasTexto,
            onValueChange = { totalParadasTexto = it },
            label = { Text("Número de paradas de la ruta") },
            keyboardOptions = KeyboardOptions(
                keyboardType = KeyboardType.Number
            ),
            singleLine = true,
            modifier = Modifier.fillMaxWidth()
        )

        // BOTÓN PARA EJECUTAR EL CONTEO
        Button(
            onClick = {
                resultado = contarParadasPorAnden(totalParadasTexto)
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Contar paradas")
        }

        // MOSTRAR RESULTADO
        if (resultado.isNotEmpty()) {
            Text(
                text = resultado,
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.primary
            )
        }
    }
}
