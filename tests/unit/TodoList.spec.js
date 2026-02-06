import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoList from '~/components/TodoList.vue'
import { useTodoStore } from '~/composables/useTodoStore'

describe('TodoList.vue', () => {
  beforeEach(() => {
    const store = useTodoStore()
    store.todos = []
  })

  it('shows empty state when no todos', () => {
    const wrapper = mount(TodoList)
    expect(wrapper.text()).toContain('No tasks yet')
  })

  it('renders todos when they exist', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    store.addTodo('Task 1')
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).not.toContain('No tasks yet')
    expect(wrapper.findComponent({ name: 'TodoItem' }).exists()).toBe(true)
  })

  it('hides empty state after adding todo', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    expect(wrapper.text()).toContain('No tasks yet')
    
    store.addTodo('New task')
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).not.toContain('No tasks yet')
  })

  it('shows empty state after deleting all todos', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    store.addTodo('Task')
    await wrapper.vm.$nextTick()
    
    store.deleteTodo(store.todos[0].id)
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('No tasks yet')
  })
})
