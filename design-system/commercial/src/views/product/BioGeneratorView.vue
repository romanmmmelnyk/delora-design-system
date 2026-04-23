<template>
  <div class="page page--bio-generator">
    <section class="bio-gen-hero" aria-labelledby="bio-gen-hero-heading" data-scroll-reveal>
      <div class="bio-gen-hero__inner">
        <p class="bio-gen-hero__eyebrow">Model Card</p>
        <h1 id="bio-gen-hero-heading" class="bio-gen-hero__title">Bio Generator</h1>
        <p class="bio-gen-hero__lead">
          Draft a clear, professional bio for your portfolio — tuned for castings and your Delora profile.
        </p>
      </div>
    </section>

    <section class="bio-gen-page" aria-labelledby="bio-gen-page-heading" data-scroll-reveal>
      <div class="bio-gen-page__inner">
        <h2 id="bio-gen-page-heading" class="bio-gen-page__title">Inside your dashboard</h2>
        <BioGeneratorDashboardMock />
      </div>
    </section>
  </div>
</template>

<script>
import BioGeneratorDashboardMock from '../../app-components/BioGeneratorDashboardMock.vue';
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'BioGeneratorView',
  components: {
    BioGeneratorDashboardMock,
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
.page--bio-generator {
  min-height: 100%;
  background: #000000;
}

.bio-gen-hero {
  position: relative;
  min-height: min(72vh, 640px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + 5.5rem) 1.5rem calc(env(safe-area-inset-bottom, 0px) + 3rem);
  overflow: hidden;
}

.bio-gen-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 120% 80% at 50% -20%, rgba(13, 148, 136, 0.22), transparent 55%),
    radial-gradient(ellipse 90% 60% at 80% 60%, rgba(99, 102, 241, 0.08), transparent 45%),
    linear-gradient(180deg, #0a0a0a 0%, #000000 100%);
  pointer-events: none;
}

.bio-gen-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
}

.bio-gen-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0 0 1rem;
}

.bio-gen-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.25rem, 6vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #ffffff;
  margin: 0 0 1.25rem;
}

.bio-gen-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.0625rem, 2.2vw, 1.1875rem);
  font-weight: 400;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .bio-gen-hero::before {
    background:
      radial-gradient(ellipse 120% 80% at 50% -20%, rgba(13, 148, 136, 0.22), transparent 55%),
      linear-gradient(180deg, #0a0a0a 0%, #000000 100%);
  }
}

.bio-gen-page {
  padding: 2.5rem 1.5rem 4.5rem;
  background: linear-gradient(180deg, #000000 0%, #07070c 40%, #000000 100%);
}

.bio-gen-page__inner {
  max-width: 920px;
  margin: 0 auto;
}

.bio-gen-page__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 2.8vw, 1.65rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 1.5rem;
}
</style>
