<template>
  <div class="todo-list">
    <div v-if="store.todos.length === 0" class="empty-state">
      <p>No todos yet. Add one to get started!</p>
    </div>
    <ul v-else class="todos">
      <li v-for="todo in store.todos" :key="todo.id">
        <TodoItem :todo="todo" />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useTodoStore } from '../stores/todoStore'
import TodoItem from './TodoItem.vue'

const store = useTodoStore()
</script>

<style scoped>
.todo-list {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #888;
  font-size: 1.1rem;
}

.todos {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  margin-bottom: 0.5rem;
}
</style>
