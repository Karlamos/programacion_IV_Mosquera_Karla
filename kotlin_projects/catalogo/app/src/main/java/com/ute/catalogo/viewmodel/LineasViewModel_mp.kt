package com.ute.catalogo.viewmodel

// viewmodel/LineasViewModel_mp.kt — tema: transporte público

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.ute.catalogo.model.LineaTransporte
import com.ute.catalogo.model.lineasDeMuestra
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class LineasViewModel : ViewModel() {

    // Estado privado mutable — solo el ViewModel lo modifica
    private val _lineas = MutableStateFlow<List<LineaTransporte>>(emptyList())
    // Estado público de solo lectura — la UI lo observa
    val lineas: StateFlow<List<LineaTransporte>> = _lineas.asStateFlow()

    private val _busqueda = MutableStateFlow("")
    val busqueda: StateFlow<String> = _busqueda.asStateFlow()

    private val _cargando = MutableStateFlow(false)
    val cargando: StateFlow<Boolean> = _cargando.asStateFlow()

    // Lista completa en memoria — la fuente de verdad local
    private var todasLasLineas: List<LineaTransporte> = emptyList()

    // init se ejecuta cuando el ViewModel se crea por primera vez
    init {
        cargarLineas()
    }

    private fun cargarLineas() {
        // viewModelScope.launch: coroutine segura atada al ViewModel
        viewModelScope.launch {
            _cargando.value = true
            delay(800) // simula latencia de red — en Paso 5 será una llamada real
            todasLasLineas = lineasDeMuestra
            _lineas.value = todasLasLineas
            _cargando.value = false
        }
    }

    fun actualizarBusqueda(query: String) {
        _busqueda.value = query
        // Filtra la lista local sin llamar a la red
        _lineas.value = if (query.isBlank()) {
            todasLasLineas
        } else {
            todasLasLineas.filter {
                it.nombre.contains(query, ignoreCase = true) ||
                        it.corredor.contains(query, ignoreCase = true)
            }
        }
    }

    fun recargar() { cargarLineas() }
}