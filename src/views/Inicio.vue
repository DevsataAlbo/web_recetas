<template>
  <div class="container mt-5">
    <!-- Hero Section -->
    <div class="row mb-5">
      <div class="col-12">
        <div class="hero-section text-center p-5">
          <h1 class="display-3 mb-4">Bienvenido a Recetas Deliciosas</h1>
          <p class="lead mb-4">
            Descubre las mejores recetas de nuestros chefs expertos
          </p>
          <router-link to="/categorias" class="btn btn-primary btn-lg">
            <i class="bi bi-grid"></i> Explorar Categorías
          </router-link>
        </div>
      </div>
    </div>

    <!-- Recetas Destacadas -->
    <div class="row mb-5">
      <div class="col-12">
        <h2 class="mb-4">
          <i class="bi bi-star-fill text-warning"></i> Recetas Destacadas
        </h2>
      </div>
      <div
        v-for="receta in recetasDestacadas"
        :key="receta.id"
        class="col-md-4 mb-4">
        <div class="card recipe-card shadow-sm h-100">
          <img :src="receta.imagen" class="card-img-top" :alt="receta.nombre">
          <div class="card-body">
            <h5 class="card-title">{{ receta.nombre }}</h5>
            <p class="card-text text-muted">{{ receta.descripcion }}</p>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="badge bg-primary">{{ receta.categoria }}</span>
              <small class="text-muted">
                <i class="bi bi-clock"></i> {{ receta.tiempo }}
              </small>
            </div>
            <div class="d-grid gap-2">
              <router-link
                :to="`/receta/${receta.id}`"
                class="btn btn-outline-primary">
                Ver Receta
              </router-link>
              <router-link
                :to="`/autor/${receta.autor}`"
                class="btn btn-outline-secondary btn-sm">
                <i class="bi bi-person"></i> {{ receta.autor }}
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Categorías -->
    <div class="row">
      <div class="col-12">
        <h2 class="mb-4">
          <i class="bi bi-grid"></i> Explora por Categorías
        </h2>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <router-link to="/categorias/postres" class="category-card">
          <div class="card text-center shadow-sm">
            <div class="card-body">
              <i class="bi bi-cake2 category-icon"></i>
              <h5 class="mt-3">Postres</h5>
            </div>
          </div>
        </router-link>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <router-link to="/categorias/bebidas" class="category-card">
          <div class="card text-center shadow-sm">
            <div class="card-body">
              <i class="bi bi-cup-straw category-icon"></i>
              <h5 class="mt-3">Bebidas</h5>
            </div>
          </div>
        </router-link>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <router-link to="/categorias/principales" class="category-card">
          <div class="card text-center shadow-sm">
            <div class="card-body">
              <i class="bi bi-egg-fried category-icon"></i>
              <h5 class="mt-3">Platos Principales</h5>
            </div>
          </div>
        </router-link>
      </div>
      <div class="col-md-3 col-sm-6 mb-4">
        <router-link to="/categorias/ensaladas" class="category-card">
          <div class="card text-center shadow-sm">
            <div class="card-body">
              <i class="bi bi-flower3 category-icon"></i>
              <h5 class="mt-3">Ensaladas</h5>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { recetas } from '../data/recetas'

const recetasDestacadas = computed(() => recetas.slice(0, 3))
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 1rem;
}

.recipe-card {
  border-radius: 0.75rem;
  border: none;
  transition: all 0.3s ease;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.175) !important;
}

.card-img-top {
  height: 200px;
  object-fit: cover;
  border-radius: 0.75rem 0.75rem 0 0;
}

.category-card {
  text-decoration: none;
  color: inherit;
}

.category-card .card {
  border-radius: 0.75rem;
  border: none;
  transition: all 0.3s ease;
  cursor: pointer;
}

.category-card .card:hover {
  transform: translateY(-5px);
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.175) !important;
}

.category-icon {
  font-size: 3rem;
  color: #0d6efd;
}
</style>
