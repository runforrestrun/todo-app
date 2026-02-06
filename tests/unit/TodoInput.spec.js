import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoInput from '~/components/TodoInput.vue'
import { useTodoStore } from '~/composables/useTodoStore'

describe('TodoInput.vue', () => {
  beforeEach(() => {
    const store = useTodoStore()
    store.todos = []
  })

  it('renders input field and button', () => {
    const wrapper = mount(TodoInput)
    expect(wrapper.find('.input-field').exists()).toBe(true)
    expect(wrapper.find('.submit-btn').exists()).toBe(true)
  })

  it('updates input value when typing', async () => {
    const wrapper = mount(TodoInput)
    const input = wrapper.find('.input-field')
    await input.setValue('Test')
    expect(input.element.value).toBe('Test')
  })

  it('adds todo on form submit', async () => {
    const wrapper = mount(TodoInput)
    const store = useTodoStore()
    
    await wrapper.find('.input-field').setValue('New task')
    await wrapper.find('form').trigger('submit')
    
    expect(store.todos).toHaveLength(1)
    expect(store.todos[0].text).toBe('New task')
  })

  it('clears input after adding', async () => {
    const wrapper = mount(TodoInput)
    const input = wrapper.find('.input-field')
    
    await input.setValue('Task')
    await wrapper.find('form').trigger('submit')
    
    expect(input.element.value).toBe('')
  })

  it('adds todo on Enter key', async () => {
    const wrapper = mount(TodoInput)
    const store = useTodoStore()
    const input = wrapper.find('.input-field')
    
    await input.setValue('Enterkey task')
    await input.trigger('keydown.enter')
    
    expect(store.todos).toHaveLength(1)
  })

  it('does not add empty todos', async () => {
    const wrapper = mount(TodoInput)
    const store = useTodoStore()
    
    await wrapper.find('.input-field').setValue('   ')
    await wrapper.find('form').trigger('submit')
    
    expect(store.todos).toHaveLength(0)
  })

  it('has accessible aria-label', () => {
    const wrapper = mount(TodoInput)
    expect(wrapper.find('.input-field').attributes('aria-label')).toBe('Add new task')
  })
})
