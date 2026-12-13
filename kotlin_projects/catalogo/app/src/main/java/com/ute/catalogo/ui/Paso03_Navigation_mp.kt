package com.ute.catalogo.ui

// ui/Paso03_Navigation_mp.kt — tema: transporte público

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.*
import androidx.navigation.compose.*
import com.ute.catalogo.viewmodel.LineasViewModelMosqueraPaso2

// ── Definición de rutas ──────────────────────────────────────────────────────
sealed class PantallaNav(val path: String) {
    object Lista   : PantallaNav("lineas")
    object Detalle : PantallaNav("lineas/{id}") {
        // Función helper que genera la ruta con el id real
        fun conId(id: Int) = "lineas/$id"
    }
    object Perfil  : PantallaNav("perfil")
    object Corredores : PantallaNav("corredores")

}

// Modelo del ítem de NavigationBar — separar datos de presentación
data class ItemNavMp(
    val ruta:          PantallaNav,
    val etiqueta:      String,
    val iconoActivo:   ImageVector,
    val iconoInactivo: ImageVector
)

// ── Composable raíz del paso 3 ───────────────────────────────────────────────
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Paso03_NavigationScreenMp() {
    // rememberNavController crea el controlador atado a este composable
    val navController = rememberNavController()

    // currentBackStackEntryAsState: State que se actualiza en cada navegación
    val backStackEntry by navController.currentBackStackEntryAsState()
    val rutaActual     = backStackEntry?.destination?.route

    val itemsNav = listOf(
        ItemNavMp(PantallaNav.Lista,      "Líneas",     Icons.Filled.DirectionsBus, Icons.Outlined.DirectionsBus),
        ItemNavMp(PantallaNav.Corredores, "Corredores", Icons.Filled.Map,           Icons.Outlined.Map),
        ItemNavMp(PantallaNav.Perfil,     "Mi tarjeta", Icons.Filled.CreditCard,    Icons.Outlined.CreditCard),
    )

    // Solo mostramos la NavigationBar en pantallas de nivel raíz
    val rutasConBar = itemsNav.map { it.ruta.path }

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    // El título cambia según la ruta actual
                    Text(
                        when (rutaActual) {
                            PantallaNav.Lista.path      -> "Líneas de Quito"
                            PantallaNav.Perfil.path     -> "Mi tarjeta"
                            PantallaNav.Corredores.path -> "Corredores"
                            else              -> "Detalle"
                        },
                        fontWeight = FontWeight.Bold
                    )
                },
                // Botón atrás — solo en pantallas de detalle
                navigationIcon = {
                    if (rutaActual !in rutasConBar) {
                        IconButton(onClick = { navController.popBackStack() }) {
                            Icon(Icons.Default.ArrowBack, "Volver")
                        }
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor    = MaterialTheme.colorScheme.primaryContainer,
                    titleContentColor = MaterialTheme.colorScheme.onPrimaryContainer
                )
            )
        },
        bottomBar = {
            // NavigationBar visible solo en pantallas raíz
            if (rutaActual in rutasConBar) {
                NavigationBar {
                    itemsNav.forEach { item ->
                        val sel = rutaActual == item.ruta.path
                        NavigationBarItem(
                            selected = sel,
                            onClick  = {
                                navController.navigate(item.ruta.path) {
                                    // Evita acumular la misma pantalla en el stack
                                    popUpTo(navController.graph.startDestinationId) {
                                        saveState = true
                                    }
                                    launchSingleTop = true
                                    restoreState    = true
                                }
                            },
                            icon  = {
                                Icon(if (sel) item.iconoActivo else item.iconoInactivo,
                                    item.etiqueta)
                            },
                            label = { Text(item.etiqueta) }
                        )
                    }
                }
            }
        }
    ) { paddingValues ->
        // NavHost define el grafo completo de navegación
        NavHost(
            navController    = navController,
            startDestination = PantallaNav.Lista.path,
            modifier         = Modifier.padding(paddingValues)
        ) {
            // ── Pantalla: lista de líneas ───────────────────────────────────
            composable(PantallaNav.Lista.path) {
                // El ViewModel se comparte si se instancia con viewModel()
                // desde el mismo scope — aquí lo pasamos como parámetro
                val vm: LineasViewModelMosqueraPaso2 = viewModel()
                val uiState  by vm.uiState.collectAsStateWithLifecycle()
                val busqueda by vm.busqueda.collectAsStateWithLifecycle()

                ListaLineasContent(
                    uiState       = uiState,
                    busqueda      = busqueda,
                    onBusqueda    = { vm.actualizarBusqueda(it) },
                    onRecargar    = { vm.recargar() },
                    onVerDetalle  = { id ->
                        // Navegamos pasando el id en la ruta
                        navController.navigate(PantallaNav.Detalle.conId(id))
                    }
                )
            }

            // ── Pantalla: detalle — recibe 'id' como argumento ─────────────────
            composable(
                route     = PantallaNav.Detalle.path,
                arguments = listOf(
                    navArgument("id") { type = NavType.IntType }
                )
            ) { backStackEntry ->
                // Extraemos el argumento del back stack
                val id = backStackEntry.arguments?.getInt("id") ?: return@composable
                DetalleLineaSimple(
                    lineaId = id,
                    onVolver   = { navController.popBackStack() }
                )
            }

            // ── Pantalla: perfil ───────────────────────────────────────────────
            composable(PantallaNav.Perfil.path) {
                PantallaPerfilPasajero()
            }

            composable(PantallaNav.Corredores.path) {
                PantallaCorredores()
            }
        }
    }
}

// ── Pantallas internas del Paso 3 ────────────────────────────────────────────




@Preview(showBackground = true)
@Composable
fun Paso03_PreviewMp() {
    MaterialTheme { Paso03_NavigationScreenMp() }
}