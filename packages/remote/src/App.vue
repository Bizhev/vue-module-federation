<template>
  <div style="padding: 32px; font-family: sans-serif;">
    <h2>Remote App — exported components preview</h2>
    <ProductCard
      title="The Pragmatic Programmer"
      price="2 490 ₽"
      category="Books"
    />
    <UserBadge name="Jane Doe" role="Admin" />
  </div>
</template>

<script lang="ts" setup>
import ProductCard from './components/ProductCard.vue'
import UserBadge from './components/UserBadge.vue'
</script>
