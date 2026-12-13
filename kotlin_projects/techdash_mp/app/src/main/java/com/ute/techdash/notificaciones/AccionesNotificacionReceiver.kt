package com.ute.techdash.notificaciones

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log

// Recibe las acciones de los botones de notificación
class AccionesNotificacionReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val tareaId = intent.getIntExtra("tarea_id", -1)
        val notifId = intent.getIntExtra("notif_id", -1)

        when (intent.action) {
            "COMPLETAR_TAREA" -> {
                // Aquí actualizarías la BD con Room
                Log.d("TechDash", "Tarea $tareaId marcada como completada desde notificación")
                NotificacionesHelper.cancelar(context, notifId)
            }
            "ELIMINAR_TAREA" -> {
                Log.d("TechDash", "Tarea $tareaId eliminada desde notificación")
                NotificacionesHelper.cancelar(context, notifId)
            }
        }
    }
}
