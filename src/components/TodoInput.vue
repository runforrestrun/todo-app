<template>
  <div class="todo-input-container">
    <form @submit.prevent="handleSubmit">
      <div class="input-group">
        <input
          v-model="inputValue"
          type="text"
          placeholder="Add a new todo..."
          class="input-field"
          @keydown.enter="handleSubmit"
          aria-label="Add new todo"
        />
        <button type="submit" class="submit-btn">
          Add
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'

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
  margin-bottom: 2rem;
}

form {
  width: 100%;
}

.input-group {
  display: flex;
  gap: 0.5rem;
}

.input-field {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s ease;
}

.input-field:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.submit-btn {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.submit-btn:active {
  transform: translateY(0);
}

@media (max-width: 768px) {
  .input-field {
    font-size: 16px; /* Prevent zoom on iOS */
  }
}
</style>
