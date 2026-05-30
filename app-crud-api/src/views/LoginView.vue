<template>
  <SidebarComponent />
  <div class="flex-grow-1 p-4 bg-light">
    <h3>Iniciar sesión (simulado)</h3>

    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <form @submit.prevent="submit" style="max-width:400px;">
      <div class="mb-3">
        <label class="form-label">Usuario</label>
        <input v-model="user" class="form-control" />
      </div>
      <div class="mb-3">
        <label class="form-label">Contraseña</label>
        <input v-model="pass" type="password" class="form-control" />
      </div>
      <button class="btn btn-primary">Ingresar</button>
    </form>
  </div>
</template>

<script>
import SidebarComponent from '@/components/SidebarComponent.vue'
import authService from '@/services/authService'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  components: { SidebarComponent },
  setup() {
    const user = ref('')
    const pass = ref('')
    const error = ref(null)
    const router = useRouter()

    const submit = async () => {
      try {
        await authService.login(user.value, pass.value)
        router.push({ name: 'ProductList' })
      } catch (err) {
        error.value = 'Error en autenticación'
      }
    }

    return { user, pass, error, submit }
  }
}
</script>
