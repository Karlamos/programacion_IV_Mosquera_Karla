package com.ute.catalogo.ui

// ui/PantallaPerfilPasajero_mp.kt — perfil con la tarjeta de transporte y sus últimos viajes

import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp

// Arreglo de los últimos viajes registrados en la tarjeta
private val ultimosViajes = listOf(
    "Quitumbe → La Y · Trolebús · $0.35",
    "La Y → Quitumbe · Trolebús · $0.35",
    "Quitumbe → El Labrador · Metro · $0.45",
)

@Composable
fun PantallaPerfilPasajero() {
    Box(Modifier.fillMaxSize().padding(24.dp), contentAlignment = Alignment.Center) {
        Column(horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Icon(Icons.Default.AccountCircle, null, Modifier.size(80.dp),
                tint = MaterialTheme.colorScheme.primary)
            Text("Mi tarjeta", style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold)
            Text("Pasajera: Karla Mosquera", color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("Saldo: $5.25", style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.primary)

            HorizontalDivider()
            Text("Últimos viajes", fontWeight = FontWeight.SemiBold)
            ultimosViajes.forEach { viaje ->
                Text(viaje, style = MaterialTheme.typography.bodySmall)
            }
            Text("Gastado: $${"%.2f".format(ultimosViajes.size * 0.35 + 0.10)}",
                style = MaterialTheme.typography.labelSmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Preview(showBackground = true)
@Composable
fun PantallaPerfilPasajero_preview() {
    MaterialTheme { Paso03_NavigationScreenMp() }
}
