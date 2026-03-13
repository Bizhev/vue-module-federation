<template>
  <div class="product-card">
    <div class="product-card__category">{{ category }}</div>
    <h3 class="product-card__title">{{ title }}</h3>
    <div class="product-card__footer">
      <span class="product-card__price">{{ price }}</span>
      <button class="product-card__btn">Add to cart</button>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  title: string
  price: string
  category: string
}>()
</script>

<style scoped>
.product-card {
  width: 240px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
  margin-bottom: 16px;
}

.product-card__category {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6366f1;
  margin-bottom: 8px;
}

.product-card__title {
  font-size: 15px;
  font-weight: 600;
  margin: 0 0 16px;
  color: #111827;
  line-height: 1.4;
}

.product-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-card__price {
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

.product-card__btn {
  padding: 6px 12px;
  background: #6366f1;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}

.product-card__btn:hover {
  background: #4f46e5;
}
</style>
