<template>
  <div class="todo-list">
    <div v-if="store.todos.length === 0" class="empty-state">
      <div class="empty-icon">📝</div>
      <p class="empty-title">No tasks yet</p>
      <p class="empty-text">Add one to get organized</p>
    </div>
    <ul v-else class="todos">
      <li v-for="todo in store.todos" :key="todo.id">
        <TodoItem :todo="todo" />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useTodoStore } from '~/composables/useTodoStore'
import TodoItem from './TodoItem.vue'

const store = useTodoStore()
</script>

<style scoped>
.todo-list {
  width: 100%;
}

.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  background-color: var(--color-neutral-100);
  border: 1px solid var(--color-neutral-300);
  border-radius: 0.75rem;
  color: var(--color-neutral-500);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.empty-title {
  margin: 0 0 0.5rem 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-neutral-700);
}

.empty-text {
  margin: 0;
  font-size: 0.95rem;
  color: var(--color-neutral-500);
}

.todos {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  margin: 0;
}

/* Mobile Responsive */
@media (max-width: 480px) {
  .empty-state {
    padding: 2.5rem 1rem;
    border-radius: 0.5rem;
  }

  .empty-icon {
    font-size: 2.5rem;
    margin-bottom: 0.75rem;
  }

  .empty-title {
    font-size: 1rem;
  }

  .empty-text {
    font-size: 0.875rem;
  }
}

/* Tablet */
@media (min-width: 768px) {
  .empty-state {
    padding: 3.5rem 2rem;
  }

  .empty-icon {
    font-size: 3.5rem;
  }

  .empty-title {
    font-size: 1.25rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .empty-state {
    padding: 4rem 2.5rem;
  }
}
</style>
