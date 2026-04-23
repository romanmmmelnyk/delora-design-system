<template>
  <div class="pp">
    <section class="pp-hero" aria-labelledby="pp-hero-heading">
      <div class="pp-hero__bg" aria-hidden="true">
        <img
          class="pp-hero__img"
          src="/images/random/runwaylandscape.webp"
          alt=""
          loading="eager"
          decoding="async"
        />
        <div class="pp-hero__scrim" />
        <div class="pp-hero__grain" aria-hidden="true" />
      </div>
      <div class="pp__inner pp-hero__inner">
        <router-link to="/partners" class="pp-back">← Partners</router-link>
        <p class="pp-eyebrow">For agencies</p>
        <h1 id="pp-hero-heading" class="pp-hero__title">Partners Program</h1>
        <p class="pp-hero__lead">
          Co-marketing, dedicated onboarding, and priority support for agencies that grow with us.
        </p>
      </div>
    </section>

    <section class="pp-benefits" aria-labelledby="pp-benefits-heading" data-scroll-reveal>
      <div class="pp__inner">
        <h2 id="pp-benefits-heading" class="pp-section-title">What you get</h2>
        <div class="pp-benefits__grid">
          <article v-for="item in benefits" :key="item.title" class="pp-card">
            <div class="pp-card__media">
              <img
                :src="item.image"
                :alt="item.imageAlt"
                class="pp-card__img"
                loading="lazy"
                decoding="async"
              />
              <div class="pp-card__media-scrim" aria-hidden="true" />
            </div>
            <div class="pp-card__body">
              <h3 class="pp-card__title">{{ item.title }}</h3>
              <p class="pp-card__text">{{ item.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="pp-quote" data-scroll-reveal aria-labelledby="pp-quote-heading">
      <div class="pp-quote__visual">
        <img
          src="/images/random/portraitmodelblack.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div class="pp-quote__visual-scrim" aria-hidden="true" />
      </div>
      <div class="pp__inner pp-quote__content">
        <h2 id="pp-quote-heading" class="visually-hidden">Partnership philosophy</h2>
        <blockquote class="pp-quote__block">
          “We’re not chasing volume — we want partners who care about the craft as much as the contract.”
        </blockquote>
        <p class="pp-quote__meta">— Delora partnerships</p>
      </div>
    </section>

    <section class="pp-cta" data-scroll-reveal>
      <div class="pp__inner pp-cta__inner">
        <router-link to="/partners/apply" class="pp-cta__btn">Apply as a partner</router-link>
        <p class="pp-cta__hint">We’ll follow up with next steps and a short intro call.</p>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

const BENEFITS = [
  {
    title: 'Launch kits for new rosters',
    text: 'Sites and galleries in days, not weeks — so your talent is visible when the season starts.',
    image: '/images/random/landscapemodel.webp',
    imageAlt: 'Portfolio and gallery launch',
  },
  {
    title: 'Shared success metrics',
    text: 'See uptake across your talent pool so you know what’s landing with clients and bookers.',
    image: '/images/random/runwaylandscape1.webp',
    imageAlt: 'Team and roster insight',
  },
  {
    title: 'Priority line when it matters',
    text: 'A direct line to our team when something breaks during a casting week — not a ticket queue.',
    image: '/images/random/runwaylandscape2.webp',
    imageAlt: 'Support during busy weeks',
  },
];

export default {
  name: 'AgentsPartnerProgramView',
  data() {
    return {
      benefits: BENEFITS,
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
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.pp {
  min-height: 100%;
  background: #030304;
  color: rgba(255, 255, 255, 0.92);
}

.pp__inner {
  width: 100%;
  max-width: 1120px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
}

/* Hero */
.pp-hero {
  position: relative;
  min-height: min(72vh, 640px);
  display: flex;
  align-items: flex-end;
  padding: calc(env(safe-area-inset-top, 0px) + 4.5rem) 0 3rem;
  overflow: hidden;
}

.pp-hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.pp-hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 38%;
  transform: scale(1.04);
}

.pp-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(3, 3, 4, 0.35) 0%, rgba(3, 3, 4, 0.5) 40%, #030304 100%),
    radial-gradient(ellipse 85% 55% at 50% 30%, transparent 0%, rgba(3, 3, 4, 0.75) 100%);
}

.pp-hero__grain {
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

.pp-hero__inner {
  position: relative;
  z-index: 1;
  text-align: left;
}

.pp-back {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(26, 188, 156, 0.95);
  text-decoration: none;
  display: inline-block;
  margin-bottom: 1.25rem;
  transition: opacity 0.2s ease;
}

.pp-back:hover {
  opacity: 0.85;
}

.pp-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.9);
  margin: 0 0 1rem;
}

.pp-hero__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(2.25rem, 6vw, 3.5rem);
  line-height: 1.06;
  letter-spacing: -0.04em;
  margin: 0 0 1.25rem;
  color: #fff;
  max-width: 16ch;
}

.pp-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2.1vw, 1.2rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.78);
  margin: 0;
  max-width: 36rem;
}

/* Benefits */
.pp-benefits {
  padding: 3.5rem 0 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.pp-section-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.5rem, 3vw, 2rem);
  letter-spacing: -0.03em;
  margin: 0 0 2rem;
  color: #fff;
}

.pp-benefits__grid {
  display: grid;
  gap: 1.5rem;
  align-items: stretch;
}

@media (min-width: 720px) {
  .pp-benefits__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

.pp-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-width: 0;
  min-height: 0;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.pp-card:hover {
  border-color: rgba(26, 188, 156, 0.35);
  transform: translateY(-2px);
}

.pp-card__media {
  position: relative;
  width: 100%;
  min-width: 0;
  flex-shrink: 0;
  /* Fixed height so every column’s image box is identical (avoids intrinsic / inline-img gaps). */
  height: clamp(168px, 22vw, 232px);
  overflow: hidden;
}

@media (max-width: 719px) {
  .pp-card__media {
    height: clamp(168px, 46vw, 240px);
  }
}

.pp-card__img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 38%;
}

.pp-card__media-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(180deg, transparent 35%, rgba(3, 3, 4, 0.5) 100%);
}

.pp-card__body {
  padding: 1.25rem 1.35rem 1.5rem;
  flex: 1;
}

.pp-card__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  margin: 0 0 0.5rem;
  color: #fff;
  letter-spacing: -0.02em;
}

.pp-card__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
}

/* Quote */
.pp-quote {
  position: relative;
  margin-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  padding: 0;
  display: grid;
}

@media (min-width: 900px) {
  .pp-quote {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    align-items: stretch;
    min-height: 320px;
  }
}

.pp-quote__visual {
  position: relative;
  min-height: 220px;
}

@media (min-width: 900px) {
  .pp-quote__visual {
    min-height: auto;
  }
}

.pp-quote__visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.pp-quote__visual-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(3, 3, 4, 0.2) 0%, rgba(3, 3, 4, 0.65) 100%);
}

@media (min-width: 900px) {
  .pp-quote__visual-scrim {
    background: linear-gradient(90deg, rgba(3, 3, 4, 0.5) 0%, rgba(3, 3, 4, 0.15) 100%);
  }
}

.pp-quote__content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2.5rem 1.25rem 3rem;
}

@media (min-width: 900px) {
  .pp-quote__content {
    padding: 3rem 2rem 3rem 0;
    padding-left: 2.5rem;
  }
}

.pp-quote__block {
  font-family: 'Raleway', sans-serif;
  font-weight: 500;
  font-size: clamp(1.25rem, 2.8vw, 1.65rem);
  font-style: italic;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.92);
  margin: 0 0 1rem;
  border-left: 3px solid rgba(26, 188, 156, 0.85);
  padding-left: 1.25rem;
}

.pp-quote__meta {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.45);
  margin: 0;
}

/* CTA */
.pp-cta {
  padding: 1rem 0 5rem;
}

.pp-cta__inner {
  text-align: center;
  padding-top: 1rem;
}

.pp-cta__btn {
  display: inline-block;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: #030304;
  background: rgba(26, 188, 156, 0.95);
  padding: 0.85rem 1.75rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;
}

.pp-cta__btn:hover {
  background: #1ed4b0;
  transform: translateY(-1px);
}

.pp-cta__hint {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.42);
  margin: 1rem 0 0;
}

@media (max-width: 519px) {
  .pp-benefits__grid {
    grid-template-columns: 1fr;
  }
}
</style>
