<template>
  <div class="skeleton-card" aria-hidden="true">
    <div class="skeleton skeleton-card__media" />
    <div class="skeleton-card__body">
      <div class="skeleton skeleton-card__line skeleton-card__line--short" />
      <div class="skeleton skeleton-card__line" />
      <div class="skeleton skeleton-card__line skeleton-card__line--short" />
      <div class="skeleton skeleton-card__button" />
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  overflow: hidden;
  background: var(--color-paper);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
}

.skeleton-card__media {
  aspect-ratio: 1 / 1;
  border-radius: 0;
}

.skeleton-card__body {
  display: grid;
  gap: 12px;
  padding: 20px;
}

.skeleton-card__line {
  height: 14px;
}

.skeleton-card__line--short {
  width: 40%;
}

.skeleton-card__button {
  height: 40px;
  margin-top: 8px;
  border-radius: var(--radius-pill);
}
</style>
