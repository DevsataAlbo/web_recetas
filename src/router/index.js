import { createRouter, createWebHistory } from 'vue-router'
import Inicio from '../views/Inicio.vue'
import Categorias from '../views/Categorias.vue'
import DetalleReceta from '../views/DetalleReceta.vue'
import PerfilAutor from '../views/PerfilAutor.vue'
import Postres from '../views/categorias/Postres.vue'
import Bebidas from '../views/categorias/Bebidas.vue'
import Principales from '../views/categorias/Principales.vue'
import Ensaladas from '../views/categorias/Ensaladas.vue'

const routes = [
  {
    path: '/',
    name: 'Inicio',
    component: Inicio
  },
  {
    path: '/inicio',
    redirect: '/'  // Redirección con alias
  },
  {
    path: '/categorias',
    name: 'Categorias',
    component: Categorias,
    // Rutas anidadas
    children: [
      {
        path: 'postres',
        name: 'Postres',
        component: Postres
      },
      {
        path: 'bebidas',
        name: 'Bebidas',
        component: Bebidas
      },
      {
        path: 'principales',
        name: 'Principales',
        component: Principales
      },
      {
        path: 'ensaladas',
        name: 'Ensaladas',
        component: Ensaladas
      }
    ]
  },
  {
    path: '/receta/:id',
    name: 'DetalleReceta',
    component: DetalleReceta,
    props: true  // Habilita props para pasar el parámetro id como prop
  },
  {
    path: '/autor/:nombre',
    name: 'PerfilAutor',
    component: PerfilAutor,
    props: true  // Habilita props para pasar el nombre como prop
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
