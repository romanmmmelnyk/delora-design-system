<template>
  <div class="partners-page">
    <section class="p-hero" aria-labelledby="p-hero-heading">
      <div class="p-hero__bg" aria-hidden="true">
        <img
          class="p-hero__img"
          src="/images/random/landscapemodel.webp"
          alt=""
          loading="eager"
          decoding="async"
        />
        <div class="p-hero__scrim" />
        <div class="p-hero__grain" aria-hidden="true" />
      </div>
      <div class="partners-page__inner p-hero__inner">
        <p class="p-eyebrow">Partners</p>
        <h1 id="p-hero-heading" class="p-hero__display">
          <span class="p-hero__line">London</span>
          <span class="p-hero__line">Fashion</span>
          <span class="p-hero__line p-hero__line--accent">Day</span>
        </h1>
        <p class="p-hero__lead">
          Editorial energy on the runway — our first spotlight partner, celebrating craft, light, and presence.
        </p>
      </div>
    </section>

    <section class="p-band" data-scroll-reveal>
      <div class="partners-page__inner">
        <p class="p-band__kicker">Together</p>
        <p class="p-band__text">
          Delora grows alongside collaborators who care about models, clarity, and a calm experience — from
          agencies to events and media.
        </p>
      </div>
    </section>

    <section class="p-spotlight" data-scroll-reveal aria-labelledby="p-spotlight-heading">
      <div class="p-spotlight__visual">
        <div class="p-spotlight__shot p-spotlight__shot--a">
          <img
            src="/images/random/runwaylandscape1.webp"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="p-spotlight__shot p-spotlight__shot--b">
          <img
            src="/images/random/runwaylandscape2.webp"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <div class="partners-page__inner p-spotlight__content">
        <h2 id="p-spotlight-heading" class="p-spotlight__title">London Fashion Day</h2>
        <p class="p-spotlight__lead">
          A signature moment on the calendar — where collections meet the city. We’re honoured to spotlight
          London Fashion Day as a partner that champions designers, faces, and the stories behind every look.
        </p>
      </div>
    </section>

    <section class="p-more" data-scroll-reveal aria-labelledby="p-more-heading">
      <div class="partners-page__inner p-more__head">
        <h2 id="p-more-heading" class="p-more__title">More partners</h2>
        <p class="p-more__sub">A growing circle — same standard of trust.</p>
      </div>
      <div class="partners-page__inner p-more__grid">
        <article v-for="card in morePartners" :key="card.name" class="p-card">
          <div class="p-card__media">
            <img :src="card.image" :alt="card.imageAlt" loading="lazy" decoding="async" />
            <div class="p-card__media-scrim" aria-hidden="true" />
          </div>
          <div class="p-card__body">
            <h3 class="p-card__name">{{ card.name }}</h3>
            <p class="p-card__blurb">{{ card.blurb }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="p-closer" data-scroll-reveal>
      <div class="partners-page__inner p-closer__inner">
        <p class="p-closer__line">Want to collaborate?</p>
        <div class="p-closer__actions">
          <router-link to="/partners/program" class="p-btn p-btn--primary">Partners Program</router-link>
          <router-link to="/agents" class="p-btn p-btn--ghost">Agents hub</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';

const MORE = [
  {
    name: 'Moth Solutions',
    blurb: 'Technology and workflow partners helping teams ship with precision.',
    image: '/images/random/portraitmodelblack.webp',
    imageAlt: 'Moth Solutions — partner visual',
  },
  {
    name: 'Prominent Magazine',
    blurb: 'Editorial reach for stories that deserve a quiet, confident frame.',
    image: '/images/random/modelblack.webp',
    imageAlt: 'Prominent Magazine — partner visual',
  },
];

export default {
  name: 'PartnersView',
  data() {
    return {
      morePartners: MORE,
      _scrollRevealCleanup: null,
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
.partners-page {
  min-height: 100%;
  background: #030304;
  color: rgba(255, 255, 255, 0.92);
}

.partners-page__inner {
  width: 100%;
  max-width: 1120px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
}

/* Hero */
.p-hero {
  position: relative;
  min-height: min(78vh, 720px);
  display: flex;
  align-items: flex-end;
  padding: calc(env(safe-area-inset-top, 0px) + 5rem) 0 3.5rem;
  overflow: hidden;
}

.p-hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.p-hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 38%;
  transform: scale(1.04);
}

.p-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(3, 3, 4, 0.15) 0%, rgba(3, 3, 4, 0.55) 45%, #030304 100%),
    radial-gradient(ellipse 90% 60% at 50% 35%, transparent 0%, rgba(3, 3, 4, 0.7) 100%);
}

.p-hero__grain {
  position: absolute;
  inset: 0;
  opacity: 0.07;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

.p-hero__inner {
  position: relative;
  z-index: 1;
  text-align: left;
  padding-bottom: 0.5rem;
}

.p-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.9);
  margin: 0 0 1rem;
}

.p-hero__display {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  line-height: 0.92;
  letter-spacing: -0.055em;
  margin: 0 0 1.25rem;
  color: #fff;
}

.p-hero__line {
  display: block;
  font-size: clamp(2.75rem, 11vw, 6.25rem);
}

.p-hero__line--accent {
  color: rgba(26, 188, 156, 0.95);
  text-shadow: 0 0 80px rgba(26, 188, 156, 0.25);
}

.p-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2.2vw, 1.2rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.78);
  max-width: 32rem;
  margin: 0;
}

/* Band */
.p-band {
  padding: 3rem 0 3.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.p-band__kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0 0 1rem;
}

.p-band__text {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.05rem, 2vw, 1.2rem);
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.72);
  max-width: 40rem;
  margin: 0;
}

/* Spotlight */
.p-spotlight {
  padding: 0 0 4rem;
}

.p-spotlight__visual {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
  max-width: 1120px;
  margin: 0 auto 2rem;
  padding: 0 1.25rem;
}

.p-spotlight__shot {
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.p-spotlight__shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.p-spotlight__shot--a img {
  object-position: 50% 28%;
}

.p-spotlight__shot--b img {
  object-position: 50% 35%;
}

.p-spotlight__content {
  padding-top: 0.25rem;
}

.p-spotlight__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  letter-spacing: -0.03em;
  margin: 0 0 1rem;
  color: #fff;
}

.p-spotlight__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.05rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.68);
  margin: 0;
  max-width: 44rem;
}

/* More partners */
.p-more {
  padding: 1rem 0 4rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.p-more__head {
  padding-top: 2.5rem;
  margin-bottom: 2rem;
}

.p-more__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.5rem, 3vw, 2rem);
  letter-spacing: -0.03em;
  margin: 0 0 0.5rem;
}

.p-more__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
}

.p-more__grid {
  display: grid;
  gap: 1.5rem;
}

@media (min-width: 720px) {
  .p-more__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.75rem;
  }
}

.p-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.p-card__media {
  position: relative;
  aspect-ratio: 16 / 10;
}

.p-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.p-card__media-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(3, 3, 4, 0.55) 100%);
}

.p-card__body {
  padding: 1.25rem 1.35rem 1.5rem;
}

.p-card__name {
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: 1.15rem;
  margin: 0 0 0.5rem;
}

.p-card__blurb {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

/* Closer */
.p-closer {
  padding: 2rem 0 5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.p-closer__inner {
  text-align: center;
}

.p-closer__line {
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: clamp(1.15rem, 2.2vw, 1.35rem);
  margin: 0 0 1.5rem;
  color: rgba(255, 255, 255, 0.88);
}

.p-closer__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
}

.p-btn {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.75rem 1.35rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.p-btn--primary {
  background: rgba(26, 188, 156, 0.95);
  color: #030304;
  border: 1px solid transparent;
}

.p-btn--primary:hover {
  background: #1ed4b0;
}

.p-btn--ghost {
  background: transparent;
  color: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.22);
}

.p-btn--ghost:hover {
  border-color: rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.04);
}

@media (max-width: 519px) {
  .p-spotlight__visual {
    grid-template-columns: 1fr;
  }

  .p-spotlight__shot {
    aspect-ratio: 16 / 10;
  }
}
</style>
