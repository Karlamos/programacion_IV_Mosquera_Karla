package com.ute.techdash

import android.app.Application
import com.ute.techdash.notificaciones.crearCanalesNotificacion

// Application de la app — crea los canales de notificación al arrancar.
// Declarada en AndroidManifest con android:name=".TechDashApp"
class TechDashApp : Application() {
    override fun onCreate() {
        super.onCreate()
        crearCanalesNotificacion(this)
    }
}
