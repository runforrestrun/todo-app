<template>
  <footer class="todo-footer">
    <div class="stats">
      <span class="stat">
        <strong>{{ totalCount }}</strong> total
      </span>
      <span class="stat">
        <strong>{{ completedCount }}</strong> completed
      </span>
      <span class="stat remaining">
        <strong>{{ remainingCount }}</strong> remaining
      </span>
    </div>
  </footer>
</template>

<script setup>
import { useTodoStore } from '../stores/todoStore'

const store = useTodoStore()

const totalCount = store.totalCount
const completedCount = store.completedCount
const remainingCount = store.remainingCount
</script>

<style scoped>
.todo-footer {
  margin-top: 2rem;
  padding: 1.5rem;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 0.5rem;
  text-align: center;
  font-size: 0.95rem;
}

.stats {
  display: flex;
  justify-content: space-around;
  gap: 1rem;
}

.stat {
  color: #666;
}

.stat strong {
  color: #667eea;
  font-size: 1.2rem;
  display: block;
  margin-bottom: 0.25rem;
}

.stat.remaining strong {
  color: #e74c3c;
}

@media (max-width: 768px) {
  .stats {
    flex-direction: column;
    gap: 0.75rem;
  }

  .stat {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  .stat strong {
    display: inline;
    margin: 0;
  }
}
</style>
