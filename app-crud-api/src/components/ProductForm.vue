<template>
  <form @submit.prevent="onSubmit">
    <div class="mb-3">
      <label class="form-label">Título</label>
      <input v-model="local.title" class="form-control" />
      <div v-if="errors.title" class="text-danger small">{{ errors.title }}</div>
    </div>

    <div class="mb-3 row">
      <div class="col">
        <label class="form-label">Precio</label>
        <input v-model.number="local.price" type="number" step="0.01" min="0" class="form-control" />
        <div v-if="errors.price" class="text-danger small">{{ errors.price }}</div>
      </div>
      <div class="col">
        <label class="form-label">Categoría</label>
        <input v-model="local.category" class="form-control" />
        <div v-if="errors.category" class="text-danger small">{{ errors.category }}</div>
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label">Descripción</label>
      <textarea v-model="local.description" rows="3" class="form-control"></textarea>
    </div>

    <div class="d-flex justify-content-end">
      <button type="button" class="btn btn-secondary me-2" @click="$emit('cancel')">Cancelar</button>
      <button type="submit" class="btn btn-primary" :disabled="saving">
        <span v-if="saving" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        Guardar
      </button>
    </div>
  </form>
</template>

<script>
import { reactive, toRefs, watch } from 'vue'
import { validate as validateYup } from 'yup'
import * as yup from 'yup'

const schema = yup.object({
  title: yup.string().required('El título es requerido'),
  price: yup.number().typeError('Precio inválido').required('El precio es requerido').min(0, 'El precio no puede ser negativo'),
  category: yup.string().required('La categoría es requerida'),
  description: yup.string().optional()
})

export default {
  props: {
    product: {
      type: Object,
      default: null
    },
    saving: {
      type: Boolean,
      default: false
    }
  },
  setup(props, { emit }) {
    const local = reactive({
      title: '',
      price: null,
      category: '',
      description: ''
    })

    const errors = reactive({})

    const resetFromProps = () => {
      if (props.product) {
        local.title = props.product.title ?? ''
        local.price = props.product.price ?? null
        local.category = props.product.category ?? ''
        local.description = props.product.description ?? ''
      } else {
        local.title = ''
        local.price = null
        local.category = ''
        local.description = ''
      }
    }

    watch(() => props.product, resetFromProps, { immediate: true })

    async function onSubmit() {
      // validar con yup
      try {
        errors.title = null
        errors.price = null
        errors.category = null
        await schema.validate({ ...local }, { abortEarly: false })
        emit('save', { ...local })
      } catch (err) {
        if (err.inner && err.inner.length) {
          err.inner.forEach(e => { errors[e.path] = e.message })
        } else if (err.path) {
          errors[err.path] = err.message
        }
      }
    }

    return { ...toRefs(local), local, onSubmit, errors }
  }
}
</script>