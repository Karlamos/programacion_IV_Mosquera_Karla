package com.mosquera.shopapp.data.repository

import com.mosquera.shopapp.data.local.TokenDataStore
import com.mosquera.shopapp.data.remote.api.AuthApi
import com.mosquera.shopapp.data.remote.dto.LoginRequest
import com.mosquera.shopapp.data.remote.dto.LogoutRequest
import com.mosquera.shopapp.data.remote.dto.RegisterRequest
import com.mosquera.shopapp.data.remote.parseApiError
import com.mosquera.shopapp.domain.model.LoggedUser
import kotlinx.coroutines.flow.first
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class AuthRepositoryImpl @Inject constructor(
    private val api: AuthApi,
    private val tokenDataStore: TokenDataStore,
) : AuthRepository {

    override suspend fun login(username: String, password: String): Result<LoggedUser> =
        runCatching {
            val response = api.login(LoginRequest(username, password))
            if (response.isSuccessful) {
                val dto = response.body()!!
                tokenDataStore.saveTokens(dto.access, dto.refresh)
                tokenDataStore.saveUser(dto.userId, dto.username, dto.email, dto.isStaff)
                LoggedUser(
                    id = dto.userId,
                    username = dto.username,
                    email = dto.email,
                    isStaff = dto.isStaff,
                )
            } else {
                throw parseApiError(response.code(), response.errorBody())
            }
        }

    override suspend fun register(
        username: String,
        email: String,
        password: String,
        password2: String,
    ): Result<LoggedUser> = runCatching {
        val response = api.register(RegisterRequest(username, email, password, password2))
        if (response.isSuccessful) {
            val dto = response.body()!!
            tokenDataStore.saveTokens(dto.access, dto.refresh)
            tokenDataStore.saveUser(dto.userId, dto.username, dto.email, dto.isStaff)
            LoggedUser(
                id = dto.userId,
                username = dto.username,
                email = dto.email,
                isStaff = dto.isStaff,
            )
        } else {
            throw parseApiError(response.code(), response.errorBody())
        }
    }

    override suspend fun logout(): Result<Unit> = runCatching {
        val refresh = tokenDataStore.getRefreshToken()
        if (refresh != null) {
            val response = api.logout(LogoutRequest(refresh))
            if (!response.isSuccessful) {
                throw parseApiError(response.code(), response.errorBody())
            }
        }
        tokenDataStore.clearSession()
    }

    override suspend fun getStoredUser(): TokenDataStore.UserSnapshot? =
        tokenDataStore.userSnapshot.first()

    override suspend fun isLoggedIn(): Boolean = tokenDataStore.isLoggedIn.first()
}
