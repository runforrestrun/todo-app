import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoItem from '~/components/TodoItem.vue'
import { useTodoStore, resetTodoStore } from '~/composables/useTodoStore'

describe('TodoItem.vue', () => {
  let store

  beforeEach(() => {
    resetTodoStore()
    store = useTodoStore()
    store.addTodo('Test task')
  })

  it('renders todo text', () => {
    const wrapper = mount(TodoItem, {
      props: { todo: store.todos[0] }
    })
    expect(wrapper.text()).toContain('Test task')
  })

  it('has checkbox for completion', () => {
    const wrapper = mount(TodoItem, {
      props: { todo: store.todos[0] }
    })
    expect(wrapper.find('input[type="checkbox"]').exists()).toBe(true)
  })

  it('toggles todo when checkbox clicked', async () => {
    const todo = store.todos[0]
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(todo.completed).toBe(false)
    await wrapper.find('input[type="checkbox"]').setValue(true)
    expect(todo.completed).toBe(true)
  })

  it('has delete button', () => {
    const wrapper = mount(TodoItem, {
      props: { todo: store.todos[0] }
    })
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('deletes todo when delete button clicked', async () => {
    const todo = store.todos[0]
    const wrapper = mount(TodoItem, {
      props: { todo }
    })
    
    expect(store.todos).toHaveLength(1)
    await wrapper.find('button').trigger('click')
    expect(store.todos).toHaveLength(0)
  })
})
