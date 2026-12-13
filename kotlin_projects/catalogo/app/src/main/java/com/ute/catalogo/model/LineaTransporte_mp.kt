package com.ute.catalogo.model

data class LineaTransporte(
    val id:         Int,
    val nombre:     String,
    val tarifa:     Double,
    val corredor:   String,
    val frecuencia: Int,              // minutos entre una unidad y la siguiente
    val activa:     Boolean = true
)


val corredores = listOf("Trolebús", "Ecovía", "Metro", "Sur Occidental", "Alimentador")


val lineasDeMuestra = listOf(
    LineaTransporte(1, "C1 Quitumbe – La Y",            0.35, "Trolebús",       5),
    LineaTransporte(2, "C2 El Recreo – Carcelén",       0.35, "Trolebús",       8),
    LineaTransporte(3, "E1 Guamaní – Río Coca",         0.35, "Ecovía",         6),
    LineaTransporte(4, "E2 La Marín – Universidades",   0.35, "Ecovía",         7, activa = false),
    LineaTransporte(5, "M1 Quitumbe – El Labrador",     0.45, "Metro",          4),
    LineaTransporte(6, "SO1 Quitumbe – Seminario Mayor", 0.35, "Sur Occidental", 10),
    LineaTransporte(7, "A12 Chillogallo – Quitumbe",    0.35, "Alimentador",    12),
    LineaTransporte(8, "A20 Carcelén Bajo – Carcelén",  0.35, "Alimentador",    15, activa = false),
)

// Horarios de salida desde las 06:00 según la frecuencia de la línea (arreglo calculado)
fun LineaTransporte.primerasSalidas(cantidad: Int = 6): List<String> =
    (0 until cantidad).map { i ->
        val minutos = i * frecuencia
        "%02d:%02d".format(6 + minutos / 60, minutos % 60)
    }
