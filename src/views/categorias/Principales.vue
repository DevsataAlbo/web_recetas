<template>
  <div class="row">
    <div class="col-12 mb-4">
      <h3>
        <i class="bi bi-egg-fried"></i> Platos Principales
      </h3>
      <p class="text-muted">{{ recetasPrincipales.length }} receta(s) encontrada(s)</p>
    </div>

    <div
      v-for="receta in recetasPrincipales"
      :key="receta.id"
      class="col-md-4 mb-4">
      <div class="card recipe-card shadow-sm h-100">
        <img :src="receta.imagen" class="card-img-top" :alt="receta.nombre">
        <div class="card-body">
          <h5 class="card-title">{{ receta.nombre }}</h5>
          <p class="card-text text-muted">{{ receta.descripcion }}</p>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="badge bg-warning text-dark">{{ receta.dificultad }}</span>
            <small class="text-muted">
              <i class="bi bi-clock"></i> {{ receta.tiempo }}
            </small>
          </div>
          <router-link
            :to="`/receta/${receta.id}`"
            class="btn btn-primary w-100">
            Ver Receta
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { recetas } from '../../data/recetas'

const recetasPrincipales = computed(() => {
  return recetas.filter(r => r.categoria === 'principales')
})
</script>

<style scoped>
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
</style>
