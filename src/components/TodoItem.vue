<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="store.toggleTodo(todo.id)"
      class="checkbox"
      aria-label="Toggle todo completion"
    />
    <span class="text">{{ todo.text }}</span>
    <button
      @click="store.deleteTodo(todo.id)"
      class="delete-btn"
      aria-label="Delete todo"
    >
      ✕
    </button>
  </div>
</template>

<script setup>
import { useTodoStore } from '../stores/todoStore'

defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const store = useTodoStore()
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 0.5rem;
  background: white;
  transition: all 0.2s ease;
}

.todo-item:hover {
  border-color: #999;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.todo-item.completed {
  background: #f5f5f5;
}

.checkbox {
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
  accent-color: #4a90e2;
}

.text {
  flex: 1;
  color: #333;
  font-size: 1rem;
}

.todo-item.completed .text {
  color: #999;
  text-decoration: line-through;
}

.delete-btn {
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: none;
  border-radius: 0.25rem;
  background: transparent;
  color: #e74c3c;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover {
  background: #ffe0e0;
  color: #c0392b;
}
</style>
