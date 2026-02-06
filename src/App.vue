<script setup>
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import TodoFooter from './components/TodoFooter.vue'
</script>

<template>
  <div id="app" class="app-container">
    <header class="app-header">
      <h1>My Todo List</h1>
    </header>
    <main class="app-main">
      <TodoInput />
      <TodoList />
      <TodoFooter />
    </main>
  </div>
</template>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-container {
  background: #f9f9f9;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem 1rem;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
}

.app-main {
  flex: 1;
  padding: 2rem 1rem;
  max-width: 600px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 768px) {
  .app-header h1 {
    font-size: 1.8rem;
  }

  .app-main {
    padding: 1rem;
  }
}
</style>
