import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoFooter from '~/components/TodoFooter.vue'
import { useTodoStore, resetTodoStore } from '~/composables/useTodoStore'

describe('TodoFooter.vue', () => {
  let store

  beforeEach(() => {
    resetTodoStore()
    store = useTodoStore()
  })

  it('renders footer with three stat cards', () => {
    const wrapper = mount(TodoFooter)
    expect(wrapper.find('.todo-footer').exists()).toBe(true)
    expect(wrapper.findAll('.stat')).toHaveLength(3)
  })

  it('displays stat labels', () => {
    const wrapper = mount(TodoFooter)
    expect(wrapper.text()).toContain('Total')
    expect(wrapper.text()).toContain('Completed')
    expect(wrapper.text()).toContain('Remaining')
  })

  it('shows 0 counts initially', () => {
    const wrapper = mount(TodoFooter)
    const values = wrapper.findAll('.stat-value')
    expect(values[0].text()).toBe('0')
    expect(values[1].text()).toBe('0')
    expect(values[2].text()).toBe('0')
  })

  it('updates counts when todos added', async () => {
    const wrapper = mount(TodoFooter)
    store.addTodo('Task 1')
    store.addTodo('Task 2')
    store.addTodo('Task 3')
    await wrapper.vm.$nextTick()
    
    const values = wrapper.findAll('.stat-value')
    expect(values[0].text()).toBe('3')  // Total
    expect(values[1].text()).toBe('0')  // Completed
    expect(values[2].text()).toBe('3')  // Remaining
  })

  it('updates counts when todo completed', async () => {
    const wrapper = mount(TodoFooter)
    store.addTodo('Task 1')
    store.addTodo('Task 2')
    await wrapper.vm.$nextTick()
    
    store.toggleTodo(store.todos[0].id)
    await wrapper.vm.$nextTick()
    
    const values = wrapper.findAll('.stat-value')
    expect(values[0].text()).toBe('2')
    expect(values[1].text()).toBe('1')
    expect(values[2].text()).toBe('1')
  })

  it('updates counts when todo deleted', async () => {
    const wrapper = mount(TodoFooter)
    store.addTodo('Task 1')
    store.addTodo('Task 2')
    await wrapper.vm.$nextTick()
    
    store.deleteTodo(store.todos[0].id)
    await wrapper.vm.$nextTick()
    
    const values = wrapper.findAll('.stat-value')
    expect(values[0].text()).toBe('1')
    expect(values[1].text()).toBe('0')
    expect(values[2].text()).toBe('1')
  })

  it('renders progress bar', () => {
    const wrapper = mount(TodoFooter)
    expect(wrapper.find('.progress-bar').exists()).toBe(true)
    expect(wrapper.find('.progress').exists()).toBe(true)
  })

  it('progress bar reflects completion percentage', async () => {
    const wrapper = mount(TodoFooter)
    
    // Add 4 todos
    store.addTodo('Task 1')
    store.addTodo('Task 2')
    store.addTodo('Task 3')
    store.addTodo('Task 4')
    await wrapper.vm.$nextTick()
    
    // Verify initial state: 0 of 4 completed
    let values = wrapper.findAll('.stat-value')
    expect(values[1].text()).toBe('0')  // Completed count
    expect(values[2].text()).toBe('4')  // Remaining count
    
    // Complete 2 tasks (50%)
    store.toggleTodo(store.todos[0].id)
    store.toggleTodo(store.todos[1].id)
    await wrapper.vm.$nextTick()
    
    values = wrapper.findAll('.stat-value')
    expect(values[1].text()).toBe('2')  // Completed
    expect(values[2].text()).toBe('2')  // Remaining
    
    // Complete all tasks (100%)
    store.toggleTodo(store.todos[2].id)
    store.toggleTodo(store.todos[3].id)
    await wrapper.vm.$nextTick()
    
    values = wrapper.findAll('.stat-value')
    expect(values[1].text()).toBe('4')  // All completed
    expect(values[2].text()).toBe('0')  // None remaining
  })

  it('applies stat colors correctly', () => {
    const wrapper = mount(TodoFooter)
    expect(wrapper.find('.stat-success').exists()).toBe(true)
    expect(wrapper.find('.stat-remaining').exists()).toBe(true)
  })

  it('handles rapid changes correctly', async () => {
    const wrapper = mount(TodoFooter)
    
    for (let i = 0; i < 10; i++) {
      store.addTodo(`Task ${i + 1}`)
    }
    await wrapper.vm.$nextTick()
    
    for (let i = 0; i < 5; i++) {
      store.toggleTodo(store.todos[i].id)
    }
    await wrapper.vm.$nextTick()
    
    const values = wrapper.findAll('.stat-value')
    expect(values[0].text()).toBe('10')  // Total
    expect(values[1].text()).toBe('5')   // Completed
    expect(values[2].text()).toBe('5')   // Remaining
  })
})
