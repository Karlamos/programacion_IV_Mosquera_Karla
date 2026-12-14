package com.ute.techdash.ui


import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.ute.techdash.ui.hardware.DashboardHardware
import com.ute.techdash.ui.hardware.gps.PantallaGPS
import com.ute.techdash.ui.hardware.sensores.PantallaSensores
import com.ute.techdash.ui.notificaciones.PantallaConfigFCM
import com.ute.techdash.ui.notificaciones.PantallaNotificacionesLocales
import com.ute.techdash.ui.media.PantallaStreaming
import com.ute.techdash.ui.tareas.PantallaTareas
import com.ute.techdash.ui.utils.ajustes.PantallaAjustes

@Composable
fun TechDashNavGraph() {
    val navController = rememberNavController()
    NavHost(navController, startDestination = "dashboard", modifier = Modifier.fillMaxSize()) {
        composable("dashboard") { PantallaDashboard(navController) }
        composable("gps")       { PantallaGPS() }
        composable("sensores")  { PantallaSensores() }
        composable("hardware")  { DashboardHardware() }
        composable("ajustes")   { PantallaAjustes() }
        composable("tareas")    { PantallaTareas() }    // ← nuevo (p19)
        composable("notificaciones") { PantallaNotificacionesLocales() }  // ← nuevo (p20)
        composable("config_fcm")     { PantallaConfigFCM() }              // ← nuevo (p20)
        composable("streaming")      { PantallaStreaming() }              // ← nuevo (p21)
    }
}
