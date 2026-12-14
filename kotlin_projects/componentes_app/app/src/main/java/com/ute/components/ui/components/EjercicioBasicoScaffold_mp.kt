package com.ute.components.ui.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp

// Ejercicio básico: Scaffold mínimo con TopAppBar
// Calificación del servicio (1 a 10) en dos aspectos: puntualidad y limpieza
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun EjercicioBasicoScaffoldMp() {
    var puntualidad by remember { mutableStateOf("") }
    var limpieza by remember { mutableStateOf("") }
    val promedio = ((puntualidad.toDoubleOrNull() ?: 0.0) + (limpieza.toDoubleOrNull() ?: 0.0)) / 2

    Scaffold(
        topBar = {
            TopAppBar(title = { Text("Calificación del servicio") })
        }
    ) { paddingValues ->
        Column(
            modifier = Modifier
                .padding(paddingValues)   // obligatorio, ya en este ejemplo simple
                .fillMaxSize()
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            OutlinedTextField(puntualidad, { puntualidad = it }, label = { Text("Puntualidad (1-10)") },
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
            OutlinedTextField(limpieza, { limpieza = it }, label = { Text("Limpieza de la unidad (1-10)") },
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
            Text(if (promedio >= 7.0) "Servicio aprobado ✓ (${"%.2f".format(promedio)})"
            else "Servicio por mejorar ✗ (${"%.2f".format(promedio)})")
        }
    }
}
