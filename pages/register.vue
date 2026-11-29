<template>
  <div class="auth container">
    <div class="card auth__card reveal">
      <header class="auth__head">
        <p class="eyebrow">Bienvenue</p>
        <h1 class="h2">Créer un compte</h1>
        <p class="muted">Suivez vos commandes et gagnez du temps à chaque achat.</p>
      </header>

      <form class="auth__form" novalidate @submit.prevent="submit">
        <div class="field">
          <label class="label" for="register-username">Nom d'utilisateur</label>
          <input id="register-username" v-model.trim="form.username" class="input" :class="{ 'is-invalid': errors.username }" type="text" autocomplete="username" />
          <p v-if="errors.username" class="field-error">{{ errors.username }}</p>
        </div>

        <div class="field">
          <label class="label" for="register-email">Email</label>
          <input id="register-email" v-model.trim="form.email" class="input" :class="{ 'is-invalid': errors.email }" type="email" autocomplete="email" />
          <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
        </div>

        <div class="field">
          <label class="label" for="register-password">Mot de passe</label>
          <input id="register-password" v-model="form.password" class="input" :class="{ 'is-invalid': errors.password }" type="password" autocomplete="new-password" />
          <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
        </div>

        <div class="field">
          <label class="label" for="register-confirm">Confirmer le mot de passe</label>
          <input id="register-confirm" v-model="form.confirm" class="input" :class="{ 'is-invalid': errors.confirm }" type="password" autocomplete="new-password" />
          <p v-if="errors.confirm" class="field-error">{{ errors.confirm }}</p>
        </div>

        <p v-if="serverError" class="alert alert--error" role="alert">{{ serverError }}</p>

        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          <LoaderCircle v-if="loading" class="spinner" :size="18" />
          {{ loading ? 'Création du compte...' : 'Créer mon compte' }}
        </button>
      </form>

      <p class="muted auth__switch">
        Déjà inscrit ?
        <NuxtLink to="/login">Se connecter</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { LoaderCircle } from 'lucide-vue-next'
import { authErrorMessage } from '~/utils/errors'

const { register, isAuthenticated } = useAuth()
const { push } = useToast()

if (isAuthenticated.value) navigateTo('/dashboard')

const form = reactive({ username: '', email: '', password: '', confirm: '' })
const errors = reactive<Partial<Record<keyof typeof form, string>>>({})
const loading = ref(false)
const serverError = ref('')

const validate = () => {
  errors.username = form.username.length >= 3 ? undefined : 'Au moins 3 caractères.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? undefined : 'Saisissez une adresse email valide.'
  errors.password = form.password.length >= 8 ? undefined : 'Au moins 8 caractères.'
  errors.confirm = form.confirm === form.password ? undefined : 'Les mots de passe ne correspondent pas.'
  return Object.values(errors).every(value => !value)
}

const submit = async () => {
  serverError.value = ''
  if (!validate()) return

  loading.value = true
  try {
    await register(form.username, form.email, form.password)
    push({ type: 'success', title: 'Compte créé', message: 'Bienvenue chez Atelier Nord.' })
    await navigateTo('/dashboard')
  } catch (error) {
    serverError.value = authErrorMessage(error)
  } finally {
    loading.value = false
  }
}

useSeoMeta({
  title: 'Créer un compte | Atelier Nord',
  robots: 'noindex',
})
</script>

<style scoped>
.auth {
  display: grid;
  place-items: center;
  min-height: calc(100vh - var(--header-height));
  padding-block: 48px 96px;
}

.auth__card {
  width: min(480px, 100%);
  display: grid;
  gap: 28px;
  padding: 40px;
}

.auth__head {
  display: grid;
  gap: 8px;
}

.auth__head .h2 {
  margin-top: 4px;
}

.auth__form {
  display: grid;
  gap: 20px;
}

.auth__switch {
  text-align: center;
  font-size: 14px;
}

.auth__switch a {
  color: var(--color-ink);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (max-width: 560px) {
  .auth__card {
    padding: 28px 24px;
  }
}
</style>
