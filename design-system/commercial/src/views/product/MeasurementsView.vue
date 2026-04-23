<template>
  <div class="page page--measurements">
    <section class="meas-hero" aria-labelledby="meas-hero-heading" data-scroll-reveal>
      <div class="meas-hero__grid">
        <div class="meas-hero__copy">
          <p class="meas-hero__eyebrow">Model Card</p>
          <h1 id="meas-hero-heading" class="meas-hero__title">Measurements</h1>
          <p class="meas-hero__lead">
            Keep the numbers bookers ask for in one place — mapped on a body view, stored clearly, and ready
            for your Model Card.
          </p>
          <ul class="meas-hero__bullets" aria-label="Highlights">
            <li>
              <span class="meas-hero__bullet-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              Dated entries you can refresh after fittings
            </li>
            <li>
              <span class="meas-hero__bullet-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </span>
              Built for castings, not generic fitness logs
            </li>
          </ul>
        </div>
        <div class="meas-hero__visual" aria-hidden="true">
          <div class="meas-hero__frame">
            <img
              class="meas-hero__img"
              src="/images/product/portfolio/model-sofia.webp"
              alt=""
              width="800"
              height="1000"
              loading="eager"
              decoding="async"
            />
            <div class="meas-hero__pin meas-hero__pin--a">
              <span class="meas-hero__pin-label">Waist</span>
              <span class="meas-hero__pin-val">68 cm</span>
            </div>
            <div class="meas-hero__pin meas-hero__pin--b">
              <span class="meas-hero__pin-label">Hips</span>
              <span class="meas-hero__pin-val">92 cm</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="meas-strip" aria-label="At a glance" data-scroll-reveal>
      <div class="meas-strip__inner">
        <div class="meas-strip__item">
          <span class="meas-strip__num">01</span>
          <span class="meas-strip__label">Body map</span>
          <span class="meas-strip__hint">Tap zones on the figure</span>
        </div>
        <div class="meas-strip__item">
          <span class="meas-strip__num">02</span>
          <span class="meas-strip__label">cm or in</span>
          <span class="meas-strip__hint">One source of truth</span>
        </div>
        <div class="meas-strip__item">
          <span class="meas-strip__num">03</span>
          <span class="meas-strip__label">Notes + date</span>
          <span class="meas-strip__hint">Context per entry</span>
        </div>
      </div>
    </section>

    <section class="meas-page" aria-labelledby="meas-page-heading" data-scroll-reveal>
      <div class="meas-page__inner">
        <header class="meas-page__head">
          <h2 id="meas-page-heading" class="meas-page__title">What Delora offers</h2>
          <p class="meas-page__intro">
            In the dashboard, measurements live under Profile alongside your bio and socials. You add what you
            need; everything is tuned for productions and fitting briefs.
          </p>
        </header>

        <div class="meas-bento">
          <article class="meas-card meas-card--wide meas-card--accent">
            <div class="meas-card__icon-wrap meas-card__icon-wrap--light" aria-hidden="true">
              <svg class="meas-card__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M12 3c-2 2-4 3-4 7v4h8v-4c0-4-2-5-4-7z" />
                <path d="M9 21h6M10 14v4M14 14v4" />
              </svg>
            </div>
            <h3 class="meas-card__name">Body map</h3>
            <p class="meas-card__text">
              Click regions on an illustrated figure to add or edit a measurement — the same flow you use in
              the product today.
            </p>
          </article>

          <article class="meas-card">
            <div class="meas-card__icon-wrap" aria-hidden="true">
              <svg class="meas-card__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <rect x="4" y="4" width="16" height="16" rx="2" />
                <path d="M9 9h6v6H9z" />
              </svg>
            </div>
            <h3 class="meas-card__name">Standard types</h3>
            <p class="meas-card__text">
              Bust, waist, hips, shoulders, inseam, lengths, shoe size, and more — labeled so nothing gets lost
              in chat.
            </p>
          </article>

          <article class="meas-card">
            <div class="meas-card__icon-wrap" aria-hidden="true">
              <svg class="meas-card__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
                <path d="M4 20h16" />
                <path d="M6 16l4-8 4 5 4-9 4 12" />
              </svg>
            </div>
            <h3 class="meas-card__name">Notes and dates</h3>
            <p class="meas-card__text">
              Optional context per entry and a recorded date — refresh after a season or a big fitting.
            </p>
          </article>
        </div>

        <div class="meas-demo" aria-labelledby="meas-demo-heading">
          <div class="meas-demo__copy">
            <h3 id="meas-demo-heading" class="meas-demo__title">See units your way</h3>
            <p class="meas-demo__sub">
              Switch display while you work. Values stay consistent in the background — try it below.
            </p>
          </div>
          <div class="meas-demo__panel">
            <div class="meas-demo__row" role="group" aria-label="Unit preview">
              <button
                type="button"
                class="meas-demo__unit"
                :class="{ 'meas-demo__unit--on': unit === 'cm' }"
                :aria-pressed="unit === 'cm'"
                @click="unit = 'cm'"
              >
                cm
              </button>
              <button
                type="button"
                class="meas-demo__unit"
                :class="{ 'meas-demo__unit--on': unit === 'in' }"
                :aria-pressed="unit === 'in'"
                @click="unit = 'in'"
              >
                in
              </button>
            </div>
            <dl class="meas-demo__stats">
              <div class="meas-demo__stat">
                <dt>Waist</dt>
                <dd>{{ demoWaist }}</dd>
              </div>
              <div class="meas-demo__stat">
                <dt>Height</dt>
                <dd>{{ demoHeight }}</dd>
              </div>
            </dl>
            <p class="meas-demo__fine">Demo numbers — your dashboard stores a single canonical value.</p>
          </div>
        </div>

        <div class="meas-types">
          <h3 class="meas-types__title">Measurement types you can track</h3>
          <p class="meas-types__sub">Hover or focus to explore — the real list lives in your dashboard.</p>
          <ul class="meas-types__chips" role="list">
            <li v-for="chip in chips" :key="chip" class="meas-types__chip-item">
              <button type="button" class="meas-types__chip">{{ chip }}</button>
            </li>
          </ul>
        </div>

        <div class="meas-band">
          <img
            class="meas-band__img"
            src="/images/product/portfolio/model-lisa.webp"
            alt=""
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
          />
          <div class="meas-band__overlay">
            <p class="meas-band__quote">One profile. Clear numbers. Less back-and-forth before the shoot.</p>
          </div>
        </div>

        <div class="meas-foot">
          <p class="meas-footnote">
            Adding or editing measurements follows the same subscription rules as other profile depth features;
            removing entries you already added stays available when you need to tidy up.
          </p>
          <div class="meas-cta">
            <router-link to="/signup" class="meas-cta__btn">Create an account</router-link>
            <router-link to="/product/model-card" class="meas-cta__link">Model Card overview</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

const CM_WAIST = 68;
const CM_HEIGHT = 175;

export default {
  name: 'MeasurementsView',
  data() {
    return {
      unit: 'cm',
      chips: [
        'Bust',
        'Waist',
        'Hips',
        'Shoulders',
        'Inseam',
        'Outseam',
        'Rise',
        'Sleeve',
        'Torso',
        'Thigh',
        'Calf',
        'Shoe',
      ],
    };
  },
  computed: {
    demoWaist() {
      return this.unit === 'cm' ? `${CM_WAIST} cm` : `${this.toInches(CM_WAIST)} in`;
    },
    demoHeight() {
      return this.unit === 'cm' ? `${CM_HEIGHT} cm` : `${this.toInches(CM_HEIGHT)} in`;
    },
  },
  methods: {
    toInches(cm) {
      const n = cm / 2.54;
      return n % 1 < 0.05 || n % 1 > 0.95 ? Math.round(n) : n.toFixed(1);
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
};
</script>

<style scoped>
.page--measurements {
  min-height: 100%;
  background: #030304;
}

/* ---- Hero ---- */
.meas-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + 4.75rem) 1.25rem 3rem;
  overflow: hidden;
}

.meas-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 100% 80% at 15% -20%, rgba(26, 188, 156, 0.2), transparent 55%),
    radial-gradient(ellipse 70% 50% at 95% 30%, rgba(99, 102, 241, 0.1), transparent 50%),
    linear-gradient(180deg, #0c0c12 0%, #030304 55%);
  pointer-events: none;
}

.meas-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.35;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  mask-image: linear-gradient(180deg, #000 40%, transparent 100%);
}

.meas-hero__grid {
  position: relative;
  z-index: 1;
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(260px, 420px);
  gap: clamp(2rem, 5vw, 3.5rem);
  align-items: center;
}

.meas-hero__copy {
  min-width: 0;
}

.meas-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.85);
  margin: 0 0 1rem;
}

.meas-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.5rem, 7vw, 3.75rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: #ffffff;
  margin: 0 0 1.25rem;
}

.meas-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.0625rem, 2vw, 1.1875rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
  margin: 0 0 1.75rem;
  max-width: 36rem;
}

.meas-hero__bullets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.meas-hero__bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.45;
}

.meas-hero__bullet-icon {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: rgba(26, 188, 156, 0.9);
}

.meas-hero__visual {
  justify-self: end;
  width: 100%;
  max-width: 400px;
}

.meas-hero__frame {
  position: relative;
  border-radius: 22px;
  padding: 3px;
  background: linear-gradient(145deg, rgba(26, 188, 156, 0.45), rgba(99, 102, 241, 0.25), rgba(255, 255, 255, 0.12));
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.meas-hero__img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 19px;
  background: #1a1a22;
}

.meas-hero__pin {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.45rem 0.65rem;
  border-radius: 10px;
  background: rgba(10, 10, 14, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  line-height: 1.2;
  animation: meas-float 5s ease-in-out infinite;
}

.meas-hero__pin--a {
  top: 42%;
  left: -0.5rem;
  animation-delay: 0s;
}

.meas-hero__pin--b {
  bottom: 28%;
  right: -0.25rem;
  animation-delay: 1.2s;
}

.meas-hero__pin-label {
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
}

.meas-hero__pin-val {
  color: #5eead4;
  font-weight: 700;
  font-size: 0.8125rem;
}

@keyframes meas-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .meas-hero__pin {
    animation: none;
  }
}

/* ---- Strip ---- */
.meas-strip {
  position: relative;
  z-index: 2;
  margin-top: -1rem;
  padding: 0 1.25rem 2.5rem;
}

.meas-strip__inner {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.35);
}

.meas-strip__item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0 0.5rem;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.meas-strip__item:last-child {
  border-right: none;
}

.meas-strip__num {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(26, 188, 156, 0.75);
}

.meas-strip__label {
  font-family: 'Raleway', sans-serif;
  font-size: 1.0625rem;
  font-weight: 700;
  color: #fafafa;
}

.meas-strip__hint {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.45);
}

/* ---- Page + bento ---- */
.meas-page {
  padding: 1rem 1.25rem 4.5rem;
  background:
    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26, 188, 156, 0.06), transparent 50%),
    linear-gradient(180deg, #030304 0%, #06060a 40%, #030304 100%);
}

.meas-page__inner {
  max-width: 1120px;
  margin: 0 auto;
}

.meas-page__head {
  margin-bottom: 2.25rem;
  text-align: center;
  max-width: 640px;
  margin-left: auto;
  margin-right: auto;
}

.meas-page__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.5rem, 3vw, 1.85rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 0.75rem;
}

.meas-page__intro {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
}

.meas-bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem 1.25rem;
  margin-bottom: 2.5rem;
}

.meas-card {
  padding: 1.35rem 1.5rem;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%);
  transition:
    border-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.meas-card:hover {
  border-color: rgba(26, 188, 156, 0.35);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  transform: translateY(-2px);
}

.meas-card--wide {
  grid-column: span 2;
}

.meas-card--accent {
  background: linear-gradient(145deg, rgba(26, 188, 156, 0.18) 0%, rgba(15, 23, 42, 0.9) 100%);
  border-color: rgba(26, 188, 156, 0.25);
}

.meas-card__icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  background: rgba(26, 188, 156, 0.12);
  color: #5eead4;
}

.meas-card__icon-wrap--light {
  background: rgba(255, 255, 255, 0.1);
  color: #ecfdf5;
}

.meas-card__name {
  font-family: 'Raleway', sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.5rem;
}

.meas-card__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.68);
  margin: 0;
}

/* ---- Unit demo ---- */
.meas-demo {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 400px);
  gap: 2rem;
  align-items: center;
  padding: 2rem 1.75rem;
  margin-bottom: 2.5rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background:
    linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, transparent 45%),
    rgba(255, 255, 255, 0.03);
}

.meas-demo__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.5rem;
}

.meas-demo__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

.meas-demo__panel {
  padding: 1.35rem 1.5rem;
  border-radius: 16px;
  background: rgba(10, 10, 14, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.meas-demo__row {
  display: inline-flex;
  gap: 0.35rem;
  padding: 0.25rem;
  margin-bottom: 1.25rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.meas-demo__unit {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.55);
  background: transparent;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.meas-demo__unit--on {
  color: #042f2e;
  background: linear-gradient(135deg, #5eead4 0%, #2dd4bf 100%);
  box-shadow: 0 4px 16px rgba(45, 212, 191, 0.25);
}

.meas-demo__unit:focus-visible {
  outline: 2px solid rgba(94, 234, 212, 0.7);
  outline-offset: 2px;
}

.meas-demo__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 0 0 1rem;
}

.meas-demo__stat {
  padding: 0.85rem 1rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.meas-demo__stat dt {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0 0 0.35rem;
}

.meas-demo__stat dd {
  font-family: 'Raleway', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #fafafa;
  margin: 0;
  letter-spacing: -0.02em;
}

.meas-demo__fine {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.38);
  margin: 0;
}

/* ---- Chips ---- */
.meas-types {
  margin-bottom: 2.5rem;
  text-align: center;
}

.meas-types__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.35rem;
}

.meas-types__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.48);
  margin: 0 0 1.25rem;
}

.meas-types__chips {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 0.65rem;
}

.meas-types__chip {
  display: inline-block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: default;
  -webkit-appearance: none;
  appearance: none;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease,
    color 0.2s ease;
}

.meas-types__chip:hover,
.meas-types__chip:focus-visible {
  outline: none;
  color: #ecfdf5;
  border-color: rgba(45, 212, 191, 0.45);
  background: rgba(26, 188, 156, 0.12);
  transform: translateY(-2px);
}

/* ---- Band image ---- */
.meas-band {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 2.5rem;
  min-height: 200px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.meas-band__img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  object-position: center 25%;
  display: block;
  background: #1a1a22;
}

.meas-band__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 1.75rem 1.5rem;
  background: linear-gradient(180deg, transparent 20%, rgba(3, 3, 4, 0.92) 100%);
}

.meas-band__quote {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  font-weight: 600;
  line-height: 1.4;
  color: #ffffff;
  margin: 0;
  max-width: 28rem;
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.6);
}

/* ---- Foot ---- */
.meas-foot {
  padding-top: 0.5rem;
}

.meas-footnote {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.42);
  margin: 0 0 1.75rem;
  max-width: 52rem;
}

.meas-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
}

.meas-cta__btn {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  color: #0a0a0a;
  background: #ffffff;
  text-decoration: none;
  padding: 0.8rem 1.65rem;
  border-radius: 999px;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.meas-cta__btn:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-1px);
}

.meas-cta__link {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  padding-bottom: 0.1em;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.meas-cta__link:hover {
  color: #ffffff;
  border-bottom-color: rgba(255, 255, 255, 0.55);
}

@media (max-width: 900px) {
  .meas-hero__grid {
    grid-template-columns: 1fr;
  }

  .meas-hero__visual {
    justify-self: center;
    max-width: 340px;
  }

  .meas-strip__inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .meas-strip__item {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    padding-bottom: 1rem;
  }

  .meas-strip__item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .meas-bento {
    grid-template-columns: 1fr;
  }

  .meas-card--wide {
    grid-column: span 1;
  }

  .meas-demo {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .meas-demo__stats {
    grid-template-columns: 1fr;
  }

  .meas-band__img {
    height: 220px;
  }
}
</style>
