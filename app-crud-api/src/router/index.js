import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '@/views/DashboardView.vue'
import ProductListView from '../views/ProductListView.vue';
import ProductCreateView from '../views/ProductCreateView.vue';
import ProductEditView from '../views/ProductEditView.vue';
import LoginView from '@/views/LoginView.vue'
import authService from '@/services/authService'

const routes = [
  { path: '/', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/dashboard', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/products', name: 'ProductList', component: ProductListView, meta: { requiresAuth: true } },
  { path: '/products/new', name: 'ProductCreate', component: ProductCreateView, meta: { requiresAuth: true } },
  { path: '/products/edit/:id', name: 'ProductEdit', component: ProductEditView, meta: { requiresAuth: true } },
  { path: '/login', name: 'Login', component: LoginView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta && to.meta.requiresAuth && !authService.isAuthenticated()) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router