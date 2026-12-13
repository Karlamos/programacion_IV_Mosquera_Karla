package com.ute.components.ui.components

// ui/Paso06_Dialogos_mp.kt — tema: transporte público

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import com.ute.components.models.UnidadTransporte
import com.ute.components.models.unidadesDeMuestra
import com.ute.components.models.filtrosDeUnidad
import com.ute.components.models.cumpleFiltro
import com.ute.components.models.tiposDeUnidad
import com.ute.components.models.REGEX_PLACA

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun Paso06_DialogosScreenMp() {
    var unidades        by remember { mutableStateOf(unidadesDeMuestra) }
    var busqueda         by remember { mutableStateOf("") }
    var filtro           by remember { mutableStateOf("Todas") }
    var destinoActual    by remember { mutableStateOf("flota") }

    // Estado de los diálogos — cada booleano controla visibilidad de un dialog
    var mostrarNuevo     by remember { mutableStateOf(false) }
    var unidadARetirar by remember { mutableStateOf<UnidadTransporte?>(null) }

    // Snackbar: un String nullable — null = nada que mostrar
    var mensajeSnack     by remember { mutableStateOf<String?>(null) }
    val snackbarHostState = remember { SnackbarHostState() }

    // LaunchedEffect: ejecuta el bloque cada vez que 'mensajeSnack' cambia
    // Es una coroutine — showSnackbar() suspende hasta que el snackbar desaparece
    LaunchedEffect(mensajeSnack) {
        mensajeSnack?.let {
            snackbarHostState.showSnackbar(it)
            mensajeSnack = null
        }
    }

    val unidadesFiltradas = unidades
        .filter { c -> c.cumpleFiltro(filtro) }
        .filter { c -> busqueda.isBlank() || c.nombre.contains(busqueda, ignoreCase = true) }

    val destinos = listOf(
        DestinoNav("flota",     "Flota",     Icons.Filled.DirectionsBus, Icons.Outlined.DirectionsBus),
        DestinoNav("favoritas", "Favoritas", Icons.Filled.Favorite,     Icons.Outlined.FavoriteBorder),
        DestinoNav("perfil",    "Conductor", Icons.Filled.AccountCircle, Icons.Outlined.AccountCircle),
    )

    Scaffold(
        topBar = {
            TopAppBar(
                title = {
                    Text("Flota (${unidades.size})", fontWeight = FontWeight.Bold)
                },
                actions = {
                    IconButton(onClick = {
                        filtro = if (filtro == "Favoritas") "Todas" else "Favoritas"
                    }) {
                        Icon(
                            imageVector = if (filtro == "Favoritas")
                                Icons.Default.Favorite else Icons.Default.FavoriteBorder,
                            contentDescription = "Filtrar favoritas",
                            tint = if (filtro == "Favoritas")
                                MaterialTheme.colorScheme.error
                            else
                                MaterialTheme.colorScheme.onPrimaryContainer
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor    = MaterialTheme.colorScheme.primaryContainer,
                    titleContentColor = MaterialTheme.colorScheme.onPrimaryContainer
                )
            )
        },
        bottomBar = {
            NavigationBar {
                destinos.forEach { destino ->
                    val sel = destinoActual == destino.ruta
                    NavigationBarItem(
                        selected = sel,
                        onClick  = { destinoActual = destino.ruta },
                        icon     = {
                            Icon(if (sel) destino.iconoActivo else destino.iconoInactivo,
                                destino.etiqueta)
                        },
                        label = { Text(destino.etiqueta) }
                    )
                }
            }
        },
        floatingActionButton = {
            if (destinoActual == "flota") {
                FloatingActionButton(onClick = { mostrarNuevo = true }) {
                    Icon(Icons.Default.Add, "Nueva unidad")
                }
            }
        },
        // snackbarHost conecta el SnackbarHostState con el Scaffold
        snackbarHost = { SnackbarHost(snackbarHostState) }

    ) { paddingValues ->
        when (destinoActual) {
            "flota"     -> ContenidoUnidades(
                unidades    = unidadesFiltradas,
                busqueda     = busqueda,
                filtro       = filtro,
                onBusqueda   = { busqueda = it },
                onFiltro     = { filtro = it },
                onFavorito   = { id ->
                    unidades = unidades.map { c ->
                        if (c.id == id) c.copy(favorita = !c.favorita) else c
                    }
                },
                onUbicar     = { nombre -> mensajeSnack = "📍 Ubicando $nombre en el mapa..." },
                onRetirar    = { unidad -> unidadARetirar = unidad },
                modifier     = Modifier.padding(paddingValues)
            )
            "favoritas" -> PantallaFavoritasContentMp(
                favoritas = unidades.filter { it.favorita },
                modifier  = Modifier.padding(paddingValues)
            )
            "perfil"    -> PantallaPerfilContentMp(
                modifier  = Modifier.padding(paddingValues)
            )
        }
    }

    // ── Diálogo 1: Nueva unidad (Dialog personalizado) ────────────────────
    // Usamos Dialog (no AlertDialog) para tener control total del contenido
    if (mostrarNuevo) {
        DialogNuevaUnidad(
            onDismiss = { mostrarNuevo = false },
            onGuardar = { nuevo ->
                unidades    = unidades + nuevo
                mostrarNuevo = false
                mensajeSnack = "✅ ${nuevo.nombre} agregada a la flota"
            }
        )
    }

    // ── Diálogo 2: Confirmar eliminación (AlertDialog estándar) ─────────────
    // unidadARetirar != null → mostrar dialog; null → ocultarlo
    unidadARetirar?.let { unidad ->
        AlertDialog(
            onDismissRequest = { unidadARetirar = null },
            icon    = {
                Icon(Icons.Default.Warning, null,
                    tint = MaterialTheme.colorScheme.error)
            },
            title   = { Text("Retirar unidad") },
            text    = {
                Text("¿Seguro que quieres retirar ${unidad.nombre} de la flota? " +
                        "Esta acción no se puede deshacer.")
            },
            confirmButton = {
                Button(
                    onClick = {
                        unidades         = unidades.filter { it.id != unidad.id }
                        mensajeSnack      = "🗑 ${unidad.nombre} retirada"
                        unidadARetirar = null
                    },
                    colors = ButtonDefaults.buttonColors(
                        containerColor = MaterialTheme.colorScheme.error
                    )
                ) { Text("Retirar") }
            },
            dismissButton = {
                OutlinedButton(onClick = { unidadARetirar = null }) {
                    Text("Cancelar")
                }
            }
        )
    }
}

// ── Contenido de la pestaña Flota ───────────────────────────────────────

@Composable
private fun ContenidoUnidades(
    unidades:  List<UnidadTransporte>,
    busqueda:   String,
    filtro:     String,
    onBusqueda: (String) -> Unit,
    onFiltro:   (String) -> Unit,
    onFavorito: (Int) -> Unit,
    onUbicar:   (String) -> Unit,
    onRetirar:  (UnidadTransporte) -> Unit,
    modifier:   Modifier = Modifier
) {
    Column(modifier = modifier.fillMaxSize()) {
        OutlinedTextField(
            value         = busqueda,
            onValueChange = onBusqueda,
            placeholder   = { Text("Buscar unidad...") },
            leadingIcon   = { Icon(Icons.Default.Search, null) },
            trailingIcon  = {
                if (busqueda.isNotEmpty())
                    IconButton(onClick = { onBusqueda("") }) {
                        Icon(Icons.Default.Clear, "Limpiar")
                    }
            },
            singleLine = true,
            modifier   = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp)
        )

        LazyRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            contentPadding        = PaddingValues(horizontal = 16.dp)
        ) {
            items(filtrosDeUnidad) { opcion ->
                FilterChip(
                    selected    = filtro == opcion,
                    onClick     = { onFiltro(opcion) },
                    label       = { Text(opcion) },
                    leadingIcon = if (filtro == opcion) {{
                        Icon(Icons.Default.Check, null,
                            Modifier.size(FilterChipDefaults.IconSize))
                    }} else null
                )
            }
        }

        Spacer(Modifier.height(4.dp))

        if (unidades.isEmpty()) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Icon(Icons.Default.SearchOff, null, Modifier.size(56.dp),
                        tint = MaterialTheme.colorScheme.onSurfaceVariant)
                    Spacer(Modifier.height(8.dp))
                    Text("Sin unidades para este filtro",
                        style = MaterialTheme.typography.bodyLarge,
                        color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        } else {
            LazyColumn(
                contentPadding      = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                item {
                    Text("${unidades.size} unidad(es)",
                        style    = MaterialTheme.typography.labelSmall,
                        color    = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(bottom = 4.dp))
                }
                items(unidades, key = { it.id }) { unidad ->
                    // TarjetaUnidadCompleta con TODOS los callbacks conectados
                    TarjetaUnidadCompleta(
                        unidad   = unidad,
                        onFavorito = { onFavorito(unidad.id) },
                        onUbicar   = { onUbicar(unidad.nombre) },
                        onRetirar  = { onRetirar(unidad) }
                    )
                }
                item { Spacer(Modifier.height(100.dp)) }
            }
        }
    }
}

// TarjetaUnidad extendida con botón de retirar
@Composable
private fun TarjetaUnidadCompleta(
    unidad:  UnidadTransporte,
    onFavorito: () -> Unit,
    onUbicar:  () -> Unit,
    onRetirar: () -> Unit
) {
    ElevatedCard(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier          = Modifier.padding(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(52.dp)
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.primaryContainer),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    unidad.nombre.first().uppercase(),
                    style      = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color      = MaterialTheme.colorScheme.onPrimaryContainer
                )
            }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(unidad.nombre, fontWeight = FontWeight.SemiBold,
                    style = MaterialTheme.typography.titleSmall)
                Text(unidad.ruta,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text("${unidad.placa} · ${unidad.tipo}",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            IconButton(onClick = onFavorito) {
                Icon(
                    if (unidad.favorita) Icons.Default.Favorite else Icons.Default.FavoriteBorder,
                    null,
                    tint = if (unidad.favorita) MaterialTheme.colorScheme.error
                    else MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            IconButton(onClick = onUbicar) {
                Icon(Icons.Default.LocationOn, null,
                    tint = MaterialTheme.colorScheme.primary)
            }
            IconButton(onClick = onRetirar) {
                Icon(Icons.Default.Delete, null,
                    tint = MaterialTheme.colorScheme.error)
            }
        }
    }
}

// ── Diálogo personalizado: formulario de nueva unidad ──────────────────────
@Composable
private fun DialogNuevaUnidad(
    onDismiss: () -> Unit,
    onGuardar: (UnidadTransporte) -> Unit
) {
    var nombre   by remember { mutableStateOf("") }
    var ruta    by remember { mutableStateOf("") }
    var placa by remember { mutableStateOf("") }

    val nombreValido   = nombre.trim().length >= 2
    var tipo     by remember { mutableStateOf(tiposDeUnidad.first()) }

    val rutaValida    = ruta.contains("–") || ruta.contains("-")   // "Origen – Destino"
    val placaValida = REGEX_PLACA.matches(placa.trim().uppercase())
    val valido         = nombreValido && rutaValida && placaValida

    // Dialog (no AlertDialog) → contenido completamente personalizado
    Dialog(onDismissRequest = onDismiss) {
        Card(modifier = Modifier.fillMaxWidth()) {
            Column(
                modifier            = Modifier.padding(24.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text("Nueva unidad",
                    style      = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold)

                OutlinedTextField(
                    value           = nombre,
                    onValueChange   = { nombre = it },
                    label           = { Text("Código (ej. Trole-06)") },
                    leadingIcon     = { Icon(Icons.Default.DirectionsBus, null) },
                    isError         = nombre.isNotEmpty() && !nombreValido,
                    singleLine      = true,
                    modifier        = Modifier.fillMaxWidth(),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next)
                )

                OutlinedTextField(
                    value           = ruta,
                    onValueChange   = { ruta = it },
                    label           = { Text("Ruta (Origen – Destino)") },
                    leadingIcon     = { Icon(Icons.Default.Place, null) },
                    isError         = ruta.isNotEmpty() && !rutaValida,
                    singleLine      = true,
                    modifier        = Modifier.fillMaxWidth(),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next)
                )

                OutlinedTextField(
                    value           = placa,
                    onValueChange   = { placa = it },
                    label           = { Text("Placa (PQA-1234)") },
                    leadingIcon     = { Icon(Icons.Default.Badge, null) },
                    isError         = placa.isNotEmpty() && !placaValida,
                    singleLine      = true,
                    modifier        = Modifier.fillMaxWidth(),
                    keyboardOptions = KeyboardOptions(
                        keyboardType = KeyboardType.Ascii,
                        imeAction    = ImeAction.Done
                    )
                )

                Text("Tipo de unidad", style = MaterialTheme.typography.labelLarge)
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(tiposDeUnidad) { t ->
                        FilterChip(
                            selected = tipo == t,
                            onClick  = { tipo = t },
                            label    = { Text(t) }
                        )
                    }
                }

                Row(
                    modifier              = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End,
                    verticalAlignment     = Alignment.CenterVertically
                ) {
                    TextButton(onClick = onDismiss) { Text("Cancelar") }
                    Spacer(Modifier.width(8.dp))
                    Button(
                        onClick  = {
                            onGuardar(
                                UnidadTransporte(
                                    id       = System.currentTimeMillis().toInt(),
                                    nombre   = nombre.trim(),
                                    ruta    = ruta.trim(),
                                    placa = placa.trim().uppercase(),
                                    tipo     = tipo
                                )
                            )
                        },
                        enabled  = valido
                    ) { Text("Guardar") }
                }
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
fun Paso06_PreviewMp() {
    MaterialTheme { Paso06_DialogosScreenMp() }
}