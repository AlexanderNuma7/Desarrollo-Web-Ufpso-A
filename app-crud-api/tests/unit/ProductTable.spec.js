import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ProductTable from '../../src/components/ProductTable.vue'

describe('ProductTable.vue', () => {
  it('muestra productos y emite eventos edit/delete', async () => {
    const products = [ { id:1, title:'A', price:10, category:'X' } ]
    const wrapper = mount(ProductTable, { props: { products } })

    expect(wrapper.html()).toContain('A')

    await wrapper.find('button.btn-primary').trigger('click')
    expect(wrapper.emitted('edit')).toBeTruthy()

    await wrapper.find('button.btn-danger').trigger('click')
    expect(wrapper.emitted('delete')).toBeTruthy()
  })
})
