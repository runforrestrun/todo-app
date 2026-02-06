import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import TodoList from '../../src/components/TodoList.vue'
import { useTodoStore } from '../../src/stores/todoStore'

describe('TodoList.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('should render empty state when no todos exist', () => {
    const wrapper = mount(TodoList)
    
    expect(wrapper.text()).toContain('No todos yet')
    expect(wrapper.findComponent({ name: 'TodoItem' }).exists()).toBe(false)
  })

  it('should render todo items when todos exist', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    store.addTodo('Test todo')
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).not.toContain('No todos yet')
    expect(wrapper.findComponent({ name: 'TodoItem' }).exists()).toBe(true)
  })

  it('should render multiple todos', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    store.addTodo('Todo 1')
    store.addTodo('Todo 2')
    store.addTodo('Todo 3')
    await wrapper.vm.$nextTick()
    
    const todoItems = wrapper.findAllComponents({ name: 'TodoItem' })
    expect(todoItems).toHaveLength(3)
  })

  it('should pass todo data to TodoItem component', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    store.addTodo('Buy groceries')
    await wrapper.vm.$nextTick()
    
    const todoItem = wrapper.findComponent({ name: 'TodoItem' })
    expect(todoItem.props('todo').text).toBe('Buy groceries')
  })

  it('should hide empty state when todo is added', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    expect(wrapper.text()).toContain('No todos yet')
    
    store.addTodo('New todo')
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).not.toContain('No todos yet')
  })

  it('should show empty state when all todos are deleted', async () => {
    const wrapper = mount(TodoList)
    const store = useTodoStore()
    
    store.addTodo('Todo 1')
    await wrapper.vm.$nextTick()
    
    const todoId = store.todos[0].id
    store.deleteTodo(todoId)
    await wrapper.vm.$nextTick()
    
    expect(wrapper.text()).toContain('No todos yet')
  })
})
