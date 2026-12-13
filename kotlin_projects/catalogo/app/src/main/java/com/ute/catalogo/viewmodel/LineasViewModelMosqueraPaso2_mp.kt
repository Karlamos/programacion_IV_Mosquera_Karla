package com.ute.catalogo.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.ute.catalogo.model.LineaTransporte
import com.ute.catalogo.model.lineasDeMuestra
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// viewmodel/LineasViewModelMosqueraPaso2_mp.kt — tema: transporte público
// UiState se reutiliza: ya está declarado en ProductosViewModelMosqueraPaso2.kt (mismo paquete)

class LineasViewModelMosqueraPaso2 : ViewModel() {

    // Un solo StateFlow con todos los estados posibles
    private val _uiState = MutableStateFlow<UiState<List<LineaTransporte>>>(UiState.Loading)
    val uiState: StateFlow<UiState<List<LineaTransporte>>> = _uiState.asStateFlow()

    private val _busqueda = MutableStateFlow("")
    val busqueda: StateFlow<String> = _busqueda.asStateFlow()

    private var todasLasLineas: List<LineaTransporte> = emptyList()

    init { cargarLineas() }

    fun cargarLineas(simularError: Boolean = false) {
        viewModelScope.launch {
            _uiState.value = UiState.Loading
            delay(800)

            if (simularError) {
                // En el Paso 5 esto vendrá de una excepción real de Retrofit
                _uiState.value = UiState.Error("Sin conexión con el sistema de rutas (simulado)")
                return@launch
            }

            try {
                todasLasLineas = lineasDeMuestra
                _uiState.value = UiState.Success(todasLasLineas)
            } catch (e: Exception) {
                _uiState.value = UiState.Error(e.message ?: "Error desconocido")
            }
        }
    }

    fun actualizarBusqueda(query: String) {
        _busqueda.value = query
        val actual = _uiState.value
        if (actual is UiState.Success) {
            _uiState.value = UiState.Success(
                if (query.isBlank()) todasLasLineas
                else todasLasLineas.filter {
                    it.nombre.contains(query, ignoreCase = true) ||
                            it.corredor.contains(query, ignoreCase = true)
                }
            )
        }
    }

    fun recargar() { cargarLineas() }
}