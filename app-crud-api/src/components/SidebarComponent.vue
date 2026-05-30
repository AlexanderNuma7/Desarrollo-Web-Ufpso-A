<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="navbar-brand ps-3">Panel</div>
    <ul class="navbar-nav">
      <li class="nav-item">
        <router-link class="nav-link" :to="{ name: 'ProductList' }">Productos</router-link>
      </li>
      <li class="nav-item">
        <router-link v-if="!logged" class="nav-link" :to="{ name: 'Login' }">Iniciar sesión</router-link>
        <a v-else @click="logout" class="nav-link">Cerrar sesión</a>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "SidebarComponent",
  data() {
    return { logged: !!localStorage.getItem('authenticated') }
  },
  methods: {
    logout() {
      localStorage.removeItem('authenticated')
      this.logged = false
      this.$router.push('/login')
    }
  },
};
</script>