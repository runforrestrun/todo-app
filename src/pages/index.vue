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

<script setup>
// components are auto-imported by Nuxt when placed in `components/` or `src/components/`
</script>

<style scoped>
/* Keep same styles as previous App.vue header/main area to ensure layout */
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
</style>
