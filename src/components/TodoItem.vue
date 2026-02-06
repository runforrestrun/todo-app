<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <div class="item-content">
      <input
        type="checkbox"
        :checked="todo.completed"
        @change="store.toggleTodo(todo.id)"
        class="checkbox"
        aria-label="Toggle task completion"
      />
      <span class="text">{{ todo.text }}</span>
    </div>
    <button
      @click="store.deleteTodo(todo.id)"
      class="delete-btn"
      aria-label="Delete task"
    >
      ×
    </button>
  </div>
</template>

<script setup>
import { useTodoStore } from '~/composables/useTodoStore'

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
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  background-color: var(--color-neutral-100);
  border: 1px solid var(--color-neutral-300);
  border-radius: 0.625rem;
  transition: all 0.2s ease;
  margin-bottom: 0.75rem;
}

.todo-item:hover {
  border-color: var(--color-neutral-300);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.todo-item.completed {
  background-color: var(--color-neutral-200);
}

.item-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 0;
}

.checkbox {
  flex-shrink: 0;
  width: 1.375rem;
  height: 1.375rem;
  cursor: pointer;
  accent-color: var(--color-success);
  appearance: none;
  border: 2px solid var(--color-neutral-300);
  border-radius: 0.375rem;
  background-color: var(--color-neutral-200);
  transition: all 0.2s ease;
}

.checkbox:hover {
  border-color: var(--color-success);
}

.checkbox:checked {
  background-color: var(--color-success);
  border-color: var(--color-success);
  background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100%;
}

.text {
  flex: 1;
  color: var(--color-neutral-700);
  font-size: 1rem;
  word-break: break-word;
}

.todo-item.completed .text {
  color: var(--color-neutral-400);
  text-decoration: line-through;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}

.delete-btn {
  flex-shrink: 0;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: none;
  border-radius: 0.375rem;
  background-color: transparent;
  color: var(--color-danger);
  cursor: pointer;
  font-size: 1.5rem;
  font-weight: 300;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover {
  background-color: rgba(255, 107, 107, 0.15);
  color: var(--color-danger);
}

.delete-btn:active {
  transform: scale(0.95);
}

/* Mobile Responsive */
@media (max-width: 480px) {
  .todo-item {
    padding: 0.875rem;
    gap: 0.5rem;
  }

  .item-content {
    gap: 0.625rem;
  }

  .checkbox {
    width: 1.25rem;
    height: 1.25rem;
  }

  .text {
    font-size: 0.95rem;
  }

  .delete-btn {
    width: 2rem;
    height: 2rem;
    font-size: 1.375rem;
  }

  .todo-item:hover {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  }
}

/* Tablet */
@media (min-width: 768px) {
  .todo-item {
    padding: 1.125rem;
    margin-bottom: 1rem;
  }

  .checkbox {
    width: 1.5rem;
    height: 1.5rem;
  }

  .delete-btn {
    width: 2.5rem;
    height: 2.5rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .todo-item {
    padding: 1.25rem;
  }

  .todo-item:hover {
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  }
}
</style>
