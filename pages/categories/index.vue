<template>
  <div class="categories-page container">
    <header class="page-head reveal">
      <p class="eyebrow">Explorer</p>
      <h1 class="h1">Catégories</h1>
      <p class="lead">Chaque univers, une sélection pensée pour votre quotidien.</p>
    </header>

    <div class="grid">
      <template v-if="pending">
        <div v-for="n in 4" :key="n" class="skeleton grid__skeleton" />
      </template>
      <template v-else>
        <NuxtLink
          v-for="(category, index) in categoryCards"
          :key="category.id"
          :to="`/products?category=${category.slug}`"
          class="tile lift reveal"
          :style="{ animationDelay: `${index * 100}ms` }"
        >
          <img :src="category.image ?? '/placeholder.svg'" :alt="category.name" width="600" height="750" loading="lazy" />
          <div class="tile__content">
            <div>
              <h2 class="tile__title">{{ category.name }}</h2>
              <p class="tile__count">{{ category.count }} produit{{ category.count > 1 ? 's' : '' }}</p>
            </div>
            <span class="tile__arrow"><ArrowUpRight :size="20" /></span>
          </div>
        </NuxtLink>
      </template>
    </div>

    <p v-if="!pending && !categoryCards.length" class="muted empty">Aucune catégorie disponible pour le moment.</p>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

const { getProducts, getCategories } = useStrapi()

const { data: categoriesData, pending } = useAsyncData('categories-page', () => getCategories())
const { data: productsData } = useAsyncData('categories-page-products', () => getProducts())

const categoryCards = computed(() => {
  const products = productsData.value?.items ?? []
  return (categoriesData.value?.items ?? []).map(category => ({
    ...category,
    count: products.filter(product => product.category?.slug === category.slug).length,
  }))
})

useSeoMeta({
  title: 'Catégories | Atelier Nord',
  description: 'Explorez les catégories Atelier Nord : vêtements, chaussures, accessoires et électronique.',
})
</script>

<style scoped>
.categories-page {
  padding-block: 48px 96px;
}

.page-head {
  margin-bottom: 48px;
}

.page-head .h1 {
  margin: 8px 0 16px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.grid__skeleton {
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-lg);
}

.tile {
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s var(--ease-out);
}

.tile:hover img {
  transform: scale(1.06);
}

.tile::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgb(10 10 10 / 0.75), rgb(10 10 10 / 0.05) 60%);
}

.tile__content {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 28px;
  color: #fff;
}

.tile__title {
  font-size: 28px;
}

.tile__count {
  margin-top: 4px;
  font-size: 14px;
  color: #e4e4e7;
}

.tile__arrow {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.15);
  backdrop-filter: blur(8px);
  transition: background-color 0.3s ease, transform 0.4s var(--ease-out);
}

.tile:hover .tile__arrow {
  background: #fff;
  color: var(--color-ink);
  transform: rotate(45deg);
}

.empty {
  text-align: center;
  padding: 48px 0;
}

@media (max-width: 720px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
