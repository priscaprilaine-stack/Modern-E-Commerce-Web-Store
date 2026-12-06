<template>
  <div class="catalog container">
    <header class="catalog__head reveal">
      <div>
        <p class="eyebrow">Catalogue</p>
        <h1 class="h2">{{ heading }}</h1>
        <p class="muted catalog__count">{{ resultLabel }}</p>
      </div>
      <div class="catalog__controls">
        <label class="sort">
          <span class="sort__label">Trier par</span>
          <select class="input sort__select" :value="sort" @change="setParam('sort', ($event.target as HTMLSelectElement).value)">
            <option value="recent">Plus récents</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
        </label>
      </div>
    </header>

    <div class="chips" role="group" aria-label="Filtrer par catégorie">
      <button class="chip" :class="{ 'is-active': !category }" @click="setParam('category', '')">Tous</button>
      <button
        v-for="item in categoryOptions"
        :key="item.slug"
        class="chip"
        :class="{ 'is-active': category === item.slug }"
        @click="setParam('category', item.slug)"
      >
        {{ item.name }}
      </button>
    </div>

    <div v-if="pending" class="product-grid catalog__grid">
      <ProductSkeleton v-for="n in 8" :key="n" />
    </div>

    <div v-else-if="filtered.length" class="product-grid catalog__grid">
      <ProductCard v-for="(product, index) in filtered" :key="product.id" :product="product" :index="index" />
    </div>

    <div v-else class="empty card">
      <SearchX :size="40" class="empty__icon" />
      <h2 class="h3">Aucun produit ne correspond à votre recherche</h2>
      <p class="muted">Essayez d'autres mots-clés ou retirez les filtres.</p>
      <button class="btn btn-primary" @click="resetFilters">Réinitialiser les filtres</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SearchX } from 'lucide-vue-next'
import type { Category, Product } from '~/types/shop'
import { normalizeText } from '~/utils/format'

type SortOption = 'recent' | 'price-asc' | 'price-desc'

const route = useRoute()
const router = useRouter()
const { getProducts, getCategories } = useStrapi()

const { data: productsData, pending } = useAsyncData('catalog-products', () => getProducts())
const { data: categoriesData } = useAsyncData('catalog-categories', () => getCategories())

const products = computed<Product[]>(() => productsData.value?.items ?? [])

const categoryOptions = computed<Pick<Category, 'name' | 'slug'>[]>(() => {
  if (categoriesData.value?.items.length) return categoriesData.value.items
  const seen = new Map<string, string>()
  products.value.forEach((product) => {
    if (product.category) seen.set(product.category.slug, product.category.name)
  })
  return [...seen].map(([slug, name]) => ({ slug, name }))
})

const queryParam = (value: unknown): string => (typeof value === 'string' ? value : '')

const search = computed(() => queryParam(route.query.q).trim())
const category = computed(() => queryParam(route.query.category))
const sort = computed<SortOption>(() => {
  const value = queryParam(route.query.sort)
  return value === 'price-asc' || value === 'price-desc' ? value : 'recent'
})

const filtered = computed(() => {
  const term = normalizeText(search.value)
  const list = products.value.filter((product) => {
    if (category.value && product.category?.slug !== category.value) return false
    if (!term) return true
    return normalizeText(`${product.title} ${product.description} ${product.category?.name ?? ''}`).includes(term)
  })

  return [...list].sort((a, b) => {
    if (sort.value === 'price-asc') return a.price - b.price
    if (sort.value === 'price-desc') return b.price - a.price
    return Date.parse(b.createdAt || '0') - Date.parse(a.createdAt || '0')
  })
})

const activeCategoryName = computed(() =>
  categoryOptions.value.find(item => item.slug === category.value)?.name,
)

const heading = computed(() => {
  if (search.value) return `Résultats pour « ${search.value} »`
  return activeCategoryName.value ?? 'Tous les produits'
})

const resultLabel = computed(() => {
  if (pending.value) return 'Chargement des produits...'
  const count = filtered.value.length
  return `${count} produit${count > 1 ? 's' : ''}`
})

const setParam = (key: string, value: string) => {
  router.push({ query: { ...route.query, [key]: value || undefined } })
}

const resetFilters = () => {
  router.push({ path: '/products' })
}

useSeoMeta({
  title: 'Catalogue | Atelier Nord',
  description: 'Parcourez tous les produits Atelier Nord, filtrez par catégorie et triez par prix.',
})
</script>

<style scoped>
.catalog {
  padding-block: 48px 96px;
}

.catalog__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}

.catalog__head .h2 {
  margin-top: 8px;
}

.catalog__count {
  margin-top: 8px;
  font-size: 14px;
}

.sort {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sort__label {
  font-size: 14px;
  color: var(--color-ink-soft);
}

.sort__select {
  width: auto;
  min-width: 200px;
  cursor: pointer;
}

.chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.chip {
  height: 40px;
  padding: 0 18px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-pill);
  background: var(--color-paper);
  font-size: 14px;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.3s var(--ease-out);
}

.chip:hover {
  border-color: var(--color-ink);
  transform: translateY(-1px);
}

.chip.is-active {
  background: var(--color-ink);
  border-color: var(--color-ink);
  color: #fff;
}

.empty {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 64px 24px;
  text-align: center;
}

.empty__icon {
  color: var(--color-muted);
  margin-bottom: 8px;
}

@media (max-width: 560px) {
  .sort {
    width: 100%;
  }

  .sort__select {
    flex: 1;
    min-width: 0;
  }
}
</style>
