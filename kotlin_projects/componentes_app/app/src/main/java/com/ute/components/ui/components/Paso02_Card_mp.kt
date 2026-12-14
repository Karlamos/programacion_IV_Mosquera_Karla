package com.ute.components.ui.components

// ui/Paso02_Card_mp.kt — tema: transporte público

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.ute.components.models.UnidadTransporte
import com.ute.components.models.unidadesDeMuestra

// ── Composable reutilizable — se usará desde el Paso 3 en adelante ───────────
@Composable
fun TarjetaUnidad(
    unidad:  UnidadTransporte,
    onClick:   () -> Unit = {},
    onUbicar:  () -> Unit = {},
    onFavorito: () -> Unit = {}
) {
    // ElevatedCard con onClick → toda la tarjeta es presionable
    ElevatedCard(
        onClick  = onClick,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier          = Modifier.padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // ── Avatar con inicial ─────────────────────────────────────────
            // Box circular con clip(CircleShape) — patrón visto en página 11
            Box(
                modifier         = Modifier
                    .size(52.dp)
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.primaryContainer),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text       = unidad.nombre.first().uppercase(),
                    style      = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color      = MaterialTheme.colorScheme.onPrimaryContainer
                )
            }

            Spacer(Modifier.width(12.dp))

            // ── Datos de la unidad ─────────────────────────────────────────
            // weight(1f) → esta Column toma el espacio sobrante del Row
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text       = unidad.nombre,
                    style      = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text  = unidad.ruta,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Spacer(Modifier.height(4.dp))
                // AssistChip — etiqueta pequeña no interactiva para información extra
                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    // Arreglo de etiquetas: placa y tipo de unidad
                    listOf(unidad.placa, unidad.tipo).forEach { etiqueta ->
                        AssistChip(
                            onClick = {},
                            label   = { Text(etiqueta,
                                style = MaterialTheme.typography.labelSmall) }
                        )
                    }
                }
            }

            // ── Acciones rápidas ───────────────────────────────────────────
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                IconButton(onClick = onFavorito) {
                    Icon(
                        imageVector        = if (unidad.favorita) Icons.Default.Favorite
                        else Icons.Default.FavoriteBorder,
                        contentDescription = if (unidad.favorita) "Quitar favorita"
                        else "Marcar favorita",
                        tint               = if (unidad.favorita)
                            MaterialTheme.colorScheme.error
                        else
                            MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                IconButton(onClick = onUbicar) {
                    Icon(
                        imageVector        = Icons.Default.LocationOn,
                        contentDescription = "Ver ubicación",
                        tint               = MaterialTheme.colorScheme.primary
                    )
                }
            }
        }
    }
}

// ── Screen del paso 2: muestra las tarjetas con datos estáticos ──────────────
@Composable
fun Paso02_CardScreenMp() {
    Column(
        modifier            = Modifier.fillMaxSize().padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("Paso 2 · Card — Flota de unidades",
            style = MaterialTheme.typography.titleMedium)
        HorizontalDivider()

        Text("ElevatedCard — ítem interactivo",
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.primary)

        // Mostramos las primeras 3 unidades de la lista de muestra
        unidadesDeMuestra.take(3).forEach { unidad ->
            TarjetaUnidad(
                unidad  = unidad,
                onClick   = { /* En el Paso 6: navegar al detalle */ },
                onUbicar  = { /* En el Paso 6: mostrar snackbar */ },
                onFavorito = { /* En el Paso 3: toggle en la lista */ }
            )
        }

        HorizontalDivider()
        Text("Comparación de variantes",
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.primary)

        // Card plana — aviso general
        Card(modifier = Modifier.fillMaxWidth()) {
            Text("Card — Aviso: tarifa general $0.35",
                Modifier.padding(16.dp))
        }

        // ElevatedCard — destacado
        ElevatedCard(modifier = Modifier.fillMaxWidth()) {
            Text("ElevatedCard — Próximo trolebús: 4 min",
                Modifier.padding(16.dp))
        }

        // OutlinedCard — una por cada corredor (arreglo)
        listOf("Corredor Trolebús", "Corredor Ecovía", "Corredor Sur Occidental").forEach { corredor ->
            OutlinedCard(modifier = Modifier.fillMaxWidth()) {
                Text("OutlinedCard — $corredor",
                    Modifier.padding(16.dp))
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun Paso02_PreviewMp() {
    MaterialTheme { Paso02_CardScreenMp() }
}