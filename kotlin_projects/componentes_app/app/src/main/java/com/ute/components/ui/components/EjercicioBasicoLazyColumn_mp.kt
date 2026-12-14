package com.ute.components.ui.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp

// Arreglo con las paradas del Trolebús (sur → norte)
private val paradasTrolebus = listOf(
    "Quitumbe", "Morán Valverde", "Ajaví", "El Recreo", "Villaflora",
    "Chimbacalle", "Colina", "Jefferson Pérez", "Recoleta", "Cumandá",
    "Santo Domingo", "Plaza Grande", "Hermano Miguel", "Banco Central", "Alameda",
    "El Ejido", "Mariscal Sucre", "Colón", "Cuero y Caicedo", "La Y"
)

@Composable
fun EjercicioBasicoLazyColumnMp() {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        itemsIndexed(paradasTrolebus) { indice, parada ->
            val numero = indice + 1
            // Condicional simple por cada elemento: parada par = andén derecho
            val esPar = numero % 2 == 0
            Text(
                text = "$numero. $parada → ${if (esPar) "Andén derecho" else "Andén izquierdo"}",
                color = if (esPar) MaterialTheme.colorScheme.primary
                else MaterialTheme.colorScheme.error
            )
        }
    }
}
