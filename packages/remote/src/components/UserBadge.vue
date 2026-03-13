<template>
  <div class="user-badge">
    <div class="user-badge__avatar">{{ initials }}</div>
    <div class="user-badge__info">
      <span class="user-badge__name">{{ name }}</span>
      <span class="user-badge__role">{{ role }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps<{
  name: string
  role: string
}>()

const initials = computed(() =>
  props.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
)
</script>

<style scoped>
.user-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 999px;
  background: #fff;
}

.user-badge__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #6366f1;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-badge__info {
  display: flex;
  flex-direction: column;
}

.user-badge__name {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  line-height: 1.2;
}

.user-badge__role {
  font-size: 12px;
  color: #6b7280;
}
</style>
