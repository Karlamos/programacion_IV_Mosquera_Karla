package com.ute.components.models

// models/UnidadTransporte_mp.kt — modelo del proyecto de transporte público
// (reemplaza a Contacto en los archivos _mp)
data class UnidadTransporte(
    val id:       Int,
    val nombre:   String,   // código de la unidad, ej. "Trole-01"
    val ruta:     String,   // recorrido que cubre
    val placa:    String,
    val tipo:     String = "Trolebús",
    val favorita: Boolean = false
)

// Arreglo con los tipos de unidad — se usa para los chips de filtro
val tiposDeUnidad = listOf("Trolebús", "Ecovía", "Metro", "Alimentador")

// Filtros completos: los dos generales + uno por cada tipo de unidad
val filtrosDeUnidad = listOf("Todas", "Favoritas") + tiposDeUnidad

// Lista de muestra — la usamos en todos los pasos _mp
val unidadesDeMuestra = listOf(
    UnidadTransporte(1, "Trole-01",  "Quitumbe – La Y",          "PQA-1001", "Trolebús",    favorita = true),
    UnidadTransporte(2, "Trole-02",  "Quitumbe – La Y",          "PQA-1002", "Trolebús"),
    UnidadTransporte(3, "Eco-07",    "Guamaní – Río Coca",       "PQB-2007", "Ecovía",      favorita = true),
    UnidadTransporte(4, "Eco-08",    "Guamaní – Río Coca",       "PQB-2008", "Ecovía"),
    UnidadTransporte(5, "Metro-03",  "Quitumbe – El Labrador",   "MET-0003", "Metro"),
    UnidadTransporte(6, "Metro-04",  "Quitumbe – El Labrador",   "MET-0004", "Metro"),
    UnidadTransporte(7, "Alim-12",   "Chillogallo – Quitumbe",   "PQC-3012", "Alimentador", favorita = true),
    UnidadTransporte(8, "Alim-13",   "Carcelén Bajo – Carcelén", "PQC-3013", "Alimentador"),
)

// Regla de filtrado compartida por los pasos 3 a 6
fun UnidadTransporte.cumpleFiltro(filtro: String): Boolean = when (filtro) {
    "Todas"     -> true
    "Favoritas" -> favorita
    else        -> tipo == filtro
}

// Placa ecuatoriana: 3 letras, guion, 3 o 4 números (ej. PQA-1234)
val REGEX_PLACA = Regex("^[A-Z]{3}-\\d{3,4}$")
