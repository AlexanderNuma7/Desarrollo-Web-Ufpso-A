<template>
  <form @submit.prevent="onSubmit">
    <div class="mb-3">
      <label class="form-label">Título</label>
      <input name="title" v-model="title" class="form-control" />
      <div v-if="titleError" class="text-danger small">{{ titleError }}</div>
    </div>

    <div class="mb-3 row">
      <div class="col">
        <label class="form-label">Precio</label>
        <input name="price" v-model.number="price" type="number" step="0.01" min="0" class="form-control" />
        <div v-if="priceError" class="text-danger small">{{ priceError }}</div>
      </div>
      <div class="col">
        <label class="form-label">Categoría</label>
        <input name="category" v-model="category" class="form-control" />
        <div v-if="categoryError" class="text-danger small">{{ categoryError }}</div>
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label">Descripción</label>
      <textarea name="description" v-model="description" rows="3" class="form-control"></textarea>
    </div>

    <div class="mb-3">
      <label class="form-label">Fecha</label>
      <input name="releaseDate" v-model="releaseDate" type="date" class="form-control" />
      <div v-if="releaseDateError" class="text-danger small">{{ releaseDateError }}</div>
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
import { watch } from 'vue'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'

const schema = yup.object({
  title: yup.string().required('El título es requerido'),
  price: yup.number().typeError('Precio inválido').required('El precio es requerido').min(0, 'El precio no puede ser negativo'),
  category: yup.string().required('La categoría es requerida'),
  description: yup.string().optional(),
  releaseDate: yup.date().required('La fecha es requerida').min(new Date('2000-01-01'), 'La fecha es muy antigua').max(new Date(), 'La fecha no puede ser futura')
})

export default {
  emits: ['save','cancel'],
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
    const initial = {
      title: '',
      price: null,
      category: '',
      description: '',
      releaseDate: ''
    }

    const { handleSubmit, setFieldValue } = useForm({
      validationSchema: schema,
      initialValues: initial
    })

    const { value: title, errorMessage: titleError } = useField('title')
    const { value: price, errorMessage: priceError } = useField('price')
    const { value: category, errorMessage: categoryError } = useField('category')
    const { value: description, errorMessage: descriptionError } = useField('description')
    const { value: releaseDate, errorMessage: releaseDateError } = useField('releaseDate')

    const resetFromProps = () => {
      if (props.product) {
        setFieldValue('title', props.product.title ?? '')
        setFieldValue('price', props.product.price ?? null)
        setFieldValue('category', props.product.category ?? '')
        setFieldValue('description', props.product.description ?? '')
        setFieldValue('releaseDate', props.product.releaseDate ?? '')
      } else {
        setFieldValue('title', initial.title)
        setFieldValue('price', initial.price)
        setFieldValue('category', initial.category)
        setFieldValue('description', initial.description)
        setFieldValue('releaseDate', initial.releaseDate)
      }
    }

    watch(() => props.product, resetFromProps, { immediate: true })

    const onValid = (vals) => {
      emit('save', { ...vals })
    }

    const onInvalid = () => {
      // validation failed; errors are exposed via errorMessage refs
    }

    const onSubmit = handleSubmit(onValid, onInvalid)

    return { title, price, category, description, releaseDate, titleError, priceError, categoryError, descriptionError, releaseDateError, onSubmit }
  }
}
</script>