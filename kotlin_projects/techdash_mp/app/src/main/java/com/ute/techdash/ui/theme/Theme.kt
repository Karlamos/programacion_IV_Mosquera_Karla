package com.ute.techdash.ui.theme

import android.app.Activity
import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext

// Esquema claro — azul institucional de transporte, verde y amarillo señalética
private val DarkColorScheme = darkColorScheme(
    primary = AzulMP80,
    onPrimary = Color(0xFF002E60),
    primaryContainer = Color(0xFF004299),
    onPrimaryContainer = Color(0xFFD6E3FF),

    secondary = VerdeMP80,
    onSecondary = Color(0xFF003923),
    secondaryContainer = Color(0xFF00523A),
    onSecondaryContainer = Color(0xFFA9E8C8),

    tertiary = AmarilloMP80,
    onTertiary = Color(0xFF2A1700),
    tertiaryContainer = Color(0xFF573B00),
    onTertiaryContainer = Color(0xFFFFE7B0),

    background = Color(0xFF111418),
    onBackground = Color(0xFFE1E2E6),
    surface = Color(0xFF111418),
    onSurface = Color(0xFFE1E2E6)
)

// Esquema oscuro — mismos tonos en versión clara para contraste
private val LightColorScheme = lightColorScheme(
    primary = AzulMP40,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFD6E3FF),
    onPrimaryContainer = Color(0xFF001B3F),

    secondary = VerdeMP40,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFA9E8C8),
    onSecondaryContainer = Color(0xFF002113),

    tertiary = AmarilloMP40,
    onTertiary = Color.Black,
    tertiaryContainer = Color(0xFFFFE7B0),
    onTertiaryContainer = Color(0xFF2A1700),

    background = Color(0xFFF8F9FF),
    onBackground = Color(0xFF1A1C1E),
    surface = Color(0xFFF8F9FF),
    onSurface = Color(0xFF1A1C1E)
)

@Composable
fun TechDashTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    // dynamicColor desactivado para que se vea el tema de transporte público
    dynamicColor: Boolean = false,
    content: @Composable () -> Unit
) {
    val colorScheme = when {
        dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
            val context = LocalContext.current
            if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
        }

        darkTheme -> DarkColorScheme
        else -> LightColorScheme
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
