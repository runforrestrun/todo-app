import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import TodoInput from '../../src/components/TodoInput.vue'
import { useTodoStore } from '../../src/stores/todoStore'

describe('TodoInput.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should render input field and submit button', () => {
    const wrapper = mount(TodoInput)
    
    expect(wrapper.find('.input-field').exists()).toBe(true)
    expect(wrapper.find('.submit-btn').exists()).toBe(true)
  })

  it('should update input value when user types', async () => {
    const wrapper = mount(TodoInput)
    const input = wrapper.find('.input-field')
    
    await input.setValue('Buy groceries')
    
    expect(input.element.value).toBe('Buy groceries')
  })

  it('should add todo when submit button is clicked', async () => {
    const wrapper = mount(TodoInput)
    const store = useTodoStore()
    
    await wrapper.find('.input-field').setValue('Test todo')
    await wrapper.find('form').trigger('submit')
    
    expect(store.todos).toHaveLength(1)
    expect(store.todos[0].text).toBe('Test todo')
  })

  it('should clear input field after adding todo', async () => {
    const wrapper = mount(TodoInput)
    const input = wrapper.find('.input-field')
    
    await input.setValue('Test todo')
    await wrapper.find('form').trigger('submit')
    
    expect(input.element.value).toBe('')
  })

  it('should add todo on Enter key', async () => {
    const wrapper = mount(TodoInput)
    const store = useTodoStore()
    const input = wrapper.find('.input-field')
    
    await input.setValue('Test todo')
    await input.trigger('keydown.enter')
    
    expect(store.todos).toHaveLength(1)
    expect(input.element.value).toBe('')
  })

  it('should not add empty todos', async () => {
    const wrapper = mount(TodoInput)
    const store = useTodoStore()
    
    await wrapper.find('.input-field').setValue('   ')
    await wrapper.find('form').trigger('submit')
    
    expect(store.todos).toHaveLength(0)
  })

  it('should prevent default form submission', async () => {
    const wrapper = mount(TodoInput)
    let preventDefaultCalled = false
    
    wrapper.vm.$el.addEventListener('submit', (e) => {
      preventDefaultCalled = e.defaultPrevented
    })
    
    await wrapper.find('.input-field').setValue('Test')
    await wrapper.find('form').trigger('submit')
    
    expect(preventDefaultCalled).toBe(true)
  })
})
