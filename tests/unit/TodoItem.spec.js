import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import TodoItem from '../../src/components/TodoItem.vue'
import { useTodoStore } from '../../src/stores/todoStore'

describe('TodoItem.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const createTodo = () => ({
    id: '1',
    text: 'Test todo',
    completed: false,
    createdAt: new Date()
  })

  it('should render todo text', () => {
    const todo = createTodo()
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(wrapper.text()).toContain('Test todo')
  })

  it('should have unchecked checkbox for incomplete todo', () => {
    const todo = createTodo()
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(wrapper.find('.checkbox').element.checked).toBe(false)
  })

  it('should have checked checkbox for completed todo', () => {
    const todo = createTodo()
    todo.completed = true
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(wrapper.find('.checkbox').element.checked).toBe(true)
  })

  it('should apply completed class when todo is completed', () => {
    const todo = createTodo()
    todo.completed = true
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(wrapper.find('.todo-item').classes()).toContain('completed')
  })

  it('should toggle todo when checkbox is clicked', async () => {
    const store = useTodoStore()
    store.addTodo('Test todo')
    const storeToDoId = store.todos[0].id
    
    const wrapper = mount(TodoItem, {
      props: { todo: store.todos[0] }
    })
    
    await wrapper.find('.checkbox').trigger('change')
    expect(store.todos[0].completed).toBe(true)
  })

  it('should delete todo when delete button is clicked', async () => {
    const store = useTodoStore()
    store.addTodo('Test todo')
    
    const wrapper = mount(TodoItem, {
      props: { todo: store.todos[0] }
    })
    
    await wrapper.find('.delete-btn').trigger('click')
    expect(store.todos).toHaveLength(0)
  })

  it('should render delete button', () => {
    const todo = createTodo()
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(wrapper.find('.delete-btn').exists()).toBe(true)
  })

  it('should show strikethrough styling for completed todo', () => {
    const todo = createTodo()
    todo.completed = true
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    const textElement = wrapper.find('.text')
    expect(textElement.element.style.textDecoration).toBeTruthy()
  })
})
