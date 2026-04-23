<template>
  <div class="pr">
    <section class="pr-hero" aria-labelledby="pr-hero-heading" data-scroll-reveal>
      <div class="pr__inner">
        <p class="pr-eyebrow">Pricing</p>
        <h1 id="pr-hero-heading" class="pr-hero__title">Simple plans for your book</h1>
        <p class="pr-hero__lead">
          Monthly or annual at checkout — upgrade or downgrade when your season changes.
        </p>
      </div>
    </section>

    <section class="pr-plans" aria-label="Plan prices" data-scroll-reveal>
      <div class="pr__inner">
        <div class="pr-grid">
          <article class="pr-card">
            <h2 class="pr-card__name">Lite</h2>
            <p class="pr-card__tag">Essentials for a working portfolio</p>
            <p class="pr-card__price">
              <span class="pr-card__amount">{{ liteMonthly }}</span>
              <span class="pr-card__period">/ month</span>
            </p>
            <p class="pr-card__annual">
              or {{ liteYearly }} / year
              <span class="pr-card__save">(−20%)</span>
            </p>
            <ul class="pr-card__bullets">
              <li>Site, gallery &amp; bookings core</li>
              <li>8 GB storage</li>
              <li>Regular templates</li>
            </ul>
            <router-link to="/signup" class="pr-btn pr-btn--secondary">Get Lite</router-link>
            <router-link to="/product/plan-lite" class="pr-card__more">Lite details →</router-link>
          </article>

          <article class="pr-card pr-card--pro">
            <span class="pr-card__badge">Most popular</span>
            <h2 class="pr-card__name">Pro</h2>
            <p class="pr-card__tag">Full toolkit for busy books</p>
            <p class="pr-card__price">
              <span class="pr-card__amount">{{ proMonthly }}</span>
              <span class="pr-card__period">/ month</span>
            </p>
            <p class="pr-card__annual">
              or {{ proYearly }} / year
              <span class="pr-card__save">(−20%)</span>
            </p>
            <ul class="pr-card__bullets">
              <li>Premium templates &amp; analytics</li>
              <li>25 GB storage, agents &amp; more</li>
              <li>Watermark-free portfolio export</li>
            </ul>
            <router-link to="/signup" class="pr-btn pr-btn--primary">Get Pro</router-link>
            <router-link to="/product/plan-pro" class="pr-card__more">Pro details →</router-link>
          </article>
        </div>

        <p class="pr-footnote">
          Prices shown in {{ currencyLabel }}. EU visitors may see Euro at checkout where applicable.
          <router-link to="/product/compare-plans" class="pr-footnote__link">Compare all features</router-link>
          ·
          <router-link to="/subscription-renewal" class="pr-footnote__link">Billing &amp; renewal</router-link>
        </p>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';
import { fetchCountryCode, isEuroLiteRegion } from '../utils/litePlanPricing.js';

export default {
  name: 'PricingView',
  data() {
    return {
      pricingEuro: false,
    };
  },
  computed: {
    liteMonthly() {
      return this.pricingEuro ? '€15' : '£12';
    },
    proMonthly() {
      return this.pricingEuro ? '€25' : '£20';
    },
    liteYearly() {
      return this.pricingEuro ? '€144' : '£115.20';
    },
    proYearly() {
      return this.pricingEuro ? '€240' : '£192';
    },
    currencyLabel() {
      return this.pricingEuro ? 'Euro' : 'GBP';
    },
  },
  mounted() {
    this.resolvePricing();
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
  },
  methods: {
    async resolvePricing() {
      const code = await fetchCountryCode();
      this.pricingEuro = isEuroLiteRegion(code);
    },
  },
};
</script>

<style scoped>
.pr {
  min-height: 100%;
  background: #030304;
  color: rgba(255, 255, 255, 0.92);
  padding-bottom: 4rem;
}

.pr__inner {
  width: 100%;
  max-width: 920px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
}

.pr-hero {
  padding: calc(env(safe-area-inset-top, 0px) + 5rem) 0 2.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.pr-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.9);
  margin: 0 0 1rem;
}

.pr-hero__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.85rem, 4.5vw, 2.65rem);
  letter-spacing: -0.03em;
  line-height: 1.12;
  margin: 0 0 0.85rem;
  color: #fff;
}

.pr-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.55);
  margin: 0;
  max-width: 32rem;
}

.pr-plans {
  padding-top: 2.5rem;
}

.pr-grid {
  display: grid;
  gap: 1.25rem;
}

@media (min-width: 700px) {
  .pr-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    align-items: stretch;
  }
}

.pr-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.75rem 1.5rem 1.5rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.pr-card--pro {
  border-color: rgba(26, 188, 156, 0.35);
  background: linear-gradient(165deg, rgba(26, 188, 156, 0.08) 0%, rgba(255, 255, 255, 0.04) 45%);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
}

.pr-card__badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.95);
  background: rgba(26, 188, 156, 0.12);
  padding: 0.35rem 0.6rem;
  border-radius: 999px;
}

.pr-card__name {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  margin: 0 0 0.35rem;
  color: #fff;
}

.pr-card__tag {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
  margin: 0 0 1.25rem;
  line-height: 1.4;
}

.pr-card__price {
  margin: 0 0 0.35rem;
  line-height: 1;
}

.pr-card__amount {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(2rem, 4vw, 2.5rem);
  letter-spacing: -0.03em;
  color: #fff;
}

.pr-card__period {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
}

.pr-card__annual {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.55);
  margin: 0 0 1.25rem;
}

.pr-card__save {
  color: rgba(26, 188, 156, 0.85);
  font-weight: 600;
}

.pr-card__bullets {
  margin: 0 0 1.5rem;
  padding-left: 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.68);
  flex: 1;
}

.pr-card__bullets li {
  margin-bottom: 0.4rem;
}

.pr-btn {
  display: inline-block;
  text-align: center;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.75rem 1.25rem;
  border-radius: 999px;
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.pr-btn--primary {
  background: rgba(26, 188, 156, 0.95);
  color: #030304;
  border: 1px solid transparent;
}

.pr-btn--primary:hover {
  background: #1ed4b0;
  transform: translateY(-1px);
}

.pr-btn--secondary {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.28);
}

.pr-btn--secondary:hover {
  border-color: rgba(26, 188, 156, 0.55);
  color: rgba(26, 188, 156, 0.95);
}

.pr-card__more {
  margin-top: 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  align-self: flex-start;
  transition: color 0.2s ease;
}

.pr-card__more:hover {
  color: rgba(26, 188, 156, 0.9);
}

.pr-footnote {
  margin: 2rem 0 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.38);
  max-width: 40rem;
}

.pr-footnote__link {
  color: rgba(26, 188, 156, 0.85);
  text-decoration: none;
}

.pr-footnote__link:hover {
  text-decoration: underline;
}
</style>
