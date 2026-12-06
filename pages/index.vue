<template>
  <div>
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__content reveal">
          <p class="eyebrow">Collection automne 2026</p>
          <h1 class="h1 hero__title">Un style juste, sans compromis.</h1>
          <p class="lead">
            Vêtements, chaussures, accessoires et électronique sélectionnés pour leur qualité, leur allure et leur durabilité.
          </p>
          <div class="hero__actions">
            <NuxtLink to="/products" class="btn btn-primary">
              Découvrir le catalogue
              <ArrowRight :size="18" />
            </NuxtLink>
            <NuxtLink to="/categories" class="btn btn-outline">Explorer les catégories</NuxtLink>
          </div>
        </div>

        <div class="hero__visual reveal" style="animation-delay: 150ms">
          <img
            src="https://images.pexels.com/photos/5868278/pexels-photo-5868278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Cliente tenant des sacs de shopping dans une rue lumineuse"
            width="940"
            height="650"
            fetchpriority="high"
          />
          <div class="hero__float card">
            <Truck :size="20" />
            <div>
              <p class="hero__float-title">Livraison offerte</p>
              <p class="muted hero__float-text">dès 100 € d'achat</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="trust container">
      <div v-for="item in trustItems" :key="item.title" class="trust__item">
        <component :is="item.icon" :size="22" />
        <div>
          <p class="trust__title">{{ item.title }}</p>
          <p class="muted trust__text">{{ item.text }}</p>
        </div>
      </div>
    </section>

    <section class="section container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Nos univers</p>
          <h2 class="h2">Acheter par catégorie</h2>
        </div>
        <NuxtLink to="/categories" class="btn btn-ghost">Toutes les catégories <ArrowRight :size="18" /></NuxtLink>
      </div>
      <div class="categories">
        <NuxtLink
          v-for="(category, index) in categories"
          :key="category.id"
          :to="`/products?category=${category.slug}`"
          class="category-tile lift reveal"
          :style="{ animationDelay: `${index * 80}ms` }"
        >
          <img :src="category.image ?? '/placeholder.svg'" :alt="category.name" width="400" height="500" loading="lazy" />
          <span class="category-tile__label">{{ category.name }}</span>
        </NuxtLink>
      </div>
    </section>

    <section class="section container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Sélection</p>
          <h2 class="h2">Produits populaires</h2>
        </div>
        <NuxtLink to="/products" class="btn btn-ghost">Voir tout <ArrowRight :size="18" /></NuxtLink>
      </div>
      <div class="product-grid">
        <template v-if="pending">
          <ProductSkeleton v-for="n in 4" :key="n" />
        </template>
        <template v-else>
          <ProductCard v-for="(product, index) in popular" :key="product.id" :product="product" :index="index" />
        </template>
      </div>
    </section>

    <section v-if="!pending && promotions.length" class="section container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Offres limitées</p>
          <h2 class="h2">Produits en promotion</h2>
        </div>
      </div>
      <div class="product-grid">
        <ProductCard v-for="(product, index) in promotions" :key="product.id" :product="product" :index="index" />
      </div>
    </section>

    <section class="section container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Nouveautés</p>
          <h2 class="h2">Produits récents</h2>
        </div>
      </div>
      <div class="product-grid">
        <template v-if="pending">
          <ProductSkeleton v-for="n in 4" :key="n" />
        </template>
        <template v-else>
          <ProductCard v-for="(product, index) in recent" :key="product.id" :product="product" :index="index" />
        </template>
      </div>
    </section>

    <section class="container">
      <div class="cta">
        <Sparkles :size="28" class="cta__icon" />
        <h2 class="cta__title">Votre prochaine pièce préférée vous attend.</h2>
        <p class="cta__text">Parcourez la collection complète et ajoutez vos favoris au panier en un clic.</p>
        <NuxtLink to="/products" class="btn btn-accent">Commencer mes achats</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, RotateCcw, ShieldCheck, Sparkles, Truck } from 'lucide-vue-next'

const { getProducts, getCategories } = useStrapi()

const { data: productsData, pending } = useAsyncData('home-products', () => getProducts())
const { data: categoriesData } = useAsyncData('home-categories', () => getCategories())

const products = computed(() => productsData.value?.items ?? [])
const categories = computed(() => (categoriesData.value?.items ?? []).slice(0, 4))

const popular = computed(() => {
  const featured = products.value.filter(product => product.featured)
  return (featured.length ? featured : products.value).slice(0, 4)
})

const promotions = computed(() =>
  products.value.filter(product => product.compareAtPrice && product.stock > 0).slice(0, 4),
)

const recent = computed(() =>
  [...products.value]
    .sort((a, b) => Date.parse(b.createdAt || '0') - Date.parse(a.createdAt || '0'))
    .slice(0, 4),
)

const trustItems = [
  { icon: Truck, title: 'Livraison offerte', text: 'Dès 100 € d\'achat' },
  { icon: ShieldCheck, title: 'Paiement sécurisé', text: 'Transactions chiffrées' },
  { icon: RotateCcw, title: 'Retours sous 30 jours', text: 'Simple et sans frais' },
  { icon: Sparkles, title: 'Sélection exclusive', text: 'Qualité vérifiée' },
]

useSeoMeta({
  title: 'Atelier Nord | Boutique en ligne premium',
  description: 'Découvrez la collection Atelier Nord : vêtements, chaussures, accessoires et électronique sélectionnés avec soin.',
  ogTitle: 'Atelier Nord | Boutique en ligne premium',
  ogDescription: 'Une sélection premium de vêtements, chaussures, accessoires et électronique.',
  ogImage: 'https://images.pexels.com/photos/5868278/pexels-photo-5868278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
})
</script>

<style scoped>
.hero {
  padding-block: 64px 48px;
  background:
    radial-gradient(circle at 85% 10%, var(--color-accent-soft), transparent 45%),
    var(--color-paper);
}

.hero__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 64px;
}

.hero__title {
  margin: 16px 0 24px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 40px;
}

.hero__visual {
  position: relative;
}

.hero__visual img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 28px;
  box-shadow: var(--shadow-lg);
}

.hero__float {
  position: absolute;
  left: -24px;
  bottom: 40px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  animation: float 6s ease-in-out infinite;
}

.hero__float-title {
  font-weight: 500;
}

.hero__float-text {
  font-size: 14px;
}

.trust {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding-block: 32px;
  border-block: 1px solid var(--color-line);
}

.trust__item {
  display: flex;
  align-items: center;
  gap: 16px;
}

.trust__item > svg {
  flex-shrink: 0;
  color: var(--color-accent);
}

.trust__title {
  font-weight: 500;
}

.trust__text {
  font-size: 14px;
}

.categories {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.category-tile {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}

.category-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s var(--ease-out);
}

.category-tile:hover img {
  transform: scale(1.08);
}

.category-tile::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgb(10 10 10 / 0.7), transparent 55%);
}

.category-tile__label {
  position: absolute;
  left: 20px;
  bottom: 20px;
  z-index: 1;
  color: #fff;
  font-size: 20px;
  font-weight: 700;
}

.cta {
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 64px 24px;
  margin-bottom: 96px;
  text-align: center;
  background: var(--color-ink);
  color: #fff;
  border-radius: 28px;
}

.cta__icon {
  color: #60a5fa;
}

.cta__title {
  font-size: clamp(26px, 4vw, 36px);
}

.cta__text {
  color: #d4d4d8;
  max-width: 480px;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@media (max-width: 900px) {
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .hero__float {
    left: 16px;
  }

  .trust,
  .categories {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .hero {
    padding-top: 40px;
  }

  .trust,
  .categories {
    gap: 16px;
  }

  .hero__actions .btn {
    flex: 1;
  }
}
</style>
