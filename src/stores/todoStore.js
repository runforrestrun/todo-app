import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref([])

  const addTodo = (text) => {
    if (!text.trim()) return
    todos.value.push({
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    })
  }

  const toggleTodo = (id) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  const deleteTodo = (id) => {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  const completedCount = computed(() => {
    return todos.value.filter(t => t.completed).length
  })

  const totalCount = computed(() => todos.value.length)

  const remainingCount = computed(() => {
    return todos.value.filter(t => !t.completed).length
  })

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    completedCount,
    totalCount,
    remainingCount
  }
})
