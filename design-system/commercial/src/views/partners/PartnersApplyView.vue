<template>
  <div class="pa">
    <section class="pa-hero" aria-labelledby="pa-hero-heading">
      <div class="pa-hero__bg" aria-hidden="true">
        <img
          class="pa-hero__img"
          src="/images/random/landscapemodel.webp"
          alt=""
          loading="eager"
          decoding="async"
        />
        <div class="pa-hero__scrim" />
        <div class="pa-hero__grain" aria-hidden="true" />
      </div>
      <div class="pa__inner pa-hero__inner">
        <router-link to="/partners/program" class="pa-back">← Partners Program</router-link>
        <p class="pa-eyebrow">Partners</p>
        <h1 id="pa-hero-heading" class="pa-hero__title">Apply as a partner</h1>
        <p class="pa-hero__lead">
          Tell us about your agency. We’ll reply by email — usually within a few business days.
        </p>
      </div>
    </section>

    <div class="pa__inner pa-main" data-scroll-reveal>
      <form class="pa-form" novalidate @submit.prevent="submit">
        <div class="pa-form__fields">
          <label class="pa-field">
            <span class="pa-field__label">Agency or company <span class="pa-field__req" aria-hidden="true">*</span></span>
            <input
              v-model.trim="agency"
              class="pa-field__input"
              type="text"
              name="agency"
              autocomplete="organization"
              required
              maxlength="200"
              placeholder="e.g. Your agency name"
            />
          </label>

          <label class="pa-field">
            <span class="pa-field__label">Your name <span class="pa-field__req" aria-hidden="true">*</span></span>
            <input
              v-model.trim="contactName"
              class="pa-field__input"
              type="text"
              name="contactName"
              autocomplete="name"
              required
              maxlength="120"
              placeholder="Primary contact"
            />
          </label>

          <label class="pa-field">
            <span class="pa-field__label">Work email <span class="pa-field__req" aria-hidden="true">*</span></span>
            <input
              v-model.trim="email"
              class="pa-field__input"
              type="email"
              name="email"
              autocomplete="email"
              required
              inputmode="email"
              maxlength="200"
              placeholder="you@agency.com"
            />
          </label>

          <label class="pa-field">
            <span class="pa-field__label">Website <span class="pa-field__opt">(optional)</span></span>
            <input
              v-model.trim="website"
              class="pa-field__input"
              type="url"
              name="website"
              autocomplete="url"
              maxlength="500"
              placeholder="https://"
            />
          </label>

          <label class="pa-field pa-field--full">
            <span class="pa-field__label">Rough roster size <span class="pa-field__opt">(optional)</span></span>
            <input
              v-model.trim="rosterSize"
              class="pa-field__input"
              type="text"
              name="rosterSize"
              maxlength="80"
              placeholder="e.g. 20–50 models"
            />
          </label>

          <label class="pa-field pa-field--full">
            <span class="pa-field__label">Anything else we should know? <span class="pa-field__req" aria-hidden="true">*</span></span>
            <textarea
              v-model.trim="message"
              class="pa-field__textarea"
              name="message"
              required
              rows="5"
              maxlength="4000"
              placeholder="Goals, timeline, or how you’d like to work together."
            />
          </label>
        </div>

        <p v-if="error" class="pa-form__error" role="alert">{{ error }}</p>

        <p class="pa-form__privacy">
          By sending this, you agree we may use these details only to respond to your partnership enquiry.
        </p>

        <div class="pa-form__actions">
          <button type="submit" class="pa-form__submit">Open email to send</button>
        </div>

        <p v-if="mailtoOpened" class="pa-form__hint">
          Your email app should open with this message addressed to
          <a class="pa-form__mailto" :href="mailtoHref">{{ partnerEmail }}</a>. If nothing opens, copy that address
          into your mail client.
        </p>
      </form>
    </div>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

const PARTNER_EMAIL = 'mail@trydelora.com';

export default {
  name: 'PartnersApplyView',
  data() {
    return {
      agency: '',
      contactName: '',
      email: '',
      website: '',
      rosterSize: '',
      message: '',
      error: '',
      mailtoOpened: false,
      partnerEmail: PARTNER_EMAIL,
    };
  },
  computed: {
    mailtoHref() {
      return `mailto:${PARTNER_EMAIL}`;
    },
  },
  mounted() {
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
  },
  methods: {
    submit() {
      this.error = '';
      if (!this.agency || !this.contactName || !this.email || !this.message) {
        this.error = 'Please fill in all required fields.';
        return;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
      if (!emailOk) {
        this.error = 'Please enter a valid email address.';
        return;
      }

      const subject = 'Partners Program application';
      let body = `Partners Program — application\n\n`;
      body += `Agency / company: ${this.agency}\n`;
      body += `Contact name: ${this.contactName}\n`;
      body += `Work email: ${this.email}\n`;
      if (this.website) body += `Website: ${this.website}\n`;
      if (this.rosterSize) body += `Roster size: ${this.rosterSize}\n`;
      body += `\n---\n\n${this.message}\n`;

      const href = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      this.mailtoOpened = true;
      window.location.href = href;
    },
  },
};
</script>

<style scoped>
.pa {
  min-height: 100%;
  background: #030304;
  color: rgba(255, 255, 255, 0.92);
  padding-bottom: 4rem;
}

.pa__inner {
  width: 100%;
  max-width: 1120px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
}

.pa-hero {
  position: relative;
  min-height: min(48vh, 420px);
  display: flex;
  align-items: flex-end;
  padding: calc(env(safe-area-inset-top, 0px) + 4.5rem) 0 2.5rem;
  overflow: hidden;
}

.pa-hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.pa-hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 38%;
  transform: scale(1.04);
}

.pa-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(3, 3, 4, 0.45) 0%, rgba(3, 3, 4, 0.55) 50%, #030304 100%),
    radial-gradient(ellipse 85% 55% at 50% 30%, transparent 0%, rgba(3, 3, 4, 0.75) 100%);
}

.pa-hero__grain {
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

.pa-hero__inner {
  position: relative;
  z-index: 1;
  text-align: left;
}

.pa-back {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(26, 188, 156, 0.95);
  text-decoration: none;
  display: inline-block;
  margin-bottom: 1.25rem;
  transition: opacity 0.2s ease;
}

.pa-back:hover {
  opacity: 0.85;
}

.pa-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.9);
  margin: 0 0 1rem;
}

.pa-hero__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.85rem, 4.5vw, 2.75rem);
  line-height: 1.1;
  letter-spacing: -0.04em;
  margin: 0 0 1rem;
  color: #fff;
}

.pa-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2vw, 1.125rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  margin: 0;
  max-width: 36rem;
}

.pa-main {
  padding-top: 2.5rem;
}

.pa-form {
  max-width: 640px;
}

.pa-form__fields {
  display: grid;
  gap: 1.25rem;
}

@media (min-width: 600px) {
  .pa-form__fields {
    grid-template-columns: 1fr 1fr;
  }

  .pa-field--full {
    grid-column: 1 / -1;
  }
}

.pa-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.pa-field__label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.82);
}

.pa-field__req {
  color: rgba(26, 188, 156, 0.95);
}

.pa-field__opt {
  font-weight: 400;
  color: rgba(255, 255, 255, 0.45);
}

.pa-field__input,
.pa-field__textarea {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 0.65rem 0.85rem;
  outline: none;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.pa-field__input::placeholder,
.pa-field__textarea::placeholder {
  color: rgba(255, 255, 255, 0.35);
}

.pa-field__input:hover,
.pa-field__textarea:hover {
  border-color: rgba(255, 255, 255, 0.2);
}

.pa-field__input:focus,
.pa-field__textarea:focus {
  border-color: rgba(26, 188, 156, 0.55);
  background: rgba(255, 255, 255, 0.08);
}

.pa-field__textarea {
  resize: vertical;
  min-height: 7rem;
  line-height: 1.5;
}

.pa-form__error {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: #fca5a5;
  margin: 1rem 0 0;
}

.pa-form__privacy {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.42);
  margin: 1.5rem 0 0;
  max-width: 40rem;
}

.pa-form__actions {
  margin-top: 1.5rem;
}

.pa-form__submit {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: #030304;
  background: rgba(26, 188, 156, 0.95);
  border: none;
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.pa-form__submit:hover {
  background: #1ed4b0;
  transform: translateY(-1px);
}

.pa-form__hint {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.55);
  margin: 1.75rem 0 0;
  padding: 1rem 1.15rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  max-width: 40rem;
}

.pa-form__mailto {
  color: rgba(26, 188, 156, 0.95);
  word-break: break-all;
}
</style>
