<template>
  <div class="about">
    <section class="about-hero container">
      <div class="about-hero__text reveal">
        <p class="eyebrow">À propos</p>
        <h1 class="h1">Une boutique pensée pour durer.</h1>
        <p class="lead">
          Atelier Nord sélectionne des vêtements, chaussures, accessoires et produits électroniques pour leur qualité, leur design et leur longévité.
        </p>
      </div>
      <img
        class="about-hero__image reveal"
        style="animation-delay: 120ms"
        src="https://images.pexels.com/photos/7818329/pexels-photo-7818329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
        alt="Mannequin en tenue décontractée devant un mur clair"
        width="940"
        height="940"
      />
    </section>

    <section class="section container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Nos valeurs</p>
          <h2 class="h2">Ce qui guide chacune de nos décisions</h2>
        </div>
      </div>
      <div class="values">
        <article v-for="(value, index) in values" :key="value.title" class="card value lift reveal" :style="{ animationDelay: `${index * 100}ms` }">
          <span class="value__icon"><component :is="value.icon" :size="22" /></span>
          <h3 class="h3">{{ value.title }}</h3>
          <p class="muted">{{ value.text }}</p>
        </article>
      </div>
    </section>

    <section class="section container story">
      <p class="eyebrow">Notre histoire</p>
      <h2 class="h2">Du goût des belles choses à une boutique accessible à tous.</h2>
      <p class="lead">
        Nous croyons qu'un achat doit être un plaisir : un parcours clair, des produits honnêtes et un service qui répond vite.
        Chaque article de notre catalogue est choisi, décrit avec précision et livré avec soin.
      </p>
    </section>

    <section class="container">
      <div class="cta">
        <h2 class="cta__title">Envie de découvrir la collection ?</h2>
        <div class="cta__actions">
          <NuxtLink to="/products" class="btn btn-accent">Voir le catalogue</NuxtLink>
          <NuxtLink to="/contact" class="btn btn-outline">Nous contacter</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { Gem, HeartHandshake, Leaf } from 'lucide-vue-next'

const values = [
  { icon: Gem, title: 'Exigence', text: 'Chaque produit est testé et sélectionné selon des critères de finition et de matière stricts.' },
  { icon: Leaf, title: 'Durabilité', text: 'Nous privilégions les marques engagées et les pièces conçues pour durer plusieurs saisons.' },
  { icon: HeartHandshake, title: 'Accompagnement', text: 'Une équipe disponible pour vous conseiller, échanger ou retourner un article sans complication.' },
]

useSeoMeta({
  title: 'À propos | Atelier Nord',
  description: 'Découvrez l\'histoire et les valeurs d\'Atelier Nord, une boutique en ligne premium.',
  ogImage: 'https://images.pexels.com/photos/7818329/pexels-photo-7818329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
})
</script>

<style scoped>
.about {
  padding-top: 48px;
}

.about-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 64px;
  padding-block: 48px 32px;
}

.about-hero__text .h1 {
  margin: 16px 0 24px;
}

.about-hero__image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 28px;
  box-shadow: var(--shadow-lg);
}

.values {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.value {
  display: grid;
  gap: 12px;
  padding: 32px;
}

.value__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 8px;
  border-radius: 14px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.story {
  display: grid;
  gap: 16px;
  max-width: 760px;
}

.story .h2 {
  margin-top: 8px;
}

.cta {
  display: grid;
  justify-items: center;
  gap: 24px;
  padding: 64px 24px;
  margin-bottom: 96px;
  text-align: center;
  background: var(--color-surface);
  border-radius: 28px;
}

.cta__title {
  font-size: clamp(26px, 4vw, 36px);
}

.cta__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

@media (max-width: 900px) {
  .about-hero {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .values {
    grid-template-columns: 1fr;
  }
}
</style>
