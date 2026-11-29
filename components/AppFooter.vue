<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <NuxtLink to="/" class="footer__logo">
          <span class="footer__mark"><ShoppingBag :size="16" /></span>
          Atelier Nord
        </NuxtLink>
        <p class="muted footer__text">Des pièces sélectionnées avec soin, livrées partout en France.</p>
      </div>

      <div>
        <h3 class="eyebrow footer__title">Boutique</h3>
        <ul class="footer__list">
          <li><NuxtLink to="/products">Catalogue</NuxtLink></li>
          <li><NuxtLink to="/categories">Catégories</NuxtLink></li>
          <li><NuxtLink to="/cart">Panier</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="eyebrow footer__title">Entreprise</h3>
        <ul class="footer__list">
          <li><NuxtLink to="/about">À propos</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="eyebrow footer__title">Contact</h3>
        <ul class="footer__list footer__contact">
          <li><Mail :size="16" /> contact@atelier-nord.fr</li>
          <li><Phone :size="16" /> 01 23 45 67 89</li>
        </ul>
      </div>
    </div>

    <div class="container footer__bottom">
      <p class="muted">&copy; {{ year }} Atelier Nord. Tous droits réservés.</p>
      <p class="muted">Paiements sécurisés</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Mail, Phone, ShoppingBag } from 'lucide-vue-next'

const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: 96px;
  padding-top: 64px;
  background: var(--color-surface);
  border-top: 1px solid var(--color-line);
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: 40px;
}

.footer__logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
}

.footer__mark {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--color-ink);
  color: #fff;
}

.footer__text {
  margin-top: 16px;
  max-width: 300px;
}

.footer__title {
  margin-bottom: 16px;
}

.footer__list {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--color-ink-soft);
}

.footer__list a {
  transition: color 0.2s ease;
}

.footer__list a:hover {
  color: var(--color-accent);
}

.footer__contact li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 48px;
  padding-block: 24px;
  border-top: 1px solid var(--color-line);
  font-size: 14px;
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
