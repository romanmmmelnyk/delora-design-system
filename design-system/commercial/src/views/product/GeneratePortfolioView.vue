<template>
  <div class="page page--gen-pdf">
    <section class="gp-hero" aria-labelledby="gp-hero-heading" data-scroll-reveal>
      <div class="gp-hero__inner">
        <p class="gp-hero__eyebrow">Website &amp; portfolio</p>
        <h1 id="gp-hero-heading" class="gp-hero__title">Generate Portfolio (PDF)</h1>
        <p class="gp-hero__lead">
          A one-page <strong class="gp-hero__strong">MODEL CARD</strong> PDF — four photos, your details, the same polished
          layout as the app. Fill the form and download; it runs in your browser, so your shots and info stay on your
          device.
        </p>
        <div class="gp-privacy-banner" role="status">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <p class="gp-privacy-banner__text">
            We don’t store your portfolio or images on our servers for this download. Want product news from us? Check
            marketing below — we’ll only save the email you enter there.
          </p>
        </div>
      </div>
    </section>

    <section class="gp-form-section" aria-labelledby="gp-form-heading" data-scroll-reveal>
      <div class="gp-form-wrap">
        <h2 id="gp-form-heading" class="gp-form-section__title">Your details</h2>

        <form class="gp-form" @submit.prevent="onSubmit">
          <div class="gp-form__grid">
            <div class="gp-field">
              <label class="gp-label" for="gp-name">Full name <span class="gp-req">*</span></label>
              <input
                id="gp-name"
                v-model.trim="form.name"
                type="text"
                class="gp-input"
                autocomplete="name"
                required
                placeholder="Alex Morgan"
              />
            </div>
            <div class="gp-field">
              <label class="gp-label" for="gp-city">City</label>
              <input
                id="gp-city"
                v-model.trim="form.city"
                type="text"
                class="gp-input"
                autocomplete="address-level2"
                placeholder="Paris"
              />
            </div>
            <div class="gp-field">
              <label class="gp-label" for="gp-phone">Phone</label>
              <input
                id="gp-phone"
                v-model.trim="form.phone"
                type="tel"
                class="gp-input"
                autocomplete="tel"
                placeholder="+33 6 12 34 56 78"
              />
            </div>
            <div class="gp-field">
              <label class="gp-label" for="gp-email">Email</label>
              <input
                id="gp-email"
                v-model.trim="form.email"
                type="email"
                class="gp-input"
                autocomplete="email"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div class="gp-photos">
            <p class="gp-label gp-label--block">Photos <span class="gp-req">*</span> — exactly 4 images</p>
            <p class="gp-hint">JPEG, PNG, WebP, or GIF. Cropped to 3:4 like the dashboard export.</p>
            <div class="gp-photos__grid">
              <div v-for="slot in 4" :key="slot" class="gp-photo-slot">
                <label class="gp-photo-label" :for="'gp-file-' + slot">
                  <input
                    :id="'gp-file-' + slot"
                    type="file"
                    class="gp-file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    @change="onFile(slot - 1, $event)"
                  />
                  <template v-if="previews[slot - 1]">
                    <img :src="previews[slot - 1]" alt="" class="gp-photo-preview" />
                    <span class="gp-photo-change">Change</span>
                  </template>
                  <template v-else>
                    <span class="gp-photo-placeholder">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                      Add photo {{ slot }}
                    </span>
                  </template>
                </label>
              </div>
            </div>
          </div>

          <div class="gp-consents" role="group" aria-labelledby="gp-consents-heading">
            <p id="gp-consents-heading" class="gp-consents__title">Consent</p>

            <label class="gp-check">
              <input v-model="consentProcessing" type="checkbox" class="gp-check__input" required />
              <span class="gp-check__text">
                I agree this page may process my details and photos in my browser to build the PDF. Delora doesn’t
                upload or store them for that step.
                <span class="gp-req">*</span>
              </span>
            </label>

            <label class="gp-check">
              <input v-model="consentMarketing" type="checkbox" class="gp-check__input" />
              <span class="gp-check__text">
                Send me Delora updates and tips. If I opt in, you may save my email for marketing — I can unsubscribe
                anytime.
              </span>
            </label>
          </div>

          <p v-if="errorMsg" class="gp-error" role="alert">{{ errorMsg }}</p>

          <div v-if="turnstileSiteKey" class="gp-turnstile-wrap">
            <p class="gp-turnstile-label">Verification</p>
            <div ref="turnstileMount" class="gp-turnstile"></div>
          </div>

          <button
            type="submit"
            class="gp-submit"
            :disabled="busy || !consentProcessing || (turnstileSiteKey && !captchaToken)"
          >
            {{ busy ? 'Generating…' : 'Download PDF' }}
          </button>
        </form>
      </div>
    </section>

    <section class="gp-pitch" aria-labelledby="gp-pitch-heading" data-scroll-reveal>
      <div class="gp-pitch__inner">
        <h2 id="gp-pitch-heading" class="gp-pitch__title">A taste of what bookers get in the app</h2>
        <p class="gp-pitch__lead">
          This page is a quick sketch — drop four shots, see your name on a MODEL CARD sheet, walk away with a PDF.
          The product itself is built for people who send packs every week: gallery sync, profile fields, and exports
          that match what you already maintain in Delora.
        </p>
        <ul class="gp-pitch__list">
          <li>
            <strong>Open a free trial</strong> and you’re not buying blind — explore the dashboard, connect your
            gallery, and generate portfolios from real assets when you’re ready.
          </li>
          <li>
            <strong>Subscriptions fund the runway.</strong> Lite keeps your site and essentials sharp; Pro unlocks
            the heavier workflows agencies expect. Compare what’s in each tier before you commit.
          </li>
          <li>
            <strong>One account, one source of truth.</strong> Stop re-exporting from five apps — keep measurements,
            socials, and bookable presence in sync so the PDF is never the only place your details exist.
          </li>
        </ul>
        <div class="gp-pitch__actions">
          <router-link to="/signup" class="gp-pitch__btn gp-pitch__btn--primary">Start free trial</router-link>
          <router-link to="/product/compare-plans" class="gp-pitch__btn">Compare plans</router-link>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="showTrialModal"
        class="gp-modal-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gp-modal-title"
        @click.self="closeTrialModal"
      >
        <div class="gp-modal">
          <button type="button" class="gp-modal__close" aria-label="Close" @click="closeTrialModal">&times;</button>
          <h2 id="gp-modal-title" class="gp-modal__title">Try the free trial in the app</h2>
          <p class="gp-modal__text">
            You’ve seen the layout — now plug it into the real workflow: synced gallery, Model Card, and exports from
            assets you already manage. Start a trial, no charge to look around.
          </p>
          <div class="gp-modal__actions">
            <router-link to="/signup" class="gp-modal__cta" @click="closeTrialModal">Sign up</router-link>
            <button type="button" class="gp-modal__secondary" @click="closeTrialModal">Maybe later</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script>
import { generatePortfolioPdfPublic } from '../../utils/generatePortfolioPdfPublic.js';
import apiClient from '../../api/client.js';
import { initScrollReveal } from '../../utils/scrollReveal.js';

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

export default {
  name: 'GeneratePortfolioView',
  data() {
    return {
      form: {
        name: '',
        city: '',
        phone: '',
        email: '',
      },
      /** @type {(File | null)[]} */
      files: [null, null, null, null],
      /** @type {(string | null)[]} */
      previews: [null, null, null, null],
      busy: false,
      errorMsg: '',
      showTrialModal: false,
      captchaToken: '',
      /** @type {string | null} */
      turnstileWidgetId: null,
      consentProcessing: false,
      consentMarketing: false,
    };
  },
  computed: {
    turnstileSiteKey() {
      const k = import.meta.env.VITE_TURNSTILE_SITE_KEY;
      return typeof k === 'string' && k.trim() ? k.trim() : '';
    },
  },
  watch: {
    showTrialModal(open) {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = open ? 'hidden' : '';
    },
  },
  mounted() {
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      if (this.turnstileSiteKey) this.initTurnstile();
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
    this.destroyTurnstile();
    this.revokeAllPreviews();
    if (typeof document !== 'undefined') document.body.style.overflow = '';
  },
  methods: {
    closeTrialModal() {
      this.showTrialModal = false;
    },
    revokeAllPreviews() {
      this.previews.forEach((u) => {
        if (u) URL.revokeObjectURL(u);
      });
    },
    onFile(index, e) {
      const input = e.target;
      const file = input.files && input.files[0];
      if (this.previews[index]) {
        URL.revokeObjectURL(this.previews[index]);
        this.previews.splice(index, 1, null);
      }
      this.files.splice(index, 1, null);
      if (!file) return;
      const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowed.includes(file.type)) {
        this.errorMsg = 'Please choose a JPEG, PNG, WebP, or GIF image.';
        input.value = '';
        return;
      }
      this.errorMsg = '';
      this.files.splice(index, 1, file);
      this.previews.splice(index, 1, URL.createObjectURL(file));
    },
    loadTurnstileScript() {
      if (typeof document === 'undefined') return Promise.reject(new Error('No document'));
      if (typeof window !== 'undefined' && window.turnstile) return Promise.resolve();
      return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = TURNSTILE_SCRIPT;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Verification script failed to load'));
        document.head.appendChild(s);
      });
    },
    async initTurnstile() {
      const siteKey = this.turnstileSiteKey;
      const el = this.$refs.turnstileMount;
      if (!siteKey || !el || typeof window === 'undefined') return;
      this.captchaToken = '';
      this.turnstileWidgetId = null;
      try {
        await this.loadTurnstileScript();
      } catch (e) {
        this.errorMsg = e instanceof Error ? e.message : 'Could not load verification.';
        return;
      }
      if (!window.turnstile || !this.$refs.turnstileMount) return;
      this.turnstileWidgetId = window.turnstile.render(this.$refs.turnstileMount, {
        sitekey: siteKey,
        theme: 'dark',
        callback: (token) => {
          this.captchaToken = token;
        },
      });
    },
    destroyTurnstile() {
      if (typeof window !== 'undefined' && window.turnstile && this.turnstileWidgetId != null) {
        try {
          window.turnstile.remove(this.turnstileWidgetId);
        } catch {
          /* ignore */
        }
      }
      this.turnstileWidgetId = null;
      this.captchaToken = '';
    },
    async onSubmit() {
      this.errorMsg = '';
      const missing = this.files.filter((f) => !f).length;
      if (missing > 0) {
        this.errorMsg = 'Please add all 4 photos.';
        return;
      }
      if (this.turnstileSiteKey && !this.captchaToken) {
        this.errorMsg = 'Please complete the verification above.';
        return;
      }
      if (!this.consentProcessing) {
        this.errorMsg = 'Please confirm consent to process your data in the browser.';
        return;
      }
      if (this.consentMarketing) {
        const em = (this.form.email || '').trim();
        if (!em) {
          this.errorMsg = 'Enter your email above to subscribe to marketing, or turn off the marketing checkbox.';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
          this.errorMsg = 'Please enter a valid email address for marketing, or turn off the marketing checkbox.';
          return;
        }
      }
      this.busy = true;
      try {
        await apiClient.verifyPdfPortfolioGate({
          turnstileToken: this.captchaToken || '',
          marketingOptIn: this.consentMarketing === true,
          marketingEmail: this.consentMarketing ? (this.form.email || '').trim() : undefined,
        });
        await generatePortfolioPdfPublic({
          name: this.form.name,
          city: this.form.city,
          phone: this.form.phone,
          email: this.form.email,
          imageFiles: /** @type {File[]} */ (this.files.slice()),
        });
        if (this.turnstileSiteKey && typeof window !== 'undefined' && window.turnstile && this.turnstileWidgetId) {
          try {
            window.turnstile.reset(this.turnstileWidgetId);
          } catch {
            /* ignore */
          }
          this.captchaToken = '';
        }
        this.showTrialModal = true;
      } catch (err) {
        const status = err && typeof err === 'object' && 'status' in err ? err.status : undefined;
        if (status === 429) {
          this.errorMsg = 'Too many attempts. Please wait a minute and try again.';
        } else {
          this.errorMsg = err instanceof Error ? err.message : 'Could not generate PDF.';
        }
      } finally {
        this.busy = false;
      }
    },
  },
};
</script>

<style scoped>
.page--gen-pdf {
  min-height: 100%;
  background: #030304;
}

.gp-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + 6.75rem) 1.25rem 1.75rem;
  overflow: hidden;
}

.gp-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 85% 60% at 50% -25%, rgba(26, 188, 156, 0.12), transparent 55%),
    linear-gradient(180deg, #0c0c12 0%, #030304 55%);
  pointer-events: none;
}

.gp-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 640px;
  margin: 0 auto;
  text-align: center;
}

.gp-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.85);
  margin: 0 0 1rem;
}

.gp-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2rem, 5.5vw, 3rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: #ffffff;
  margin: 0 0 1rem;
}

.gp-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2vw, 1.0625rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  margin: 0 0 1.25rem;
  max-width: 36rem;
  margin-left: auto;
  margin-right: auto;
}

.gp-hero__strong {
  color: rgba(255, 255, 255, 0.95);
  font-weight: 600;
}

.gp-privacy-banner {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 0;
  padding: 0.75rem 1rem;
  max-width: 36rem;
  text-align: left;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.78);
  background: rgba(26, 188, 156, 0.1);
  border: 1px solid rgba(26, 188, 156, 0.25);
  border-radius: 12px;
}

.gp-privacy-banner__text {
  flex: 1;
  min-width: 0;
  margin: 0;
}

.gp-privacy-banner svg {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: rgba(26, 188, 156, 0.9);
}

.gp-turnstile-wrap {
  margin-top: 1rem;
}

.gp-turnstile-label {
  margin: 0 0 0.4rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.gp-turnstile {
  min-height: 65px;
}

.gp-pitch {
  padding: 0 1.25rem 4rem;
}

.gp-pitch__inner {
  max-width: 640px;
  margin: 0 auto;
  padding: 1.5rem 1.35rem 1.6rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.07);
}

.gp-pitch__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.25rem, 3vw, 1.5rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.75rem;
  letter-spacing: -0.02em;
  text-align: center;
}

.gp-pitch__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.68);
  margin: 0 0 1.15rem;
  text-align: center;
}

.gp-pitch__list {
  margin: 0 0 1.35rem;
  padding: 0 0 0 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
}

.gp-pitch__list li {
  margin-bottom: 0.75rem;
}

.gp-pitch__list li:last-child {
  margin-bottom: 0;
}

.gp-pitch__list strong {
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.gp-pitch__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
}

.gp-pitch__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 1.25rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: rgba(255, 255, 255, 0.88);
  background: transparent;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.gp-pitch__btn:hover {
  border-color: rgba(26, 188, 156, 0.45);
  background: rgba(26, 188, 156, 0.08);
}

.gp-pitch__btn--primary {
  border: 0;
  color: #030304;
  background: linear-gradient(135deg, #5eead4, #2dd4bf);
  box-shadow: 0 10px 28px rgba(45, 212, 191, 0.2);
}

.gp-pitch__btn--primary:hover {
  filter: brightness(1.05);
}

.gp-form-section {
  padding: 0 1.25rem 2rem;
}

.gp-form-wrap {
  max-width: 560px;
  margin: 0 auto;
  padding: 1.5rem 1.35rem 1.75rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.gp-form-section__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 1.25rem;
  letter-spacing: -0.02em;
}

.gp-form__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 1rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 560px) {
  .gp-form__grid {
    grid-template-columns: 1fr;
  }
}

.gp-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.gp-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.gp-label--block {
  margin-bottom: 0.15rem;
}

.gp-req {
  color: rgba(248, 113, 113, 0.95);
}

.gp-input {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  padding: 0.55rem 0.75rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
  outline: none;
  transition: border-color 0.2s ease;
}

.gp-input::placeholder {
  color: rgba(255, 255, 255, 0.28);
}

.gp-input:focus {
  border-color: rgba(26, 188, 156, 0.55);
}

.gp-hint {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.45);
}

.gp-consents {
  margin-top: 1.35rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.gp-consents__title {
  margin: 0 0 0.75rem;
  font-family: 'Raleway', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.02em;
}

.gp-check {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.78);
}

.gp-check:last-child {
  margin-bottom: 0;
}

.gp-check__input {
  flex-shrink: 0;
  width: 1.05rem;
  height: 1.05rem;
  margin-top: 0.2rem;
  accent-color: #2dd4bf;
  cursor: pointer;
}

.gp-check__text {
  flex: 1;
  min-width: 0;
}

.gp-photos__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}

.gp-photo-slot {
  min-width: 0;
}

.gp-photo-label {
  display: block;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  background: rgba(0, 0, 0, 0.25);
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: border-color 0.2s ease;
}

.gp-photo-label:hover {
  border-color: rgba(26, 188, 156, 0.4);
}

.gp-file {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  font-size: 0;
}

.gp-photo-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
  text-align: center;
}

.gp-photo-placeholder svg {
  opacity: 0.45;
}

.gp-photo-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gp-photo-change {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.35rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  text-align: center;
  color: #fff;
  background: rgba(0, 0, 0, 0.65);
}

.gp-error {
  margin: 1rem 0 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: #fca5a5;
}

.gp-submit {
  margin-top: 1.25rem;
  width: 100%;
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  color: #030304;
  background: linear-gradient(135deg, #5eead4, #2dd4bf);
  box-shadow: 0 12px 32px rgba(45, 212, 191, 0.25);
  transition: opacity 0.2s ease, transform 0.15s ease;
}

.gp-submit:hover:not(:disabled) {
  transform: translateY(-1px);
}

.gp-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.gp-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background: rgba(3, 3, 4, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.gp-modal {
  position: relative;
  width: 100%;
  max-width: 400px;
  padding: 1.5rem 1.35rem 1.4rem;
  border-radius: 18px;
  background: linear-gradient(165deg, #14161c 0%, #0a0b0e 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 28px 80px rgba(0, 0, 0, 0.55);
}

.gp-modal__close {
  position: absolute;
  top: 0.65rem;
  right: 0.75rem;
  width: 2rem;
  height: 2rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.45);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.gp-modal__close:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.06);
}

.gp-modal__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.65rem;
  padding-right: 1.5rem;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.gp-modal__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 1.25rem;
}

.gp-modal__actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.gp-modal__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  color: #030304;
  background: linear-gradient(135deg, #5eead4, #2dd4bf);
}

.gp-modal__cta:hover {
  filter: brightness(1.06);
}

.gp-modal__secondary {
  min-height: 42px;
  border: none;
  border-radius: 10px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.55);
  background: transparent;
  cursor: pointer;
}

.gp-modal__secondary:hover {
  color: rgba(255, 255, 255, 0.85);
}
</style>
