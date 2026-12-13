package com.ute.catalogo.ui


// ui/DetalleLineaSimple_mp.kt — tema: transporte público

import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.ute.catalogo.model.primerasSalidas


@Composable
fun DetalleLineaSimple(lineaId: Int, onVolver: () -> Unit) {
    // En el Paso 4 esto vendrá de un DetalleViewModel
    val linea = com.ute.catalogo.model.lineasDeMuestra
        .find { it.id == lineaId }

    Box(Modifier.fillMaxSize().padding(24.dp), contentAlignment = Alignment.Center) {
        if (linea == null) {
            Text("Línea #$lineaId no encontrada")
        } else {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(linea.nombre, style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold)
                Text("Corredor: ${linea.corredor}")
                Text("Tarifa: $${"%.2f".format(linea.tarifa)}",
                    style = MaterialTheme.typography.titleLarge,
                    color = MaterialTheme.colorScheme.primary)
                Text("Frecuencia: cada ${linea.frecuencia} min")
                Text(if (linea.activa) "Estado: en servicio" else "Estado: suspendida",
                    color = if (linea.activa) MaterialTheme.colorScheme.primary
                    else MaterialTheme.colorScheme.error)

                // Arreglo de horarios calculado con la frecuencia de la línea
                Text("Primeras salidas:", fontWeight = FontWeight.SemiBold)
                Text(linea.primerasSalidas().joinToString("  ·  "))
                OutlinedButton(onClick = onVolver, modifier = Modifier.fillMaxWidth()) {
                    Icon(Icons.Default.ArrowBack, null)
                    Spacer(Modifier.width(8.dp))
                    Text("Volver a la lista")
                }
            }
        }
    }
}


@Preview(showBackground = true)
@Composable
fun DetalleLineaSimple_Preview() {
    MaterialTheme { Paso03_NavigationScreenMp() }
}