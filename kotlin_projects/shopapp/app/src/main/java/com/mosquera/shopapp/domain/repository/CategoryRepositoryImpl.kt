package com.mosquera.shopapp.domain.repository

import com.mosquera.shopapp.data.remote.api.CategoryApi
import com.mosquera.shopapp.data.remote.dto.toDomain
import com.mosquera.shopapp.data.remote.dto.toRequest
import com.mosquera.shopapp.domain.model.Category
import com.mosquera.shopapp.domain.model.CategoryPayload
import com.mosquera.shopapp.domain.repository.CategoryRepository
import javax.inject.Inject
import javax.inject.Singleton
import com.mosquera.shopapp.data.remote.parseApiError

@Singleton
class CategoryRepositoryImpl @Inject constructor(
    private val api: CategoryApi,
) : CategoryRepository {

    override suspend fun getCategories(): Result<List<Category>> = runCatching {
        val response = api.getCategories()
        if (response.isSuccessful) {
            response.body()!!.results.map { it.toDomain() }
        } else {
            throw parseApiError(response.code(), response.errorBody())
        }
    }

    override suspend fun getCategory(id: Int): Result<Category> = runCatching {
        val response = api.getCategory(id)
        if (response.isSuccessful) response.body()!!.toDomain()
        else throw parseApiError(response.code(), response.errorBody())
    }

    override suspend fun createCategory(payload: CategoryPayload): Result<Category> = runCatching {
        val response = api.createCategory(payload.toRequest())
        if (response.isSuccessful) response.body()!!.toDomain()
        else throw parseApiError(response.code(), response.errorBody())
    }

    override suspend fun updateCategory(id: Int, payload: CategoryPayload): Result<Category> =
        runCatching {
            val response = api.updateCategory(id, payload.toRequest())
            if (response.isSuccessful) response.body()!!.toDomain()
            else throw parseApiError(response.code(), response.errorBody())
        }

    override suspend fun deleteCategory(id: Int): Result<Unit> = runCatching {
        val response = api.deleteCategory(id)
        if (!response.isSuccessful) throw parseApiError(response.code(), response.errorBody())
    }
}