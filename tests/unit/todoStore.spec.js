import { describe, it, expect, beforeEach } from 'vitest'
import { useTodoStore, resetTodoStore } from '~/composables/useTodoStore'

describe('useTodoStore Composable', () => {
  beforeEach(() => {
    resetTodoStore()
  })

  describe('addTodo', () => {
    it('should add a todo with text', () => {
      const store = useTodoStore()
      store.addTodo('Buy groceries')
      expect(store.todos).toHaveLength(1)
      expect(store.todos[0].text).toBe('Buy groceries')
      expect(store.todos[0].completed).toBe(false)
    })

    it('should not add empty or whitespace-only todos', () => {
      const store = useTodoStore()
      store.addTodo('')
      store.addTodo('   ')
      expect(store.todos).toHaveLength(0)
    })

    it('should trim whitespace from todo text', () => {
      const store = useTodoStore()
      store.addTodo('  Buy groceries  ')
      expect(store.todos[0].text).toBe('Buy groceries')
    })

    it('should assign unique IDs to todos', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      expect(store.todos[0].id).not.toBe(store.todos[1].id)
    })
  })

  describe('toggleTodo', () => {
    it('should toggle completed state', () => {
      const store = useTodoStore()
      store.addTodo('Test')
      const id = store.todos[0].id
      expect(store.todos[0].completed).toBe(false)
      
      store.toggleTodo(id)
      expect(store.todos[0].completed).toBe(true)
      
      store.toggleTodo(id)
      expect(store.todos[0].completed).toBe(false)
    })
  })

  describe('deleteTodo', () => {
    it('should remove todo by id', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      const id = store.todos[0].id
      
      store.deleteTodo(id)
      expect(store.todos).toHaveLength(1)
      expect(store.todos[0].text).toBe('Todo 2')
    })
  })

  describe('counts', () => {
    beforeEach(() => {
      resetTodoStore()
    })

    it('should track total count', () => {
      const store = useTodoStore()
      expect(store.totalCount.value).toBe(0)
      store.addTodo('Todo 1')
      expect(store.totalCount.value).toBe(1)
    })

    it('should track completed count', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      expect(store.completedCount.value).toBe(0)
      
      store.toggleTodo(store.todos[0].id)
      expect(store.completedCount.value).toBe(1)
    })

    it('should track remaining count', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      expect(store.remainingCount.value).toBe(2)
      
      store.toggleTodo(store.todos[0].id)
      expect(store.remainingCount.value).toBe(1)
    })
  })
})
