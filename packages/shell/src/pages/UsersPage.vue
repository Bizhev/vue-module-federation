<template>
  <div>
    <h1 class="page-title">Users</h1>
    <p class="page-hint">Components below are loaded from the <strong>remote</strong> app at runtime.</p>
    <div class="list">
      <Suspense>
        <UserBadge
          v-for="user in users"
          :key="user.id"
          :name="user.name"
          :role="user.role"
        />
        <template #fallback>
          <div class="loading">Loading remote component…</div>
        </template>
      </Suspense>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { defineAsyncComponent } from 'vue'

const UserBadge = defineAsyncComponent(() => import('remote/UserBadge'))

const users = [
  { id: 1, name: 'Jane Doe', role: 'Admin' },
  { id: 2, name: 'Ivan Petrov', role: 'Developer' },
  { id: 3, name: 'Maria Sidorova', role: 'Designer' },
]
</script>

<style scoped>
.page-title { margin: 0 0 8px; font-size: 22px; color: #111827; }
.page-hint { margin: 0 0 24px; font-size: 14px; color: #6b7280; }
.list { display: flex; flex-direction: column; gap: 12px; }
.loading { color: #9ca3af; font-size: 14px; }
</style>
