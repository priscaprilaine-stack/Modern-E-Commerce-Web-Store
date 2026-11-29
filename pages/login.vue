<template>
  <div class="auth container">
    <div class="card auth__card reveal">
      <header class="auth__head">
        <p class="eyebrow">Bon retour</p>
        <h1 class="h2">Connexion</h1>
        <p class="muted">Accédez à votre compte et à votre espace personnel.</p>
      </header>

      <form class="auth__form" novalidate @submit.prevent="submit">
        <div class="field">
          <label class="label" for="login-email">Email</label>
          <input
            id="login-email"
            v-model.trim="email"
            class="input"
            :class="{ 'is-invalid': errors.email }"
            type="email"
            autocomplete="email"
          />
          <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
        </div>

        <div class="field">
          <label class="label" for="login-password">Mot de passe</label>
          <div class="password">
            <input
              id="login-password"
              v-model="password"
              class="input password__input"
              :class="{ 'is-invalid': errors.password }"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
            />
            <button type="button" class="password__toggle" :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'" @click="showPassword = !showPassword">
              <EyeOff v-if="showPassword" :size="18" />
              <Eye v-else :size="18" />
            </button>
          </div>
          <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
        </div>

        <p v-if="serverError" class="alert alert--error" role="alert">{{ serverError }}</p>

        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          <LoaderCircle v-if="loading" class="spinner" :size="18" />
          {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
        </button>
      </form>

      <p class="muted auth__switch">
        Pas encore de compte ?
        <NuxtLink to="/register">Créer un compte</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Eye, EyeOff, LoaderCircle } from 'lucide-vue-next'
import { authErrorMessage } from '~/utils/errors'

const route = useRoute()
const { login, isAuthenticated } = useAuth()
const { push } = useToast()

const redirectTo = computed(() => {
  const target = route.query.redirect
  return typeof target === 'string' && target.startsWith('/') ? target : '/dashboard'
})

if (isAuthenticated.value) navigateTo(redirectTo.value)

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const serverError = ref('')
const errors = reactive<{ email?: string, password?: string }>({})

const validate = () => {
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? undefined : 'Saisissez une adresse email valide.'
  errors.password = password.value ? undefined : 'Saisissez votre mot de passe.'
  return !errors.email && !errors.password
}

const submit = async () => {
  serverError.value = ''
  if (!validate()) return

  loading.value = true
  try {
    await login(email.value, password.value)
    push({ type: 'success', title: 'Bienvenue !', message: 'Vous êtes connecté.' })
    await navigateTo(redirectTo.value)
  } catch (error) {
    serverError.value = authErrorMessage(error)
  } finally {
    loading.value = false
  }
}

useSeoMeta({
  title: 'Connexion | Atelier Nord',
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
  width: min(440px, 100%);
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

.password {
  position: relative;
}

.password__input {
  padding-right: 52px;
}

.password__toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--color-muted);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.password__toggle:hover {
  background: var(--color-surface);
  color: var(--color-ink);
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
