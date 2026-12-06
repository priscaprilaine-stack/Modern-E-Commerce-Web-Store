<template>
  <div v-if="product" class="detail container">
    <nav class="breadcrumb reveal" aria-label="Fil d'Ariane">
      <NuxtLink to="/">Accueil</NuxtLink>
      <ChevronRight :size="14" />
      <NuxtLink to="/products">Catalogue</NuxtLink>
      <template v-if="product.category">
        <ChevronRight :size="14" />
        <NuxtLink :to="`/products?category=${product.category.slug}`">{{ product.category.name }}</NuxtLink>
      </template>
    </nav>

    <div class="detail__grid">
      <section class="gallery reveal" aria-label="Photos du produit">
        <div class="gallery__main">
          <img :key="activeImage" :src="activeSrc" :alt="product.title" width="940" height="940" />
        </div>
        <div v-if="product.images.length > 1" class="gallery__thumbs">
          <button
            v-for="(image, index) in product.images"
            :key="image"
            class="gallery__thumb"
            :class="{ 'is-active': index === activeImage }"
            :aria-label="`Afficher la photo ${index + 1}`"
            @click="activeImage = index"
          >
            <img :src="image" alt="" loading="lazy" />
          </button>
        </div>
      </section>

      <section class="info reveal" style="animation-delay: 120ms">
        <p class="eyebrow">{{ product.category?.name ?? 'Collection' }}</p>
        <h1 class="h2 info__title">{{ product.title }}</h1>

        <div class="info__price">
          <span class="info__amount">{{ formatPrice(product.price) }}</span>
          <s v-if="product.compareAtPrice" class="muted">{{ formatPrice(product.compareAtPrice) }}</s>
        </div>

        <p class="stock" :class="stockState.className">
          <span class="stock__dot" />
          {{ stockState.label }}
        </p>

        <p class="info__description">{{ product.description }}</p>

        <div v-if="product.stock > 0" class="purchase">
          <div class="qty" role="group" aria-label="Quantité">
            <button class="qty__btn" :disabled="qty <= 1" aria-label="Diminuer la quantité" @click="qty--">
              <Minus :size="16" />
            </button>
            <span class="qty__value" aria-live="polite">{{ qty }}</span>
            <button class="qty__btn" :disabled="qty >= product.stock" aria-label="Augmenter la quantité" @click="qty++">
              <Plus :size="16" />
            </button>
          </div>
          <button class="btn btn-primary purchase__add" @click="addItem(product, qty)">
            <ShoppingBag :size="18" />
            Ajouter au panier
          </button>
        </div>
        <button v-else class="btn btn-outline btn-block" disabled>Actuellement indisponible</button>

        <ul class="perks">
          <li><Truck :size="18" /> Livraison offerte dès 100 € d'achat</li>
          <li><RotateCcw :size="18" /> Retours gratuits sous 30 jours</li>
          <li><ShieldCheck :size="18" /> Paiement sécurisé</li>
        </ul>
      </section>
    </div>

    <section v-if="related.length" class="section related">
      <div class="section-head">
        <div>
          <p class="eyebrow">Vous aimerez aussi</p>
          <h2 class="h2">Produits similaires</h2>
        </div>
      </div>
      <div class="product-grid">
        <ProductCard v-for="(item, index) in related" :key="item.id" :product="item" :index="index" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-vue-next'
import { formatPrice } from '~/utils/format'

const route = useRoute()
const id = String(route.params.id)
const { getProduct, getProducts } = useStrapi()
const { addItem } = useCart()

const { data: detail } = await useAsyncData(`product-${id}`, () => getProduct(id))
const product = computed(() => detail.value?.item ?? null)

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Produit introuvable', fatal: true })
}

const { data: catalog } = await useAsyncData(`product-related-${id}`, () => getProducts())

const related = computed(() => {
  if (!product.value) return []
  return (catalog.value?.items ?? [])
    .filter(item => item.id !== product.value?.id && item.category?.slug === product.value?.category?.slug)
    .slice(0, 4)
})

const activeImage = ref(0)
const activeSrc = computed(() => product.value?.images[activeImage.value] ?? '/placeholder.svg')

const qty = ref(1)

const stockState = computed(() => {
  const stock = product.value?.stock ?? 0
  if (stock <= 0) return { label: 'Rupture de stock', className: 'is-out' }
  if (stock <= 3) return { label: `Plus que ${stock} en stock`, className: 'is-low' }
  return { label: 'En stock, expédié sous 48 h', className: 'is-in' }
})

useSeoMeta({
  title: () => `${product.value?.title ?? 'Produit'} | Atelier Nord`,
  description: () => product.value?.description.slice(0, 155) ?? '',
  ogTitle: () => product.value?.title ?? '',
  ogDescription: () => product.value?.description.slice(0, 155) ?? '',
  ogImage: () => product.value?.images[0] ?? '',
  ogType: 'product',
})
</script>

<style scoped>
.detail {
  padding-block: 32px 96px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 32px;
  font-size: 14px;
  color: var(--color-muted);
}

.breadcrumb a {
  transition: color 0.2s ease;
}

.breadcrumb a:hover {
  color: var(--color-ink);
}

.detail__grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 64px;
  align-items: start;
}

.gallery__main {
  overflow: hidden;
  aspect-ratio: 1 / 1;
  border-radius: 28px;
  background: var(--color-surface);
  box-shadow: var(--shadow-md);
}

.gallery__main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: fade-up 0.6s var(--ease-out) both;
}

.gallery__thumbs {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.gallery__thumb {
  width: 80px;
  height: 80px;
  padding: 0;
  overflow: hidden;
  border: 2px solid transparent;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  opacity: 0.6;
  transition: opacity 0.25s ease, border-color 0.25s ease;
}

.gallery__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery__thumb:hover,
.gallery__thumb.is-active {
  opacity: 1;
}

.gallery__thumb.is-active {
  border-color: var(--color-ink);
}

.info {
  position: sticky;
  top: calc(var(--header-height) + 32px);
  display: grid;
  gap: 20px;
}

.info__title {
  font-size: clamp(28px, 3.5vw, 40px);
}

.info__price {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.info__amount {
  font-size: 28px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.stock {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
}

.stock__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 15%, transparent);
}

.stock.is-in {
  color: var(--color-success);
}

.stock.is-low {
  color: var(--color-warning);
}

.stock.is-out {
  color: var(--color-error);
}

.info__description {
  color: var(--color-ink-soft);
  line-height: 1.5;
}

.purchase {
  display: flex;
  gap: 12px;
}

.qty {
  display: flex;
  align-items: center;
  height: 48px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-pill);
  background: var(--color-paper);
}

.qty__btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 100%;
  border: none;
  background: transparent;
  border-radius: var(--radius-pill);
  transition: background-color 0.2s ease;
}

.qty__btn:hover:not(:disabled) {
  background: var(--color-surface);
}

.qty__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.qty__value {
  min-width: 32px;
  text-align: center;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.purchase__add {
  flex: 1;
}

.perks {
  display: grid;
  gap: 12px;
  margin: 8px 0 0;
  padding: 20px 0 0;
  list-style: none;
  border-top: 1px solid var(--color-line);
  color: var(--color-ink-soft);
  font-size: 15px;
}

.perks li {
  display: flex;
  align-items: center;
  gap: 12px;
}

.perks svg {
  color: var(--color-accent);
}

.related {
  padding-bottom: 0;
}

@media (max-width: 900px) {
  .detail__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .info {
    position: static;
  }
}

@media (max-width: 480px) {
  .purchase {
    flex-direction: column;
  }

  .qty {
    justify-content: space-between;
  }
}
</style>
