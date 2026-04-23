<template>
  <div class="plan-page" :class="'plan-page--' + variant">
    <section class="plan-hero" :aria-labelledby="heroHeadingId" data-scroll-reveal>
      <div class="plan-hero__inner">
        <p class="plan-hero__eyebrow">{{ eyebrow }}</p>
        <h1 :id="heroHeadingId" class="plan-hero__title">{{ title }}</h1>
        <p class="plan-hero__lead">{{ lead }}</p>
      </div>
    </section>

    <div class="plan-main">
      <slot />
    </div>

    <section class="plan-cta" :aria-label="ctaAria" data-scroll-reveal>
      <div class="plan-cta__inner">
        <router-link to="/signup" class="plan-cta__btn">{{ ctaLabel }}</router-link>
        <router-link v-if="siblingPlanTo" :to="siblingPlanTo" class="plan-cta__link">
          {{ siblingLinkText }}
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'PlanMarketingLayout',
  props: {
    variant: {
      type: String,
      required: true,
      validator: (v) => v === 'pro',
    },
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    lead: { type: String, required: true },
    heroHeadingId: { type: String, default: 'plan-hero-heading' },
    ctaLabel: { type: String, default: 'Get started' },
    ctaAria: { type: String, default: 'Plan call to action' },
    siblingPlanTo: { type: String, default: null },
    siblingLinkText: { type: String, default: '' },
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
.plan-page {
  min-height: 100%;
  background: #000000;
}

.plan-hero {
  position: relative;
  min-height: min(58vh, 520px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + 5rem) 1.5rem calc(env(safe-area-inset-bottom, 0px) + 2.5rem);
  overflow: hidden;
}

.plan-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.plan-page--pro .plan-hero::before {
  background:
    radial-gradient(ellipse 120% 80% at 50% -18%, rgba(99, 102, 241, 0.2), transparent 52%),
    radial-gradient(ellipse 80% 50% at 15% 70%, rgba(13, 148, 136, 0.08), transparent 42%),
    linear-gradient(180deg, #0a0a0a 0%, #000000 100%);
}

.plan-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
}

.plan-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0 0 1rem;
}

.plan-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.1rem, 5.5vw, 3.1rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #ffffff;
  margin: 0 0 1.25rem;
}

.plan-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.0625rem, 2.2vw, 1.1875rem);
  font-weight: 400;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}

.plan-main {
  padding: 0 1.5rem 3rem;
  background: linear-gradient(180deg, #000000 0%, #07070c 35%, #000000 100%);
}

.plan-cta {
  padding: 2.5rem 1.5rem calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  background: #000000;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.plan-cta__inner {
  max-width: 40rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.plan-cta__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0 1.75rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  color: #0a0a0a;
  background: #ffffff;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.plan-cta__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

.plan-cta__link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 0.1em;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.plan-cta__link:hover {
  color: #ffffff;
  border-bottom-color: rgba(255, 255, 255, 0.45);
}

@media (prefers-reduced-motion: reduce) {
  .plan-cta__btn:hover {
    transform: none;
  }
}
</style>
