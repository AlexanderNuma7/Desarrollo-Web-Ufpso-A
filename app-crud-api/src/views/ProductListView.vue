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
      <button class="btn btn-success" @click="openCreate">Agregar producto</button>
    </div>
    
    <!-- Modal -->
    <div v-if="showModal" class="modal fade show d-block" tabindex="-1" style="background: rgba(0,0,0,0.5);">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEditing ? 'Editar producto' : 'Crear producto' }}</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>
          <div class="modal-body">
            <div v-if="error" class="alert alert-danger">{{ error }}</div>
            <ProductForm :product="modalProduct" :saving="saving" @save="submitModal" @cancel="closeModal" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SidebarComponent from '@/components/SidebarComponent.vue';
import { ref, computed, onMounted } from 'vue'
import productService from '@/services/productService'
import ProductTable from '@/components/ProductTable.vue'
import ProductForm from '@/components/ProductForm.vue'
import { useRouter } from 'vue-router'

export default {
  components: { ProductTable, SidebarComponent },
  setup() {
    const products = ref([])
    const search = ref('')
    const error = ref(null)
    const success = ref(null)
    const showModal = ref(false)
    const modalProduct = ref(null)
    const isEditing = ref(false)
    const saving = ref(false)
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
      const p = products.value.find(x => x.id === id)
      modalProduct.value = p ? { ...p } : null
      isEditing.value = true
      showModal.value = true
    }

    const openCreate = () => {
      modalProduct.value = null
      isEditing.value = false
      showModal.value = true
    }

    const closeModal = () => {
      showModal.value = false
      modalProduct.value = null
      error.value = null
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

    const submitModal = async (payload) => {
      saving.value = true
      error.value = null
      try {
        if (isEditing.value && modalProduct.value && modalProduct.value.id) {
          await productService.updateProduct(modalProduct.value.id, payload)
          success.value = 'Producto actualizado'
        } else {
          await productService.createProduct(payload)
          success.value = 'Producto creado'
        }
        await load()
        closeModal()
      } catch (err) {
        error.value = 'Error guardando producto'
        console.error(err)
      } finally {
        saving.value = false
      }
    }

    onMounted(load)

    return { products, search, filteredProducts, error, success, goEdit, openCreate, handleDelete, showModal, modalProduct, isEditing, closeModal, submitModal, saving }
  }
}
</script>