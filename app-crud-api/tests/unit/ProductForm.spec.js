import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ProductForm from '../../src/components/ProductForm.vue'

describe('ProductForm.vue', () => {
  it('muestra errores de validación y emite save cuando es válido', async () => {
    const wrapper = mount(ProductForm)

    // intentar enviar vacío => errores
    await wrapper.find('form').trigger('submit.prevent')
    await wrapper.vm.$nextTick()
    await wrapper.vm.$nextTick()
    // no debe emitir aún
    expect(wrapper.emitted('save')).toBeFalsy()

    // completar campos válidos
    await wrapper.find('input[name="price"]').setValue(10)
    await wrapper.find('input[name="title"]').setValue('Producto prueba')
    await wrapper.find('input[name="category"]').setValue('Categoría')
    await wrapper.find('input[name="releaseDate"]').setValue('2020-01-01')

    await wrapper.find('form').trigger('submit.prevent')
    await wrapper.vm.$nextTick()
    // esperar un ciclo adicional para que vee-validate complete
    await new Promise(r => setTimeout(r, 10))
    await wrapper.vm.$nextTick()
    // espera que emita save
    expect(wrapper.emitted('save')).toBeTruthy()
  })
})
