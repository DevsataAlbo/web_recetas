<template>
  <div class="container mt-5">
    <div v-if="autor" class="row">
      <!-- Perfil del autor -->
      <div class="col-md-4 mb-4">
        <div class="card shadow-sm text-center">
          <div class="card-body p-4">
            <img :src="autor.avatar" :alt="autor.nombre" class="avatar mb-3">
            <h3 class="card-title">{{ autor.nombre }}</h3>
            <p class="text-muted mb-3">{{ autor.especialidad }}</p>
            <div class="mb-3">
              <span class="badge bg-primary me-2">
                <i class="bi bi-clock-history"></i> {{ autor.experiencia }}
              </span>
              <span class="badge bg-success">
                <i class="bi bi-book"></i> {{ autor.recetasPublicadas }} recetas
              </span>
            </div>
            <p class="card-text">{{ autor.descripcion }}</p>
          </div>
        </div>
      </div>

      <!-- Recetas del autor -->
      <div class="col-md-8">
        <h3 class="mb-4">
          <i class="bi bi-collection"></i> Recetas de {{ autor.nombre }}
        </h3>

        <div v-if="recetasAutor.length > 0" class="row">
          <div
            v-for="receta in recetasAutor"
            :key="receta.id"
            class="col-md-6 mb-4">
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
                <router-link
                  :to="`/receta/${receta.id}`"
                  class="btn btn-outline-primary w-100">
                  Ver Receta
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="alert alert-info">
          <i class="bi bi-info-circle"></i>
          Este autor aún no ha publicado recetas
        </div>

        <router-link to="/" class="btn btn-outline-secondary mt-3">
          <i class="bi bi-arrow-left"></i> Volver al Inicio
        </router-link>
      </div>
    </div>

    <!-- Mensaje si no se encuentra el autor -->
    <div v-else class="row">
      <div class="col-12">
        <div class="alert alert-danger text-center">
          <i class="bi bi-exclamation-triangle" style="font-size: 3rem;"></i>
          <h4 class="mt-3">Autor no encontrado</h4>
          <p>El autor "{{ nombre }}" no existe en nuestra base de datos</p>
          <router-link to="/" class="btn btn-primary mt-3">
            Volver al Inicio
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { autores, recetas } from '../data/recetas'

// Recibe el nombre como prop desde la ruta
const props = defineProps({
  nombre: {
    type: String,
    required: true
  }
})

// Buscar el autor por nombre
const autor = computed(() => {
  return autores.find(a => a.nombre === props.nombre)
})

// Buscar todas las recetas del autor
const recetasAutor = computed(() => {
  return recetas.filter(r => r.autor === props.nombre)
})
</script>

<style scoped>
.avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #0d6efd;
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
</style>
