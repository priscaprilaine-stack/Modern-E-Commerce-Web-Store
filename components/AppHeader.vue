<template>
  <header class="header" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
    <div class="container header__inner">
      <NuxtLink to="/" class="brand" aria-label="Atelier Nord, accueil">
        <span class="brand__mark"><ShoppingBag :size="18" /></span>
        <span class="brand__name">Atelier Nord</span>
      </NuxtLink>

      <nav class="nav" :class="{ 'is-open': menuOpen }" aria-label="Navigation principale">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="nav__link" active-class="is-active">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="header__actions">
        <form class="search" role="search" @submit.prevent>
          <Search :size="18" class="search__icon" />
          <input
            v-model="query"
            type="search"
            class="search__input"
            placeholder="Rechercher un produit"
            aria-label="Rechercher un produit"
          />
        </form>

        <NuxtLink to="/dashboard" class="icon-btn" :aria-label="isAuthenticated ? 'Mon compte' : 'Se connecter'">
          <User :size="20" />
        </NuxtLink>

        <NuxtLink to="/cart" class="icon-btn cart-link" aria-label="Panier">
          <ShoppingBag :size="20" />
          <span v-if="count > 0" class="cart-link__count">{{ count }}</span>
        </NuxtLink>

        <button class="icon-btn menu-toggle" :aria-expanded="menuOpen" aria-label="Ouvrir le menu" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Menu, Search, ShoppingBag, User, X } from 'lucide-vue-next'

const links = [
  { to: '/products', label: 'Catalogue' },
  { to: '/categories', label: 'Catégories' },
  { to: '/about', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

const route = useRoute()
const router = useRouter()
const { count } = useCart()
const { isAuthenticated } = useAuth()

const menuOpen = ref(false)
const scrolled = ref(false)
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

const onScroll = () => {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(() => route.fullPath, () => {
  menuOpen.value = false
})

watch(() => route.query.q, (value) => {
  const next = typeof value === 'string' ? value : ''
  if (next !== query.value) query.value = next
})

let searchTimer: ReturnType<typeof setTimeout> | undefined

watch(query, (value) => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    const term = value.trim()
    const current = typeof route.query.q === 'string' ? route.query.q : ''
    if (term === current) return
    if (!term && route.path !== '/products') return
    router.push({ path: '/products', query: { ...route.query, q: term || undefined } })
  }, 300)
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: var(--header-height);
  background: rgb(255 255 255 / 0.8);
  backdrop-filter: saturate(180%) blur(16px);
  -webkit-backdrop-filter: saturate(180%) blur(16px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
}

.header.is-scrolled {
  border-color: var(--color-line);
  box-shadow: var(--shadow-sm);
  background: rgb(255 255 255 / 0.95);
}

.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 32px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.brand__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--color-ink);
  color: #fff;
  transition: transform 0.4s var(--ease-out), background-color 0.3s ease;
}

.brand:hover .brand__mark {
  transform: rotate(-8deg) scale(1.05);
  background: var(--color-accent);
}

.nav {
  display: flex;
  gap: 8px;
  margin-left: auto;
}

.nav__link {
  position: relative;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  font-size: 15px;
  color: var(--color-ink-soft);
  transition: color 0.25s ease, background-color 0.25s ease;
}

.nav__link:hover {
  color: var(--color-ink);
  background: var(--color-surface);
}

.nav__link.is-active {
  color: var(--color-ink);
  font-weight: 500;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search {
  position: relative;
  width: 240px;
}

.search__icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
  pointer-events: none;
}

.search__input {
  width: 100%;
  height: 40px;
  padding: 0 16px 0 40px;
  background: var(--color-surface);
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  font-size: 14px;
  transition: border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease, width 0.4s var(--ease-out);
}

.search__input:focus {
  outline: none;
  background: var(--color-paper);
  border-color: var(--color-accent);
  box-shadow: 0 0 0 4px var(--color-accent-soft);
}

.icon-btn {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  transition: background-color 0.25s ease, transform 0.3s var(--ease-out);
}

.icon-btn:hover {
  background: var(--color-surface);
  transform: translateY(-1px);
}

.cart-link__count {
  position: absolute;
  top: 4px;
  right: 2px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: #fff;
  font-size: 11px;
  font-weight: 500;
  line-height: 20px;
  text-align: center;
  animation: fade-up 0.4s var(--ease-out) both;
}

.menu-toggle {
  display: none;
}

@media (max-width: 1100px) {
  .search {
    width: 180px;
  }
}

@media (max-width: 900px) {
  .header__inner {
    gap: 16px;
  }

  .nav {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 4px;
    padding: 16px 24px 24px;
    margin: 0;
    background: var(--color-paper);
    border-bottom: 1px solid var(--color-line);
    box-shadow: var(--shadow-md);
    opacity: 0;
    transform: translateY(-8px);
    pointer-events: none;
    transition: opacity 0.3s ease, transform 0.4s var(--ease-out);
  }

  .nav.is-open {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }

  .nav__link {
    padding: 12px 8px;
    font-size: 17px;
  }

  .search {
    display: none;
  }

  .menu-toggle {
    display: grid;
  }
}
</style>
