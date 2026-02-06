<template>
  <div class="todo-input-container">
    <form @submit.prevent="handleSubmit">
      <div class="input-group">
        <input
          v-model="inputValue"
          type="text"
          placeholder="Add a new task..."
          class="input-field"
          @keydown.enter="handleSubmit"
          aria-label="Add new task"
        />
        <button type="submit" class="submit-btn">
          <span class="btn-text">Add</span>
          <span class="btn-icon">+</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '~/composables/useTodoStore'

const inputValue = ref('')
const store = useTodoStore()

const handleSubmit = () => {
  if (inputValue.value.trim()) {
    store.addTodo(inputValue.value)
    inputValue.value = ''
  }
}
</script>

<style scoped>
.todo-input-container {
  margin-bottom: 1.5rem;
}

form {
  width: 100%;
}

.input-group {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.input-field {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1.5px solid var(--color-neutral-300);
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  background-color: var(--color-neutral-100);
  color: var(--color-neutral-900);
  transition: all 0.2s ease;
}

.input-field:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-light);
  background-color: var(--color-neutral-100);
}

.input-field::placeholder {
  color: var(--color-neutral-500);
}

.submit-btn {
  padding: 0.75rem 1.25rem;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
  transition: all 0.2s ease;
}

.submit-btn:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 102, 204, 0.2);
}

.submit-btn:active {
  transform: translateY(0);
  box-shadow: 0 1px 3px rgba(0, 102, 204, 0.2);
}

.btn-text {
  display: none;
}

.btn-icon {
  font-size: 1.25rem;
  font-weight: 700;
}

/* Tablet + Mobile */
@media (max-width: 480px) {
  .todo-input-container {
    margin-bottom: 1.25rem;
  }

  .input-group {
    gap: 0.5rem;
  }

  .input-field {
    padding: 0.675rem 0.875rem;
    font-size: 16px; /* Prevent iOS zoom */
  }

  .submit-btn {
    padding: 0.675rem 1rem;
  }
}

/* Tablet */
@media (min-width: 768px) {
  .todo-input-container {
    margin-bottom: 2rem;
  }

  .input-group {
    gap: 1rem;
  }

  .input-field {
    padding: 0.875rem 1.25rem;
    font-size: 1.0625rem;
  }

  .submit-btn {
    padding: 0.875rem 1.75rem;
    gap: 0.75rem;
  }

  .btn-text {
    display: inline;
  }

  .btn-icon {
    display: none;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .todo-input-container {
    margin-bottom: 2.5rem;
  }

  .submit-btn:hover {
    box-shadow: 0 4px 12px rgba(0, 102, 204, 0.25);
  }
}
</style>
