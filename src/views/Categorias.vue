<template>
  <div class="container mt-5">
    <h1 class="mb-4">
      <i class="bi bi-grid"></i> Categorías de Recetas
    </h1>

    <!-- Navegación de subcategorías -->
    <div class="row mb-4">
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body">
            <div class="btn-group" role="group">
              <router-link
                to="/categorias/postres"
                class="btn btn-outline-primary"
                active-class="active">
                <i class="bi bi-cake2"></i> Postres
              </router-link>
              <router-link
                to="/categorias/bebidas"
                class="btn btn-outline-primary"
                active-class="active">
                <i class="bi bi-cup-straw"></i> Bebidas
              </router-link>
              <router-link
                to="/categorias/principales"
                class="btn btn-outline-primary"
                active-class="active">
                <i class="bi bi-egg-fried"></i> Platos Principales
              </router-link>
              <router-link
                to="/categorias/ensaladas"
                class="btn btn-outline-primary"
                active-class="active">
                <i class="bi bi-flower3"></i> Ensaladas
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Vista anidada para subcategorías -->
    <router-view></router-view>

    <!-- Mensaje si no hay subcategoría seleccionada -->
    <div v-if="!$route.params || !$route.params.id" class="row">
      <div class="col-12">
        <div class="alert alert-info text-center">
          <i class="bi bi-info-circle" style="font-size: 3rem;"></i>
          <h4 class="mt-3">Selecciona una categoría</h4>
          <p>Elige una categoría arriba para ver las recetas disponibles</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.btn-group .btn {
  padding: 0.75rem 1.5rem;
  font-weight: 500;
}

.btn-group .btn.active {
  background-color: #0d6efd;
  color: white;
  border-color: #0d6efd;
}

@media (max-width: 768px) {
  .btn-group {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .btn-group .btn {
    border-radius: 0.375rem !important;
    margin-bottom: 0.5rem;
  }
}
</style>
