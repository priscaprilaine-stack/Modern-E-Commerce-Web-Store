<template>
  <div class="dashboard container">
    <header class="dashboard__head reveal">
      <div>
        <p class="eyebrow">Mon espace</p>
        <h1 class="h2">Bonjour, {{ user?.username ?? 'client' }}</h1>
      </div>
      <button class="btn btn-outline btn-sm" @click="handleLogout">
        <LogOut :size="16" />
        Se déconnecter
      </button>
    </header>

    <div class="grid">
      <section class="card panel reveal">
        <div class="panel__icon"><UserRound :size="20" /></div>
        <h2 class="h3">Mon profil</h2>
        <dl class="details">
          <div>
            <dt>Nom d'utilisateur</dt>
            <dd>{{ user?.username }}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{{ user?.email }}</dd>
          </div>
        </dl>
      </section>

      <section class="card panel reveal" style="animation-delay: 80ms">
        <div class="panel__icon"><ShoppingBag :size="20" /></div>
        <h2 class="h3">Mon panier</h2>
        <p class="panel__value">{{ count }} article{{ count > 1 ? 's' : '' }}</p>
        <p class="muted panel__text">{{ count ? `Sous-total : ${formatPrice(subtotal)}` : 'Votre panier est actuellement vide.' }}</p>
        <NuxtLink to="/cart" class="panel__link">Voir mon panier <ArrowRight :size="16" /></NuxtLink>
      </section>

      <section class="card panel reveal" style="animation-delay: 160ms">
        <div class="panel__icon"><Package :size="20" /></div>
        <h2 class="h3">Mes commandes</h2>
        <p class="muted panel__text">L'historique de vos commandes apparaîtra ici dès l'activation des paiements.</p>
      </section>

      <section class="card panel reveal" style="animation-delay: 240ms">
        <div class="panel__icon"><Compass :size="20" /></div>
        <h2 class="h3">Continuer</h2>
        <div class="panel__links">
          <NuxtLink to="/products" class="panel__link">Explorer le catalogue <ArrowRight :size="16" /></NuxtLink>
          <NuxtLink to="/contact" class="panel__link">Nous contacter <ArrowRight :size="16" /></NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Compass, LogOut, Package, ShoppingBag, UserRound } from 'lucide-vue-next'
import { formatPrice } from '~/utils/format'

definePageMeta({ middleware: 'auth' })

const { user, logout } = useAuth()
const { count, subtotal } = useCart()
const { push } = useToast()

const handleLogout = async () => {
  logout()
  push({ type: 'info', title: 'Déconnexion effectuée', message: 'À très bientôt.' })
  await navigateTo('/')
}

useSeoMeta({
  title: 'Mon espace | Atelier Nord',
  robots: 'noindex',
})
</script>

<style scoped>
.dashboard {
  padding-block: 48px 96px;
}

.dashboard__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.dashboard__head .h2 {
  margin-top: 8px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.panel {
  display: grid;
  align-content: start;
  gap: 12px;
  padding: 32px;
  transition: transform 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out);
}

.panel:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.panel__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 8px;
  border-radius: 12px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.panel__value {
  font-size: 28px;
  font-weight: 700;
}

.panel__text {
  font-size: 15px;
}

.details {
  display: grid;
  gap: 16px;
  margin: 0;
}

.details dt {
  font-size: 13px;
  color: var(--color-muted);
}

.details dd {
  margin: 4px 0 0;
  font-weight: 500;
  overflow-wrap: anywhere;
}

.panel__links {
  display: grid;
  gap: 12px;
}

.panel__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  font-weight: 500;
  transition: gap 0.3s var(--ease-out), color 0.2s ease;
}

.panel__link:hover {
  gap: 12px;
  color: var(--color-accent);
}

@media (max-width: 720px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
