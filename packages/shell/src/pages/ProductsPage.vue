<template>
  <div>
    <h1 class="page-title">Products</h1>
    <p class="page-hint">Components below are loaded from the <strong>remote</strong> app at runtime.</p>
    <div class="grid">
      <Suspense>
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :title="product.title"
          :price="product.price"
          :category="product.category"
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

const ProductCard = defineAsyncComponent(() => import('remote/ProductCard'))

const products = [
  { id: 1, title: 'The Pragmatic Programmer', price: '2 490 ₽', category: 'Books' },
  { id: 2, title: 'Clean Architecture', price: '1 990 ₽', category: 'Books' },
  { id: 3, title: 'TypeScript Deep Dive', price: '1 290 ₽', category: 'Books' },
]
</script>

<style scoped>
.page-title { margin: 0 0 8px; font-size: 22px; color: #111827; }
.page-hint { margin: 0 0 24px; font-size: 14px; color: #6b7280; }
.grid { display: flex; flex-wrap: wrap; gap: 16px; }
.loading { color: #9ca3af; font-size: 14px; }
</style>
