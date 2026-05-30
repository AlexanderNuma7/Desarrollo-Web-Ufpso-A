import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ProductForm from '../../src/components/ProductForm.vue'

describe('ProductForm.vue', () => {
  it('muestra errores de validación y emite save cuando es válido', async () => {
    const wrapper = mount(ProductForm)

    // intentar enviar vacío => errores
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.html()).toContain('El título es requerido')

    // completar campos válidos
    await wrapper.find('input[type="number"]').setValue(10)
    const inputs = wrapper.findAll('input')
    await inputs[0].setValue('Producto prueba')
    await inputs[2].setValue('Categoría')

    await wrapper.find('form').trigger('submit.prevent')
    // espera que emita save
    expect(wrapper.emitted('save')).toBeTruthy()
  })
})
