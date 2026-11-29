<template>
  <div class="app-shell">
    <a href="#main" class="skip-link">Aller au contenu</a>
    <AppHeader />
    <main id="main" class="app-main">
      <slot />
    </main>
    <AppFooter />
    <ToastStack />
    <!-- <div v-if="demoMode" class="demo-badge" role="status">
      Mode démonstration : Strapi n'est pas connecté
    </div> -->
  </div>
</template>

<script setup lang="ts">
const demoMode = useState('shop-demo', () => false)
</script>

<style scoped>
.app-main {
  padding-top: var(--header-height);
}

.demo-badge {
  position: fixed;
  left: 24px;
  bottom: 24px;
  z-index: 60;
  padding: 8px 16px;
  background: var(--color-warning-soft);
  color: var(--color-warning);
  border: 1px solid #fde68a;
  border-radius: var(--radius-pill);
  font-size: 13px;
  box-shadow: var(--shadow-sm);
}
</style>
