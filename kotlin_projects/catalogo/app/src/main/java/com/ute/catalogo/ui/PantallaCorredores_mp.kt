package com.ute.catalogo.ui

// ui/PantallaCorredores_mp.kt — antes era "Próximamente estará la lista de categorías";
// ahora recorre el arreglo de corredores y cuenta las líneas de cada uno

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Map
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.ute.catalogo.model.corredores
import com.ute.catalogo.model.lineasDeMuestra

@Composable
fun PantallaCorredores() {
    LazyColumn(
        modifier            = Modifier.fillMaxSize(),
        contentPadding      = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        item {
            Column(
                modifier            = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Icon(Icons.Default.Map, null, Modifier.size(64.dp),
                    tint = MaterialTheme.colorScheme.primary)
                Text("Corredores", style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold)
            }
        }
        items(corredores) { corredor ->
            val lineas  = lineasDeMuestra.filter { it.corredor == corredor }
            val activas = lineas.count { it.activa }
            ElevatedCard(modifier = Modifier.fillMaxWidth()) {
                Column(Modifier.padding(16.dp)) {
                    Text(corredor, fontWeight = FontWeight.SemiBold,
                        style = MaterialTheme.typography.titleSmall)
                    Text("$activas de ${lineas.size} línea(s) en servicio",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun PantallaCorredores_preview() {
    MaterialTheme { Paso03_NavigationScreenMp() }
}
