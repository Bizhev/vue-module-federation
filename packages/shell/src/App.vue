<template>
  <div class="app">
    <header class="header">
      <span class="header__logo">MF Demo</span>
      <nav class="header__nav">
        <RouterLink to="/">Products</RouterLink>
        <RouterLink to="/users">Users</RouterLink>
      </nav>
    </header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<script lang="ts" setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style>
* { box-sizing: border-box; }
body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f9fafb; }
a { color: inherit; text-decoration: none; }
</style>

<style scoped>
.app { min-height: 100vh; }

.header {
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 0 32px;
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}

.header__logo {
  font-weight: 700;
  font-size: 16px;
  color: #6366f1;
}

.header__nav {
  display: flex;
  gap: 24px;
  font-size: 14px;
  color: #374151;
}

.header__nav a.router-link-active {
  color: #6366f1;
  font-weight: 600;
}

.main {
  padding: 32px;
}
</style>
