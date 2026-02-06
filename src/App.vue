<script setup>
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import TodoFooter from './components/TodoFooter.vue'
</script>

<template>
  <div id="app" class="app-container">
    <header class="app-header">
      <div class="header-content">
        <h1>My Tasks</h1>
        <p class="header-subtitle">Stay organized and productive</p>
      </div>
    </header>
    <main class="app-main">
      <div class="main-content">
        <TodoInput />
        <TodoList />
        <TodoFooter />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, var(--color-neutral-50) 0%, #0a0f1a 100%);
}

.app-header {
  background-color: var(--color-neutral-100);
  border-bottom: 1px solid var(--color-neutral-300);
  padding: 1.5rem 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

.header-content {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.app-header h1 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: -0.02em;
}

.header-subtitle {
  margin: 0.5rem 0 0 0;
  font-size: 0.875rem;
  color: var(--color-neutral-700);
}

.app-main {
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.main-content {
  width: 100%;
  max-width: 600px;
  padding: 0 1rem;
}

/* iPhone Pro (390px) and Pro Max (430px) */
@media (max-width: 480px) {
  .app-header {
    padding: 1.25rem 1rem;
  }

  .app-header h1 {
    font-size: 1.5rem;
  }

  .app-main {
    padding: 0.75rem;
  }

  .main-content {
    padding: 0;
  }
}

/* Tablet */
@media (min-width: 768px) {
  .app-header {
    padding: 2rem 1.5rem;
  }

  .app-header h1 {
    font-size: 2rem;
  }

  .header-subtitle {
    font-size: 0.95rem;
    margin-top: 0.75rem;
  }

  .app-main {
    padding: 2rem;
  }

  .main-content {
    padding: 0 1.5rem;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .app-header {
    padding: 3rem 2rem;
  }

  .app-header h1 {
    font-size: 2.25rem;
  }

  .app-main {
    padding: 3rem;
  }

  .main-content {
    padding: 0 2rem;
  }
}
</style>
