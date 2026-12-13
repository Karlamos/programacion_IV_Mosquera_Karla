package com.ute.components.ui.components

// ui/Paso05_NavBar_mp.kt — tema: transporte público

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.ute.components.models.UnidadTransporte
import com.ute.components.models.unidadesDeMuestra

// DestinoNav se reutiliza del Paso05_NavBar.kt original (mismo paquete)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Paso05_NavBarScreenMp() {
    var destinoActual by remember { mutableStateOf("flota") }
    var unidades     by remember { mutableStateOf(unidadesDeMuestra) }

    val destinos = listOf(
        DestinoNav("flota",     "Flota",     Icons.Filled.DirectionsBus, Icons.Outlined.DirectionsBus),
        DestinoNav("favoritas", "Favoritas", Icons.Filled.Favorite,      Icons.Outlined.FavoriteBorder),
        DestinoNav("alertas",   "Alertas",   Icons.Filled.Notifications, Icons.Outlined.Notifications),
        DestinoNav("perfil",    "Conductor", Icons.Filled.AccountCircle, Icons.Outlined.AccountCircle),
    )

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Transporte Quito", fontWeight = FontWeight.Bold) },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor    = MaterialTheme.colorScheme.primaryContainer,
                    titleContentColor = MaterialTheme.colorScheme.onPrimaryContainer
                )
            )
        },

        // ── NavigationBar ──────────────────────────────────────────────────
        bottomBar = {
            NavigationBar {
                destinos.forEach { destino ->
                    val seleccionado = destinoActual == destino.ruta
                    NavigationBarItem(
                        selected = seleccionado,
                        onClick  = { destinoActual = destino.ruta },
                        icon     = {
                            // Convención M3: relleno = activo, contorno = inactivo
                            Icon(
                                imageVector        = if (seleccionado) destino.iconoActivo
                                else destino.iconoInactivo,
                                contentDescription = destino.etiqueta
                            )
                        },
                        label = { Text(destino.etiqueta) }
                    )
                }
            }
        },

        floatingActionButton = {
            // FAB solo visible en la pestaña de flota
            if (destinoActual == "flota") {
                FloatingActionButton(onClick = { /* Paso 6 */ }) {
                    Icon(Icons.Default.Add, "Nueva unidad")
                }
            }
        }

    ) { paddingValues ->
        // when actúa como router simple — en pág. 13 usaremos NavHost
        when (destinoActual) {
            "flota"     -> PantallaUnidadesContent(
                unidades  = unidades,
                onFavorito = { id ->
                    unidades = unidades.map { c ->
                        if (c.id == id) c.copy(favorita = !c.favorita) else c
                    }
                },
                modifier   = Modifier.padding(paddingValues)
            )
            "favoritas" -> PantallaFavoritasContentMp(
                favoritas = unidades.filter { it.favorita },
                modifier  = Modifier.padding(paddingValues)
            )
            "alertas"   -> PantallaAlertasContentMp(
                modifier  = Modifier.padding(paddingValues)
            )
            "perfil"    -> PantallaPerfilContentMp(
                modifier  = Modifier.padding(paddingValues)
            )
        }
    }
}

// ── Contenido de cada pestaña ────────────────────────────────────────────────

@Composable
private fun PantallaUnidadesContent(
    unidades:  List<UnidadTransporte>,
    onFavorito: (Int) -> Unit,
    modifier:   Modifier = Modifier
) {
    LazyColumn(
        modifier            = modifier,
        contentPadding      = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items(unidades, key = { it.id }) { unidad ->
            TarjetaUnidad(
                unidad   = unidad,
                onFavorito = { onFavorito(unidad.id) }
            )
        }
        item { Spacer(Modifier.height(80.dp)) }
    }
}

@Composable
fun PantallaFavoritasContentMp(
    favoritas: List<UnidadTransporte>,
    modifier:  Modifier = Modifier
) {
    if (favoritas.isEmpty()) {
        Box(modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Icon(Icons.Default.FavoriteBorder, null,
                    Modifier.size(56.dp), tint = MaterialTheme.colorScheme.onSurfaceVariant)
                Spacer(Modifier.height(12.dp))
                Text("Sin unidades favoritas aún",
                    style = MaterialTheme.typography.bodyLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text("Toca el corazón en una unidad",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
    } else {
        LazyColumn(
            modifier            = modifier,
            contentPadding      = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            items(favoritas, key = { it.id }) { unidad ->
                TarjetaUnidad(unidad = unidad)
            }
        }
    }
}

@Composable
fun PantallaPerfilContentMp(modifier: Modifier = Modifier) {
    Box(modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Icon(Icons.Default.AccountCircle, null, Modifier.size(80.dp),
                tint = MaterialTheme.colorScheme.primary)
            Spacer(Modifier.height(12.dp))
            Text("Conductor: Karla Mosquera", style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold)
            Text("Unidad asignada: Trole-01 · Turno mañana",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@Preview(showBackground = true)
@Composable
fun Paso05_PreviewMp() {
    MaterialTheme { Paso05_NavBarScreenMp() }
}

// ── Pestaña nueva: alertas de la flota (arreglo de avisos) ──────────────────
private val alertasDeMuestra = listOf(
    "Eco-07 detenida por avería en La Marín",
    "Sobrecupo en estación El Ejido",
    "Alim-12 con 12 min de retraso",
    "Metro-03 terminó mantenimiento",
)

@Composable
fun PantallaAlertasContentMp(modifier: Modifier = Modifier) {
    LazyColumn(
        modifier            = modifier,
        contentPadding      = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items(alertasDeMuestra) { alerta ->
            OutlinedCard(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier          = Modifier.padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(Icons.Default.Warning, null, tint = MaterialTheme.colorScheme.error)
                    Spacer(Modifier.width(12.dp))
                    Text(alerta, style = MaterialTheme.typography.bodyMedium)
                }
            }
        }
    }
}
