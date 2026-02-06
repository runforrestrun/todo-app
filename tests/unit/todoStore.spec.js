import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useTodoStore } from '../../src/stores/todoStore'

describe('useTodoStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('todos state', () => {
    it('should start with empty todos array', () => {
      const store = useTodoStore()
      expect(store.todos).toEqual([])
    })
  })

  describe('addTodo', () => {
    it('should add a new todo with text', () => {
      const store = useTodoStore()
      store.addTodo('Buy groceries')
      
      expect(store.todos).toHaveLength(1)
      expect(store.todos[0].text).toBe('Buy groceries')
      expect(store.todos[0].completed).toBe(false)
    })

    it('should not add empty todos', () => {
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

    it('should assign unique id to each todo', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      
      expect(store.todos[0].id).not.toBe(store.todos[1].id)
    })
  })

  describe('toggleTodo', () => {
    it('should toggle todo completed state', () => {
      const store = useTodoStore()
      store.addTodo('Test todo')
      const todoId = store.todos[0].id
      
      expect(store.todos[0].completed).toBe(false)
      store.toggleTodo(todoId)
      expect(store.todos[0].completed).toBe(true)
      store.toggleTodo(todoId)
      expect(store.todos[0].completed).toBe(false)
    })

    it('should not error if todo id not found', () => {
      const store = useTodoStore()
      expect(() => store.toggleTodo('non-existent')).not.toThrow()
    })
  })

  describe('deleteTodo', () => {
    it('should remove todo by id', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      
      const todoId = store.todos[0].id
      store.deleteTodo(todoId)
      
      expect(store.todos).toHaveLength(1)
      expect(store.todos[0].text).toBe('Todo 2')
    })

    it('should handle deleting non-existent todo', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      
      expect(() => store.deleteTodo('non-existent')).not.toThrow()
      expect(store.todos).toHaveLength(1)
    })
  })

  describe('completedCount', () => {
    it('should return count of completed todos', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      store.addTodo('Todo 3')
      
      expect(store.completedCount).toBe(0)
      
      store.toggleTodo(store.todos[0].id)
      expect(store.completedCount).toBe(1)
      
      store.toggleTodo(store.todos[1].id)
      expect(store.completedCount).toBe(2)
    })
  })

  describe('totalCount', () => {
    it('should return total count of todos', () => {
      const store = useTodoStore()
      expect(store.totalCount).toBe(0)
      
      store.addTodo('Todo 1')
      expect(store.totalCount).toBe(1)
      
      store.addTodo('Todo 2')
      expect(store.totalCount).toBe(2)
    })
  })

  describe('remainingCount', () => {
    it('should return count of incomplete todos', () => {
      const store = useTodoStore()
      store.addTodo('Todo 1')
      store.addTodo('Todo 2')
      
      expect(store.remainingCount).toBe(2)
      
      store.toggleTodo(store.todos[0].id)
      expect(store.remainingCount).toBe(1)
      
      store.toggleTodo(store.todos[1].id)
      expect(store.remainingCount).toBe(0)
    })
  })
})
