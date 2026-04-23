<template>
  <div class="ah">
    <section class="ah-hero" aria-labelledby="ah-hero-heading">
      <div class="ah-hero__bg" aria-hidden="true">
        <img
          class="ah-hero__img"
          src="/images/random/runwaylandscape.webp"
          alt=""
          loading="eager"
          decoding="async"
        />
        <div class="ah-hero__scrim" />
        <div class="ah-hero__grain" aria-hidden="true" />
        <div class="ah-hero__vignette" aria-hidden="true" />
      </div>
      <div class="ah__inner ah-hero__grid">
        <div class="ah-hero__copy">
          <p class="ah-eyebrow">For agencies &amp; talent teams</p>
          <h1 id="ah-hero-heading" class="ah-hero__title">
            <span class="ah-hero__title-line">One runway for</span>
            <span class="ah-hero__title-line ah-hero__title-line--accent">every model</span>
            <span class="ah-hero__title-line">you represent</span>
          </h1>
          <p class="ah-hero__lead">
            Delora keeps portfolios, bookings, and client-facing tools in sync — so your team spends time on people,
            not spreadsheets.
          </p>
          <div class="ah-hero__actions">
            <router-link to="/signup" class="ah-btn ah-btn--primary">Get started</router-link>
            <router-link to="/partners/program" class="ah-btn ah-btn--ghost">Partners Program</router-link>
          </div>
        </div>
        <div class="ah-hero__panel" aria-hidden="true">
          <div class="ah-hero__panel-inner">
            <span class="ah-hero__panel-tag">Agency workspace</span>
            <p class="ah-hero__panel-text">Rosters, sites &amp; bookings — one calm place.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="why" class="ah-why" data-scroll-reveal aria-labelledby="ah-why-heading">
      <div class="ah__inner">
        <header class="ah-why__head">
          <p class="ah-kicker">Why Delora</p>
          <h2 id="ah-why-heading" class="ah-why__title">Why agencies choose us</h2>
          <p class="ah-why__sub">
            Built for desks that live in castings and callbacks — not in copy-paste.
          </p>
        </header>

        <div class="ah-cards">
          <article v-for="card in featureCards" :key="card.title" class="ah-card">
            <div class="ah-card__media">
              <img
                :src="card.image"
                alt=""
                loading="lazy"
                decoding="async"
                class="ah-card__img"
              />
              <div class="ah-card__media-scrim" aria-hidden="true" />
            </div>
            <div class="ah-card__body">
              <span class="ah-card__glyph" aria-hidden="true">{{ card.glyph }}</span>
              <h3 class="ah-card__title">{{ card.title }}</h3>
              <p class="ah-card__text">{{ card.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="ah-cta" data-scroll-reveal aria-labelledby="ah-cta-heading">
      <div class="ah-cta__bg" aria-hidden="true">
        <img
          class="ah-cta__bg-img"
          src="/images/random/portraitmodelblack.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div class="ah-cta__bg-scrim" />
      </div>
      <div class="ah__inner ah-cta__inner">
        <h2 id="ah-cta-heading" class="ah-cta__title">Ready to see it with your roster?</h2>
        <router-link to="/signup" class="ah-btn ah-btn--primary ah-btn--lg">Book a walkthrough</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

const FEATURE_CARDS = [
  {
    glyph: '◆',
    title: 'Shared clarity',
    text: 'One dashboard for rosters, sites, and availability — fewer “which link was that?” moments.',
    image: '/images/random/landscapemodel.webp',
  },
  {
    glyph: '◇',
    title: 'Brand-safe sites',
    text: 'Templates that feel premium out of the box, with room to match your agency’s voice.',
    image: '/images/random/runwaylandscape1.webp',
  },
  {
    glyph: '○',
    title: 'Room to grow',
    text: 'From solo reps to full desks — scale seats and tools when your roster does.',
    image: '/images/random/runwaylandscape2.webp',
  },
];

export default {
  name: 'AgentsHubView',
  data() {
    return {
      featureCards: FEATURE_CARDS,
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
.ah {
  min-height: 100%;
  background: #030304;
  color: rgba(255, 255, 255, 0.92);
}

.ah__inner {
  width: 100%;
  max-width: 1120px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
}

/* —— Hero —— */
.ah-hero {
  position: relative;
  min-height: min(88vh, 780px);
  display: flex;
  align-items: stretch;
  padding: calc(env(safe-area-inset-top, 0px) + 4.25rem) 0 3rem;
  overflow: hidden;
}

.ah-hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.ah-hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 42%;
  transform: scale(1.03);
}

.ah-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(105deg, rgba(3, 3, 4, 0.92) 0%, rgba(3, 3, 4, 0.55) 48%, rgba(3, 3, 4, 0.25) 100%),
    linear-gradient(180deg, rgba(3, 3, 4, 0.2) 0%, rgba(3, 3, 4, 0.85) 100%);
}

.ah-hero__grain {
  position: absolute;
  inset: 0;
  opacity: 0.055;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

.ah-hero__vignette {
  position: absolute;
  inset: 0;
  box-shadow: inset 0 0 120px rgba(0, 0, 0, 0.45);
  pointer-events: none;
}

.ah-hero__grid {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 2rem;
  align-items: end;
  width: 100%;
}

@media (min-width: 900px) {
  .ah-hero__grid {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.5fr);
    align-items: end;
    gap: 2.5rem;
  }
}

.ah-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.92);
  margin: 0 0 1.1rem;
}

.ah-hero__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.045em;
  margin: 0 0 1.35rem;
  color: #fff;
}

.ah-hero__title-line {
  display: block;
  font-size: clamp(2.35rem, 7.5vw, 4.25rem);
}

.ah-hero__title-line--accent {
  color: rgba(26, 188, 156, 0.96);
  text-shadow: 0 0 100px rgba(26, 188, 156, 0.2);
}

.ah-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.02rem, 2.1vw, 1.2rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.76);
  margin: 0 0 2rem;
  max-width: 34rem;
}

.ah-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.ah-btn {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.78rem 1.5rem;
  border-radius: 999px;
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.ah-btn--primary {
  background: rgba(26, 188, 156, 0.95);
  color: #030304;
  border: 1px solid transparent;
  box-shadow: 0 12px 40px rgba(26, 188, 156, 0.22);
}

.ah-btn--primary:hover {
  background: #1ed4b0;
  transform: translateY(-2px);
  box-shadow: 0 16px 48px rgba(26, 188, 156, 0.28);
}

.ah-btn--ghost {
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
}

.ah-btn--ghost:hover {
  border-color: rgba(26, 188, 156, 0.55);
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.ah-btn--lg {
  padding: 0.9rem 1.85rem;
  font-size: 1.02rem;
}

.ah-hero__panel {
  display: none;
}

@media (min-width: 900px) {
  .ah-hero__panel {
    display: block;
    justify-self: end;
    margin-bottom: 0.25rem;
  }

  .ah-hero__panel-inner {
    padding: 1.35rem 1.5rem;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(14px);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    max-width: 16rem;
  }

  .ah-hero__panel-tag {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(26, 188, 156, 0.88);
    display: block;
    margin-bottom: 0.5rem;
  }

  .ah-hero__panel-text {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem;
    line-height: 1.45;
    color: rgba(255, 255, 255, 0.78);
    margin: 0;
  }
}

/* —— Why —— */
.ah-why {
  padding: 3.5rem 0 4rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.ah-why__head {
  margin-bottom: 2.5rem;
  max-width: 36rem;
}

.ah-kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
  margin: 0 0 0.75rem;
}

.ah-why__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.65rem, 3.5vw, 2.25rem);
  letter-spacing: -0.03em;
  color: #fff;
  margin: 0 0 0.65rem;
}

.ah-why__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.05rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.48);
  margin: 0;
}

.ah-cards {
  display: grid;
  gap: 1.35rem;
}

@media (min-width: 780px) {
  .ah-cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

.ah-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
  border-radius: 18px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition:
    border-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.ah-card:hover {
  border-color: rgba(26, 188, 156, 0.32);
  transform: translateY(-4px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
}

.ah-card__media {
  position: relative;
  width: 100%;
  height: clamp(156px, 20vw, 200px);
  flex-shrink: 0;
  overflow: hidden;
}

.ah-card__img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 38%;
  transition: transform 0.5s ease;
}

.ah-card:hover .ah-card__img {
  transform: scale(1.04);
}

.ah-card__media-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(180deg, transparent 25%, rgba(3, 3, 4, 0.55) 100%);
  pointer-events: none;
}

.ah-card__body {
  padding: 1.35rem 1.4rem 1.6rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.ah-card__glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-bottom: 0.85rem;
  font-size: 0.65rem;
  line-height: 1;
  color: rgba(26, 188, 156, 0.95);
  background: rgba(26, 188, 156, 0.12);
  border: 1px solid rgba(26, 188, 156, 0.28);
  border-radius: 10px;
}

.ah-card__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #fff;
  margin: 0 0 0.5rem;
}

.ah-card__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

/* —— CTA —— */
.ah-cta {
  position: relative;
  margin: 0 1.25rem 4rem;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

@media (min-width: 480px) {
  .ah-cta {
    margin-left: auto;
    margin-right: auto;
    max-width: 1120px;
  }
}

.ah-cta__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.ah-cta__bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 22%;
  transform: scale(1.05);
}

.ah-cta__bg-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, rgba(3, 3, 4, 0.88) 0%, rgba(3, 3, 4, 0.65) 50%, rgba(13, 90, 80, 0.45) 100%),
    radial-gradient(ellipse 80% 80% at 20% 50%, rgba(26, 188, 156, 0.15), transparent 55%);
}

.ah-cta__inner {
  position: relative;
  z-index: 1;
  padding: clamp(2.5rem, 6vw, 3.75rem) 1.5rem;
  text-align: center;
}

.ah-cta__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: clamp(1.35rem, 3vw, 1.85rem);
  letter-spacing: -0.03em;
  color: #fff;
  margin: 0 0 1.5rem;
  max-width: 22rem;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.25;
}

@media (max-width: 639px) {
  .ah-hero {
    min-height: min(92vh, 720px);
    align-items: flex-end;
    padding-bottom: 2.5rem;
  }

  .ah-hero__grid {
    align-items: flex-end;
  }
}
</style>
