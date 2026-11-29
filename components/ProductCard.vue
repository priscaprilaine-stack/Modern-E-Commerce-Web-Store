<template>
  <article class="product-card reveal" :style="{ animationDelay: `${index * 70}ms` }">
    <NuxtLink :to="`/products/${product.id}`" class="product-card__media">
      <img
        :src="product.images[0] ?? '/placeholder.svg'"
        :alt="product.title"
        width="600"
        height="600"
        loading="lazy"
      />
      <span v-if="badge" class="badge product-card__badge" :class="badge.className">{{ badge.label }}</span>
    </NuxtLink>

    <div class="product-card__body">
      <p class="eyebrow">{{ product.category?.name ?? 'Collection' }}</p>
      <NuxtLink :to="`/products/${product.id}`" class="product-card__title">{{ product.title }}</NuxtLink>

      <div class="product-card__price">
        <span class="price">{{ formatPrice(product.price) }}</span>
        <s v-if="product.compareAtPrice" class="muted">{{ formatPrice(product.compareAtPrice) }}</s>
      </div>

      <button
        class="btn btn-primary btn-sm btn-block product-card__add"
        :disabled="product.stock <= 0"
        @click="addItem(product)"
      >
        <ShoppingBag :size="16" />
        {{ product.stock <= 0 ? 'Épuisé' : 'Ajouter au panier' }}
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ShoppingBag } from 'lucide-vue-next'
import type { Product } from '~/types/shop'
import { formatPrice } from '~/utils/format'

const props = withDefaults(defineProps<{ product: Product, index?: number }>(), { index: 0 })

const { addItem } = useCart()

const badge = computed(() => {
  const { product } = props
  if (product.stock <= 0) return { label: 'Épuisé', className: 'badge--out' }
  if (product.compareAtPrice) return { label: 'Promo', className: 'badge--promo' }
  if (product.stock <= 3) return { label: `Plus que ${product.stock}`, className: 'badge--low' }
  if (product.featured) return { label: 'Populaire', className: 'badge--featured' }
  return null
})
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-paper);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: transform 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out), border-color 0.3s ease;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: transparent;
}

.product-card__media {
  position: relative;
  display: block;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: var(--color-surface);
}

.product-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease-out);
}

.product-card:hover .product-card__media img {
  transform: scale(1.06);
}

.product-card__badge {
  position: absolute;
  top: 16px;
  left: 16px;
}

.product-card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  padding: 20px;
}

.product-card__title {
  font-size: 17px;
  font-weight: 500;
  line-height: 1.3;
  transition: color 0.2s ease;
}

.product-card__title:hover {
  color: var(--color-accent);
}

.product-card__price {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 16px;
}

.product-card__add {
  margin-top: auto;
}
</style>
