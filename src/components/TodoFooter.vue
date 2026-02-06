<template>
  <footer class="todo-footer">
    <div class="stats">
      <div class="stat">
        <div class="stat-label">Total</div>
        <div class="stat-value">{{ store.totalCount }}</div>
      </div>
      <div class="stat stat-success">
        <div class="stat-label">Completed</div>
        <div class="stat-value">{{ store.completedCount }}</div>
      </div>
      <div class="stat stat-remaining">
        <div class="stat-label">Remaining</div>
        <div class="stat-value">{{ store.remainingCount }}</div>
      </div>
    </div>
    <div :class="['progress-bar', { 'hidden': store.totalCount === 0 }]">
      <div class="progress" :style="{ width: progressPercentage + '%' }"></div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useTodoStore } from '~/composables/useTodoStore'

const store = useTodoStore()

const progressPercentage = computed(() => {
  if (store.totalCount === 0) return 0
  return Math.round((store.completedCount / store.totalCount) * 100)
})
</script>

<style scoped>
.todo-footer {
  margin-top: 2rem;
  padding: 1.5rem;
  background-color: var(--color-neutral-100);
  border: 1px solid var(--color-neutral-300);
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.stat {
  text-align: center;
  padding: 1rem;
  background-color: var(--color-neutral-200);
  border-radius: 0.5rem;
  transition: all 0.2s ease;
}

.stat:hover {
  background-color: var(--color-neutral-300);
}

.stat-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-neutral-700);
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-neutral-900);
}

.stat-success .stat-label {
  color: var(--color-success);
}

.stat-success .stat-value {
  color: var(--color-success);
}

.stat-remaining .stat-label {
  color: var(--color-danger);
}

.stat-remaining .stat-value {
  color: var(--color-danger);
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: var(--color-neutral-300);
  border-radius: 4px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-success));
  border-radius: 4px;
  transition: width 0.3s ease;
}

.hidden { display: none; }

/* Mobile Responsive */
@media (max-width: 480px) {
  .todo-footer {
    margin-top: 1.5rem;
    padding: 1.25rem;
    border-radius: 0.5rem;
  }

  .stats {
    gap: 1rem;
    grid-template-columns: repeat(3, 1fr);
  }

  .stat {
    padding: 0.875rem;
  }

  .stat-label {
    font-size: 0.7rem;
    margin-bottom: 0.375rem;
  }

  .stat-value {
    font-size: 1.75rem;
  }
}

/* Tablet */
@media (min-width: 768px) {
  .todo-footer {
    margin-top: 2.5rem;
    padding: 1.75rem;
    border-radius: 0.875rem;
  }

  .stats {
    gap: 1.5rem;
  }

  .stat {
    padding: 1.25rem;
  }

  .stat-label {
    font-size: 0.8rem;
    margin-bottom: 0.625rem;
  }

  .stat-value {
    font-size: 2.25rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .todo-footer {
    margin-top: 3rem;
    padding: 2rem;
  }

  .stats {
    gap: 2rem;
  }

  .stat {
    padding: 1.5rem;
  }

  .stat-value {
    font-size: 2.5rem;
  }

  .stat:hover {
    background-color: var(--color-primary-light);
  }
}
</style>
