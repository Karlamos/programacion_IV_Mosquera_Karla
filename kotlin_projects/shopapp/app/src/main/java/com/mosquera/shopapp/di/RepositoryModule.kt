package com.mosquera.shopapp.di

import com.mosquera.shopapp.data.repository.AuthRepository
import com.mosquera.shopapp.data.repository.AuthRepositoryImpl
import com.mosquera.shopapp.domain.repository.CategoryRepository
import com.mosquera.shopapp.domain.repository.CategoryRepositoryImpl
import dagger.Binds
import dagger.Module
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

@Module
@InstallIn(SingletonComponent::class)
abstract class RepositoryModule {

    @Binds
    @Singleton
    abstract fun bindAuthRepository(impl: AuthRepositoryImpl): AuthRepository

    @Binds
    @Singleton
    abstract fun bindCategoryRepository(impl: CategoryRepositoryImpl): CategoryRepository
}
