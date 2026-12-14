package com.ute.techdash.notificaciones

import android.util.Log
import com.google.firebase.messaging.FirebaseMessaging
import com.ute.techdash.ui.utils.PreferenciasRepository
import kotlinx.coroutines.tasks.await

class TokenFcmRepository(
    private val preferencias: PreferenciasRepository  // DataStore de página 19
) {

    // Obtener token actual
    suspend fun obtenerToken(): String? {
        return try {
            val token = FirebaseMessaging.getInstance().token.await()
            preferencias.guardarTokenFcm(token)
            token
        } catch (e: Exception) {
            Log.w("TechDash", "No se pudo obtener el token FCM: ${e.message}")
            null
        }
    }

    // Suscribirse a un topic (broadcast a grupos de usuarios)
    suspend fun suscribirA(topic: String) {
        try {
            FirebaseMessaging.getInstance().subscribeToTopic(topic).await()
            Log.d("TechDash", "Suscrito al topic: $topic")
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    suspend fun desuscribirDe(topic: String) {
        try {
            FirebaseMessaging.getInstance().unsubscribeFromTopic(topic).await()
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
}
