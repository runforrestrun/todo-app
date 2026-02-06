import { reactive, computed } from 'vue'

const state = reactive({
  todos: []
})

export function useTodoStore() {
  const addTodo = (text) => {
    if (!text || !String(text).trim()) return
    state.todos.push({
      id: Date.now().toString() + Math.random(),
      text: String(text).trim(),
      completed: false,
      createdAt: new Date()
    })
  }

  const toggleTodo = (id) => {
    const todo = state.todos.find((t) => t.id === id)
    if (todo) todo.completed = !todo.completed
  }

  const deleteTodo = (id) => {
    const idx = state.todos.findIndex((t) => t.id === id)
    if (idx !== -1) state.todos.splice(idx, 1)
  }

  const completedCount = computed(() => state.todos.filter((t) => t.completed).length)
  const totalCount = computed(() => state.todos.length)
  const remainingCount = computed(() => state.todos.filter((t) => !t.completed).length)

  return {
    todos: state.todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    completedCount,
    totalCount,
    remainingCount
  }
}

// For testing - clear all todos
export function resetTodoStore() {
  const store = useTodoStore()
  store.todos.length = 0
}
