<template>
  <div class="page page--compare-plans">
    <section class="cmp-hero" aria-labelledby="cmp-hero-heading" data-scroll-reveal>
      <div class="cmp-hero__layout">
        <div class="cmp-hero__copy">
          <p class="cmp-hero__eyebrow">Plans comparison</p>
          <h1 id="cmp-hero-heading" class="cmp-hero__title">Choose your perfect plan</h1>
          <p class="cmp-hero__lead">
            Compare <strong>Lite</strong> and <strong>Pro</strong> for your model site and portfolio—essentials through premium templates, analytics, and agent tools.
            Paid plan terms apply when you subscribe.
          </p>
          <a href="#cmp-glance-heading" class="cmp-hero__cta">Pick your plan</a>
        </div>
        <div class="cmp-hero__visual" aria-hidden="true">
          <img
            class="cmp-hero__image"
            src="/images/model-staff.png"
            alt=""
            width="800"
            height="800"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>
    </section>

    <section class="cmp-pitches" aria-labelledby="cmp-pitches-heading" data-scroll-reveal>
      <div class="cmp-pitches__inner">
        <div class="cmp-pitches__header">
          <h2 id="cmp-pitches-heading" class="cmp-pitches__title">Which plan fits you?</h2>
          <a href="#cmp-glance-heading" class="cmp-pitches__cta">See pricing</a>
        </div>
        <div class="cmp-pitches__grid">
          <router-link
            v-for="card in pitchCards"
            :key="card.code"
            :to="card.to"
            class="cmp-pitch-card"
            :class="`cmp-pitch-card--${card.code.toLowerCase()}`"
            :aria-label="`View ${card.name} plan`"
          >
            <div class="cmp-pitch-card__visual">
              <img
                class="cmp-pitch-card__img"
                :src="card.image"
                :alt="card.imageAlt"
                width="512"
                height="512"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="cmp-pitch-card__body">
              <h3 class="cmp-pitch-card__name">{{ card.name }}</h3>
              <p class="cmp-pitch-card__text">{{ card.description }}</p>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <section class="cmp-glance" aria-labelledby="cmp-glance-heading" data-scroll-reveal>
      <div class="cmp-glance__inner">
        <h2 id="cmp-glance-heading" class="cmp-glance__title">Pricing</h2>
        <p class="cmp-glance__lede">Monthly or annual billing at checkout — switch tiers anytime.</p>
        <div class="cmp-glance__row" role="list">
          <div
            v-for="p in glancePlans"
            :key="p.code"
            class="cmp-glance__card"
            :class="{ 'cmp-glance__card--pro': p.code === 'PRO' }"
            role="listitem"
          >
            <p class="cmp-glance__plan">{{ p.name }}</p>
            <p class="cmp-glance__tagline">{{ p.tagline }}</p>
            <p class="cmp-glance__price">{{ p.priceLine }}</p>
            <router-link :to="p.to" class="cmp-glance__btn">{{ p.cta }}</router-link>
          </div>
        </div>
      </div>
    </section>

    <section class="cmp-matrix" aria-labelledby="cmp-matrix-heading" data-scroll-reveal>
      <div class="cmp-matrix__inner">
        <h2 id="cmp-matrix-heading" class="cmp-matrix__title">Feature comparison</h2>
        <p class="cmp-matrix__intro">
          Figures reflect what we ship in the app. For narrative and screenshots, see
          <router-link to="/product/plan-lite" class="cmp-matrix__link">Lite</router-link>
          or
          <router-link to="/product/plan-pro" class="cmp-matrix__link">Pro</router-link>.
        </p>

        <div class="cmp-table-wrap">
          <table class="cmp-table">
            <thead>
              <tr>
                <th scope="col" class="cmp-table__feature">Feature</th>
                <th scope="col" class="cmp-table__plan">Lite</th>
                <th scope="col" class="cmp-table__plan cmp-table__plan--pro">Pro</th>
              </tr>
            </thead>
            <tbody v-for="(block, bi) in comparisonBlocks" :key="block.title">
              <tr class="cmp-table__section">
                <th colspan="3" scope="colgroup">{{ block.title }}</th>
              </tr>
              <tr v-for="row in block.rows" :key="`${bi}-${row.label}`">
                <th scope="row" class="cmp-table__feature">{{ row.label }}</th>
                <td>{{ row.lite }}</td>
                <td class="cmp-table__highlight">{{ row.pro }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="cmp-how" aria-labelledby="cmp-how-heading" data-scroll-reveal>
      <div class="cmp-how__inner">
        <h2 id="cmp-how-heading" class="cmp-how__title">Billing &amp; changes</h2>
        <p class="cmp-how__text">
          Pick monthly or annual at checkout. Upgrade or downgrade when your needs change — cancel renewal from your
          account whenever you like.
          <router-link to="/subscription-renewal" class="cmp-how__inline">How subscription &amp; renewal work</router-link>
        </p>
        <router-link to="/signup" class="cmp-how__btn">Start with a subscription</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'ComparePlansView',
  data() {
    return {
      pitchCards: [
        {
          code: 'LITE',
          name: 'Lite',
          to: '/product/plan-lite',
          image: '/images/plans/compare/lite-to-compare.png',
          imageAlt: 'Lite plan — stylised silver torso figure',
          description:
            'For a reliable, professional online presence — publish your site, keep your portfolio organised, and stay bookable with limits that suit everyday working use without paying for headroom you don’t need yet.',
        },
        {
          code: 'PRO',
          name: 'Pro',
          to: '/product/plan-pro',
          image: '/images/plans/compare/pro-to-compare.png',
          imageAlt: 'Pro plan — stylised gold torso figure',
          description:
            'For models and teams who want the full stack — premium templates, analytics, agent workflows, watermark-free exports, and the highest storage and Gallery AI limits when you’re running a full calendar.',
        },
      ],
      glancePlans: [
        {
          code: 'LITE',
          name: 'Lite',
          tagline: 'Essentials for a working portfolio',
          priceLine: '£12/month or £115.20/year (−20%)',
          cta: 'View Lite',
          to: '/product/plan-lite',
        },
        {
          code: 'PRO',
          name: 'Pro',
          tagline: 'Full toolkit for full-time books',
          priceLine: '£20/month or £192/year (−20%)',
          cta: 'View Pro',
          to: '/product/plan-pro',
        },
      ],
      comparisonBlocks: [
        {
          title: 'Limits & storage',
          rows: [
            { label: 'Cloud storage', lite: '8 GB', pro: '25 GB' },
            { label: 'Collections', lite: 'Up to 10', pro: 'Unlimited' },
            { label: 'Gallery AI (requests / month)', lite: '60', pro: '150' },
          ],
        },
        {
          title: 'Website & templates',
          rows: [
            { label: 'Create & publish website', lite: 'Yes', pro: 'Yes' },
            { label: 'Regular templates', lite: 'Yes', pro: 'Yes' },
            { label: 'Premium templates', lite: 'No', pro: 'Yes' },
          ],
        },
        {
          title: 'Portfolio & profile',
          rows: [
            { label: 'Polaroids', lite: 'Yes', pro: 'Yes' },
            { label: 'Holidays / time-off', lite: 'Yes', pro: 'Yes' },
            { label: 'Portfolio without watermark', lite: 'No', pro: 'Yes' },
          ],
        },
        {
          title: 'Growth & collaboration',
          rows: [
            { label: 'Website analytics', lite: 'No', pro: 'Yes' },
            { label: 'Agent management', lite: 'No', pro: 'Yes' },
          ],
        },
      ],
    };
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
.page--compare-plans {
  min-height: 100%;
  background: #000000;
}

.cmp-hero {
  position: relative;
  background: #000000;
  padding: calc(env(safe-area-inset-top, 0px) + 1.75rem + 52px) 1.5rem 1.75rem;
  overflow: hidden;
}

.cmp-hero__layout {
  position: relative;
  z-index: 0;
  isolation: isolate;
  max-width: 1100px;
  margin: 0 auto;
  min-height: 0;
}

.cmp-hero__copy {
  position: relative;
  z-index: 2;
  max-width: 56rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.35rem;
}

.cmp-hero__visual {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  margin-top: 1.1rem;
  pointer-events: none;
  perspective: 1400px;
  transform-style: preserve-3d;
}

.cmp-hero__image {
  width: min(92vw, 720px);
  height: auto;
  display: block;
  object-fit: contain;
  object-position: right center;
  transform-origin: 50% 60%;
  animation: cmp-hero-image-reveal 26s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes cmp-hero-image-reveal {
  0% {
    filter: brightness(0);
    transform: rotateX(28deg);
  }
  100% {
    filter: brightness(1);
    transform: rotateX(0deg);
  }
}

@media (min-width: 900px) {
  .cmp-hero__layout {
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr;
    align-items: center;
    min-height: min(50vh, 500px);
  }

  .cmp-hero__copy {
    grid-column: 1;
    grid-row: 1;
    text-align: left;
    max-width: min(48rem, 58%);
    margin: 0;
    padding-right: 1rem;
    align-self: center;
    transform: translateY(-3.25rem);
    align-items: flex-start;
    gap: 1.6rem;
  }

  .cmp-hero__visual {
    grid-column: 1;
    grid-row: 1;
    justify-self: end;
    align-self: center;
    width: auto;
    max-width: min(88%, 980px);
    margin-top: 0;
    margin-left: auto;
    /* Вирівнювання по правому краю в’юпорту (вихід за max-width колонки) */
    margin-right: calc(-1 * max(0px, (100vw - 3rem - 1100px) / 2));
  }

  .cmp-hero__image {
    width: min(78vw, 920px);
    max-width: none;
  }
}

.cmp-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.875rem, 1.65vw, 1.0625rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0;
}

.cmp-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.5rem, 5.75vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: #ffffff;
  margin: 0;
}

.cmp-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.9375rem, 1.9vw, 1.125rem);
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.cmp-hero__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.5rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  color: #0a0a0a;
  background: #ffffff;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.cmp-hero__cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 32px rgba(255, 255, 255, 0.1);
}

.cmp-hero__lead strong {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
}

.cmp-pitches {
  padding: clamp(2.75rem, 6vw, 4rem) 1.5rem clamp(3rem, 7vw, 4.5rem);
  background: #fafafa;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.cmp-pitches__inner {
  max-width: 920px;
  margin: 0 auto;
}

.cmp-pitches__header {
  text-align: center;
  margin-bottom: clamp(2rem, 5vw, 2.75rem);
}

.cmp-pitches__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #0a0a0a;
  margin: 0 0 1.25rem;
}

.cmp-pitches__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.65rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  color: #ffffff;
  background: #0a0a0a;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.cmp-pitches__cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.cmp-pitches__grid {
  display: grid;
  grid-template-columns: minmax(0, 21rem);
  justify-content: center;
  gap: 1.5rem;
  align-items: start;
}

@media (min-width: 640px) {
  .cmp-pitches__grid {
    grid-template-columns: repeat(2, minmax(0, 21rem));
    gap: clamp(1.25rem, 4vw, 2.25rem);
  }
}

.cmp-pitch-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 21rem;
  margin: 0 auto;
  border-radius: 1.125rem;
  background: #f0f0f2;
  overflow: hidden;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.cmp-pitch-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
}

.cmp-pitch-card:focus-visible {
  outline: 2px solid #0a0a0a;
  outline-offset: 3px;
}

.cmp-pitch-card__visual {
  position: relative;
  flex: 0 0 auto;
  width: 100%;
  aspect-ratio: 1 / 0.7;
  background: #f0f0f2;
  overflow: hidden;
}

.cmp-pitch-card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
}

.cmp-pitch-card__body {
  flex: 1 1 auto;
  padding: 1.1rem 1.15rem 1.35rem;
  text-align: left;
}

.cmp-pitch-card__name {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.2rem, 2.2vw, 1.35rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0a0a0a;
  margin: 0 0 0.65rem;
}

.cmp-pitch-card__text {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.875rem, 1.5vw, 0.9375rem);
  line-height: 1.55;
  color: #4b5563;
  margin: 0;
}

.cmp-glance {
  padding: 2rem 1.5rem 2.75rem;
  background: linear-gradient(180deg, #000000 0%, #07070c 50%, #000000 100%);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  scroll-margin-top: calc(env(safe-area-inset-top, 0px) + 5rem);
}

.cmp-glance__inner {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}

.cmp-glance__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 2.8vw, 1.65rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 0.5rem;
}

.cmp-glance__lede {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
  margin: 0 0 1.75rem;
}

.cmp-glance__row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .cmp-glance__row {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }
}

.cmp-glance__card {
  padding: 1.65rem 1.35rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.cmp-glance__card--pro {
  border-color: rgba(129, 140, 248, 0.4);
  background: linear-gradient(180deg, rgba(79, 70, 229, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%);
}

.cmp-glance__plan {
  font-family: 'Raleway', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.cmp-glance__tagline {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.45);
  margin: 0;
}

.cmp-glance__price {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
  padding: 0.35rem 0 0.35rem;
}

.cmp-glance__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.5rem;
  margin-top: 0.35rem;
  padding: 0 1.35rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  color: #0a0a0a;
  background: #ffffff;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.cmp-glance__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 32px rgba(255, 255, 255, 0.1);
}

.cmp-matrix {
  padding: 2rem 1.5rem 3rem;
  background: #000000;
}

.cmp-matrix__inner {
  max-width: 720px;
  margin: 0 auto;
}

.cmp-matrix__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 2.8vw, 1.65rem);
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.5rem;
  text-align: center;
}

.cmp-matrix__intro {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.55);
  margin: 0 0 1.75rem;
  text-align: center;
  max-width: 34rem;
  margin-left: auto;
  margin-right: auto;
}

.cmp-matrix__link {
  color: rgba(167, 180, 255, 0.95);
  text-decoration: none;
  border-bottom: 1px solid rgba(167, 180, 255, 0.35);
}

.cmp-matrix__link:hover {
  color: #c7d2fe;
}

.cmp-table-wrap {
  overflow-x: auto;
  margin: 0 -0.5rem;
  padding: 0 0.5rem;
  -webkit-overflow-scrolling: touch;
}

.cmp-table {
  width: 100%;
  min-width: 420px;
  border-collapse: collapse;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.78);
}

.cmp-table thead th {
  padding: 0.75rem 0.5rem;
  font-weight: 700;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.9);
}

.cmp-table thead .cmp-table__feature {
  text-align: left;
}

.cmp-table__plan {
  min-width: 6.5rem;
}

.cmp-table__plan--pro {
  color: #c7d2fe;
}

.cmp-table__section th {
  padding: 1.25rem 0.5rem 0.5rem;
  font-family: 'Raleway', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-align: left;
  color: rgba(255, 255, 255, 0.45);
  border-bottom: none;
}

.cmp-table td,
.cmp-table tbody th[scope='row'] {
  padding: 0.65rem 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  vertical-align: top;
}

.cmp-table tbody th[scope='row'] {
  font-weight: 500;
  color: rgba(255, 255, 255, 0.88);
  text-align: left;
}

.cmp-table td {
  text-align: center;
}

.cmp-table__feature {
  text-align: left !important;
}

.cmp-table__highlight {
  color: #c7d2fe;
  font-weight: 600;
}

.cmp-how {
  padding: 2.5rem 1.5rem calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(180deg, #07070c 0%, #000000 100%);
}

.cmp-how__inner {
  max-width: 36rem;
  margin: 0 auto;
  text-align: center;
}

.cmp-how__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.25rem, 2.6vw, 1.5rem);
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.75rem;
}

.cmp-how__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.65);
  margin: 0 0 1.5rem;
}

.cmp-how__inline {
  display: inline-block;
  margin-left: 0.35rem;
  font-weight: 600;
  color: #a5b4fc;
  text-decoration: none;
  border-bottom: 1px solid rgba(165, 180, 252, 0.4);
  transition: color 0.15s ease, border-color 0.15s ease;
}

.cmp-how__inline:hover {
  color: #c7d2fe;
  border-bottom-color: rgba(199, 210, 254, 0.65);
}

.cmp-how__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0 1.75rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  color: #0a0a0a;
  background: #ffffff;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.cmp-how__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

@media (min-width: 900px) and (prefers-reduced-motion: reduce) {
  .cmp-hero__copy {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cmp-hero__image {
    animation: none;
    filter: none;
    transform: none;
  }

  .cmp-hero__cta:hover,
  .cmp-pitches__cta:hover,
  .cmp-pitch-card:hover,
  .cmp-glance__btn:hover,
  .cmp-how__btn:hover {
    transform: none;
  }
}
</style>
