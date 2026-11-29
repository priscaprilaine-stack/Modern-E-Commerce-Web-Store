<template>
  <div class="contact container">
    <div class="contact__grid">
      <section class="contact__info reveal">
        <p class="eyebrow">Contact</p>
        <h1 class="h2">Une question, une demande ?</h1>
        <p class="lead">Notre équipe vous répond sous 24 heures ouvrées, du lundi au vendredi.</p>

        <ul class="channels">
          <li class="channel">
            <span class="channel__icon"><Mail :size="18" /></span>
            <div>
              <p class="channel__label">Email</p>
              <a href="mailto:contact@atelier-nord.fr">contact@atelier-nord.fr</a>
            </div>
          </li>
          <li class="channel">
            <span class="channel__icon"><Phone :size="18" /></span>
            <div>
              <p class="channel__label">Téléphone</p>
              <a href="tel:+33123456789">01 23 45 67 89</a>
            </div>
          </li>
          <li class="channel">
            <span class="channel__icon"><MapPin :size="18" /></span>
            <div>
              <p class="channel__label">Atelier</p>
              <p>12 rue de la Mode, 75002 Paris</p>
            </div>
          </li>
        </ul>
      </section>

      <section class="card form reveal" style="animation-delay: 120ms">
        <form novalidate @submit.prevent="submit">
          <div class="grid-2">
            <div class="field">
              <label class="label" for="contact-name">Nom</label>
              <input id="contact-name" v-model.trim="form.name" class="input" :class="{ 'is-invalid': errors.name }" type="text" autocomplete="name" />
              <p v-if="errors.name" class="field-error">{{ errors.name }}</p>
            </div>
            <div class="field">
              <label class="label" for="contact-email">Email</label>
              <input id="contact-email" v-model.trim="form.email" class="input" :class="{ 'is-invalid': errors.email }" type="email" autocomplete="email" />
              <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
            </div>
          </div>

          <div class="field">
            <label class="label" for="contact-subject">Sujet</label>
            <select id="contact-subject" v-model="form.subject" class="input">
              <option value="Question sur une commande">Question sur une commande</option>
              <option value="Produit et disponibilité">Produit et disponibilité</option>
              <option value="Retours et échanges">Retours et échanges</option>
              <option value="Autre demande">Autre demande</option>
            </select>
          </div>

          <div class="field">
            <label class="label" for="contact-message">Message</label>
            <textarea
              id="contact-message"
              v-model.trim="form.message"
              class="input textarea"
              :class="{ 'is-invalid': errors.message }"
              rows="6"
              placeholder="Décrivez votre demande en quelques lignes"
            />
            <p v-if="errors.message" class="field-error">{{ errors.message }}</p>
          </div>

          <button type="submit" class="btn btn-primary btn-block">
            <Send :size="18" />
            Envoyer le message
          </button>
        </form>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Mail, MapPin, Phone, Send } from 'lucide-vue-next'

const { push } = useToast()

const form = reactive({ name: '', email: '', subject: 'Question sur une commande', message: '' })
const errors = reactive<Partial<Record<'name' | 'email' | 'message', string>>>({})

const validate = () => {
  errors.name = form.name.length >= 2 ? undefined : 'Saisissez votre nom.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? undefined : 'Saisissez une adresse email valide.'
  errors.message = form.message.length >= 10 ? undefined : 'Votre message doit contenir au moins 10 caractères.'
  return Object.values(errors).every(value => !value)
}

const submit = () => {
  if (!validate()) return

  const body = `Nom : ${form.name}\nEmail : ${form.email}\n\n${form.message}`
  const link = `mailto:contact@atelier-nord.fr?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
  window.location.href = link
  push({ type: 'info', title: 'Messagerie ouverte', message: 'Vérifiez que votre message est bien prêt à être envoyé.' })
}

useSeoMeta({
  title: 'Contact | Atelier Nord',
  description: 'Contactez l\'équipe Atelier Nord pour toute question sur vos commandes, nos produits ou vos retours.',
})
</script>

<style scoped>
.contact {
  padding-block: 56px 96px;
}

.contact__grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 64px;
  align-items: start;
}

.contact__info .h2 {
  margin: 8px 0 16px;
}

.channels {
  display: grid;
  gap: 24px;
  margin: 48px 0 0;
  padding: 0;
  list-style: none;
}

.channel {
  display: flex;
  align-items: center;
  gap: 16px;
}

.channel__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 12px;
  background: var(--color-surface);
  color: var(--color-accent);
}

.channel__label {
  font-size: 13px;
  color: var(--color-muted);
}

.channel a {
  font-weight: 500;
  transition: color 0.2s ease;
}

.channel a:hover {
  color: var(--color-accent);
}

.form {
  display: grid;
  padding: 40px;
}

.form form {
  display: grid;
  gap: 24px;
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.textarea {
  height: auto;
  padding: 14px 16px;
  resize: vertical;
  line-height: 1.5;
}

@media (max-width: 900px) {
  .contact__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 560px) {
  .form {
    padding: 24px;
  }

  .grid-2 {
    grid-template-columns: 1fr;
  }
}
</style>
