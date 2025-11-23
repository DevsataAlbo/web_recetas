<template>
  <div class="container mt-5">
    <div v-if="receta" class="row">
      <!-- Imagen de la receta -->
      <div class="col-md-6 mb-4">
        <img :src="receta.imagen" :alt="receta.nombre" class="img-fluid rounded shadow">
      </div>

      <!-- Información de la receta -->
      <div class="col-md-6">
        <div class="card shadow-sm">
          <div class="card-body">
            <h1 class="card-title mb-3">{{ receta.nombre }}</h1>

            <div class="mb-3">
              <span class="badge bg-primary me-2">{{ receta.categoria }}</span>
              <span class="badge bg-warning text-dark">{{ receta.dificultad }}</span>
            </div>

            <p class="lead">{{ receta.descripcion }}</p>

            <div class="mb-3">
              <strong>
                <i class="bi bi-clock"></i> Tiempo de preparación:
              </strong>
              {{ receta.tiempo }}
            </div>

            <div class="mb-3">
              <strong>
                <i class="bi bi-person"></i> Autor:
              </strong>
              <router-link :to="`/autor/${receta.autor}`" class="link-primary">
                {{ receta.autor }}
              </router-link>
            </div>

            <hr>

            <h4 class="mb-3">
              <i class="bi bi-list-check"></i> Ingredientes
            </h4>
            <ul class="list-group list-group-flush mb-4">
              <li
                v-for="(ingrediente, index) in receta.ingredientes"
                :key="index"
                class="list-group-item">
                <i class="bi bi-check-circle text-success"></i> {{ ingrediente }}
              </li>
            </ul>

            <div class="d-grid gap-2">
              <button class="btn btn-success btn-lg">
                <i class="bi bi-heart"></i> Guardar en Favoritos
              </button>
              <router-link to="/categorias" class="btn btn-outline-secondary">
                <i class="bi bi-arrow-left"></i> Volver a Categorías
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Mensaje si no se encuentra la receta -->
    <div v-else class="row">
      <div class="col-12">
        <div class="alert alert-danger text-center">
          <i class="bi bi-exclamation-triangle" style="font-size: 3rem;"></i>
          <h4 class="mt-3">Receta no encontrada</h4>
          <p>La receta con ID "{{ id }}" no existe</p>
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
import { recetas } from '../data/recetas'

// Recibe el ID como prop desde la ruta
const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

// Buscar la receta por ID
const receta = computed(() => {
  return recetas.find(r => r.id === parseInt(props.id))
})
</script>

<style scoped>
.img-fluid {
  max-height: 500px;
  object-fit: cover;
  width: 100%;
}

.list-group-item {
  border: none;
  padding: 0.75rem 0;
}

.link-primary {
  text-decoration: none;
  font-weight: 600;
}

.link-primary:hover {
  text-decoration: underline;
}
</style>
