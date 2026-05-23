<template>
  <!-- Barra superior -->
    <SidebarComponent />
  <div class="flex-grow-1 p-4 bg-light">
    <h2>Productos</h2>
    <div class="row mb-3">
      <div class="col-md-6">
        <input v-model="search" type="text" class="form-control" placeholder="Buscar por título" />
      </div>
    </div>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <div v-if="success" class="alert alert-success">{{ success }}</div>

    <ProductTable
      :products="filteredProducts"
      @edit="goEdit"
      @delete="handleDelete"
    />
    <div v-if="!filteredProducts.length && !error" class="alert alert-info">No se encontraron productos que coincidan con la búsqueda.</div>

    <div class="mt-3">
      <button class="btn btn-success" @click="goCreate">Agregar producto</button>
    </div>
  </div>
</template>

<script>
import SidebarComponent from '@/components/SidebarComponent.vue';
import { ref, computed, onMounted } from 'vue'
import productService from '@/services/productService'
import ProductTable from '@/components/ProductTable.vue'
import { useRouter } from 'vue-router'

export default {
  components: { ProductTable, SidebarComponent },
  setup() {
    const products = ref([])
    const search = ref('')
    const error = ref(null)
    const success = ref(null)
    const router = useRouter()

    const filteredProducts = computed(() => {
      const term = search.value.trim().toLowerCase()
      if (!term) return products.value
      return products.value.filter(p => p.title?.toLowerCase().includes(term))
    })

    const load = async () => {
      error.value = null
      try {
        const res = await productService.getAllProducts()
        products.value = res.data
      } catch (err) {
        error.value = 'Error cargando productos'
        console.error(err)
      }
    }

    const goEdit = (id) => {
      router.push({ name: 'ProductEdit', params: { id } })
    }

    const goCreate = () => {
      router.push({ name: 'ProductCreate' })
    }

    const handleDelete = async (id) => {
      error.value = null
      success.value = null
      try {
        await productService.deleteProduct(id)
        success.value = 'Producto eliminado correctamente'
        await load()
      } catch (err) {
        error.value = 'Error eliminando producto'
        console.error(err)
      }
    }

    onMounted(load)

    return { products, search, filteredProducts, error, success, goEdit, goCreate, handleDelete }
  }
}
</script>