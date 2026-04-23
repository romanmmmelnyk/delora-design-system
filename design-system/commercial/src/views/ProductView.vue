<template>
  <div class="page page--product">
    <section
      ref="heroScrollTrack"
      class="product-hero-scroll"
      aria-label="Delora product"
    >
      <div
        class="product-hero product-hero--pin"
        :class="'product-hero--pin-' + heroPinMode"
      >
        <div class="product-hero__layout">
          <div class="product-hero__copy product-hero__copy--left">
            <div class="product-hero__copy-stack" aria-live="polite">
              <p class="product-hero__copy-title product-hero__copy-title--intro">
                Model&nbsp;career,<br />
                one&nbsp;place.
              </p>
              <p class="product-hero__copy-title product-hero__copy-title--model-card">
                Model Card
              </p>
            </div>
          </div>
          <div class="product-hero__scene">
            <div class="product-hero__video-wrap">
              <video
                ref="heroVideo"
                class="product-hero__video"
                muted
                playsinline
                preload="auto"
                disablepictureinpicture
                disableremoteplayback
              >
                <source src="/videos/product/model-pose-scrub.mp4" type="video/mp4" />
                <source src="/videos/product/model-pose.mp4" type="video/mp4" />
              </video>
            </div>
            <div class="product-hero__card-overlay">
              <div class="product-hero__card-flip">
                <div class="product-hero__card-flip-inner">
                  <div class="product-hero__card-flip-face product-hero__card-flip-face--front">
                    <ProductHeroModelCardOverlay />
                  </div>
                  <div class="product-hero__card-flip-face product-hero__card-flip-face--back" aria-hidden="true">
                    <div class="product-hero__card-flip-back-inner">
                      <p class="product-hero__card-flip-back-header">
                        <span class="product-hero__card-flip-back-text">Delora</span>
                        <span class="product-hero__card-flip-back-text product-hero__card-flip-back-text--gallery">
                          Gallery
                        </span>
                      </p>
                      <div class="product-hero__card-flip-back-gallery" role="presentation">
                        <div
                          v-for="(src, i) in heroGalleryImages"
                          :key="i"
                          class="product-hero__card-flip-back-gallery__item"
                        >
                          <img :src="src" alt="" class="product-hero__card-flip-back-gallery__img" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="product-hero__copy product-hero__copy--right">
            <p class="product-hero__copy-title">
              From first look to booked without the busywork.
            </p>
          </div>
        </div>
        <p
          class="product-hero__hint"
          :class="{ 'product-hero__hint--hide': heroHintHidden }"
          aria-hidden="true"
        >
          <span class="product-hero__hint-text">Scroll</span>
          <span class="product-hero__hint-line" aria-hidden="true" />
        </p>
      </div>
    </section>

    <SiteStoryPreview
      section-id="product-website"
      heading-id="product-site-story-heading"
      variant="product"
    />

    <ProductBookingShowcase />

    <section class="product-cta" aria-label="Call to action" data-scroll-reveal>
      <div class="product-cta__inner">
        <p class="product-cta__title">Ready to try Delora?</p>
        <div class="product-cta__actions">
          <router-link to="/signup" class="product-cta__btn product-cta__btn--primary">Sign up</router-link>
          <router-link to="/what-we-offer" class="product-cta__btn">What we offer</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';
import ProductHeroModelCardOverlay from '../components/product/ProductHeroModelCardOverlay.vue';
import SiteStoryPreview from '../components/product/SiteStoryPreview.vue';
import ProductBookingShowcase from '../components/product/ProductBookingShowcase.vue';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function quantize3(n) {
  return Math.round(n * 1000) / 1000;
}

export default {
  name: 'ProductView',
  components: { ProductHeroModelCardOverlay, SiteStoryPreview, ProductBookingShowcase },
  data() {
    return {
      heroGalleryImages: [
        '/images/gallery/hero/model1.jpg',
        '/images/gallery/hero/model2.jpg',
        '/images/gallery/hero/model3.jpg',
        '/images/gallery/hero/model4.jpg',
        '/images/gallery/hero/model5.jpg',
        '/images/gallery/hero/model6.jpg',
      ],
      /** before | fixed | after — fixed avoids broken sticky under body overflow-x:hidden */
      heroPinMode: 'before',
      /** Toggled only when crossing the threshold so Vue does not re-render every scroll frame. */
      heroHintHidden: false,
    };
  },
  mounted() {
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      this._heroScrollCleanup = this.initHeroVideoScroll();
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
    this._heroScrollCleanup?.();
  },
  methods: {
    initHeroVideoScroll() {
      const video = this.$refs.heroVideo;
      const track = this.$refs.heroScrollTrack;
      if (!video || !track) {
        return () => {};
      }

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        track.style.setProperty('--hero-scroll', '0.5');
        track.style.setProperty('--hero-card-reveal', '1');
        track.style.setProperty('--hero-card-flip', '0');
        track.style.setProperty('--hero-flip-ui', '0');
        track.style.setProperty('--hero-back-title-shift', '0');
        track.style.setProperty('--hero-gallery-reveal', '0');
        video.loop = true;
        video.muted = true;
        video.play().catch(() => {});
        return () => {};
      }

      video.pause();
      video.loop = false;

      let rafId = null;
      let prevHintHidden = null;
      let prevPinMode = null;
      let smoothTime = null;

      /**
       * Hero ends earlier in scroll → video scrubs faster; remaining track is longer for flip + gallery.
       */
      const HERO_END = 0.54;
      const CARD_IN0 = 0.7;
      /** End reveal a bit earlier so more hero scroll is spent at full card before flip. */
      const CARD_IN1 = 0.88;

      const syncHeroUi = (progress) => {
        const p1 = Math.min(1, progress / HERO_END);
        const hide = p1 > 0.88;
        if (prevHintHidden !== hide) {
          prevHintHidden = hide;
          this.heroHintHidden = hide;
        }
      };

      const syncHeroVars = (progress, trackEl) => {
        const p1 = Math.min(1, progress / HERO_END);
        trackEl.style.setProperty('--hero-scroll', String(p1));

        const cardReveal = smoothstep(CARD_IN0, CARD_IN1, p1);
        trackEl.style.setProperty('--hero-card-reveal', String(cardReveal));

        let flipT = 0;
        let flipUi = 0;
        let titleShift = 0;
        let galleryReveal = 0;
        if (progress > HERO_END) {
          const flipNorm = (progress - HERO_END) / (1 - HERO_END);
          /* Larger denominator = full flip uses more scroll inside the post-hero segment. */
          const flipWindow = Math.min(1, flipNorm / 0.7);
          flipT = smoothstep(0.03, 0.97, flipWindow);
          flipUi = smoothstep(0, 0.32, flipNorm);
          titleShift = smoothstep(0.4, 0.74, flipNorm);
          galleryReveal = smoothstep(0.58, 0.96, flipNorm);
        }
        trackEl.style.setProperty('--hero-card-flip', String(flipT));
        trackEl.style.setProperty('--hero-flip-ui', String(flipUi));
        trackEl.style.setProperty('--hero-back-title-shift', String(quantize3(titleShift)));
        trackEl.style.setProperty('--hero-gallery-reveal', String(quantize3(galleryReveal)));
      };

      const tick = () => {
        const scrollY = window.scrollY;
        const rect = track.getBoundingClientRect();
        const trackTop = scrollY + rect.top;
        const trackHeight = track.offsetHeight;
        const viewport = window.innerHeight;
        const scrollRange = Math.max(1, trackHeight - viewport);
        const raw = (scrollY - trackTop) / scrollRange;
        const progress = Math.min(1, Math.max(0, raw));
        syncHeroVars(progress, track);

        const p1 = Math.min(1, progress / HERO_END);

        const eps = 1;
        let nextMode = 'before';
        if (rect.bottom <= viewport + eps) {
          nextMode = 'after';
        } else if (rect.top < 0) {
          nextMode = 'fixed';
        }
        if (prevPinMode !== nextMode) {
          prevPinMode = nextMode;
          this.heroPinMode = nextMode;
        }

        syncHeroUi(progress);

        const d = video.duration;
        if (d && !Number.isNaN(d)) {
          const targetTime = p1 * d;
          if (Number.isFinite(targetTime)) {
            if (smoothTime == null) {
              smoothTime = targetTime;
            }
            const diff = targetTime - smoothTime;
            const follow = Math.min(0.97, 0.17 + Math.abs(diff) * 3.9);
            smoothTime += diff * follow;
            smoothTime = Math.max(0, Math.min(d, smoothTime));

            if (Math.abs(video.currentTime - smoothTime) > 0.0012) {
              video.currentTime = smoothTime;
            }
          }
        }

        const margin = 96;
        const inView = rect.bottom > -margin && rect.top < viewport + margin;
        if (inView) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      const kick = () => {
        if (rafId == null) {
          rafId = requestAnimationFrame(tick);
        }
      };

      const onLoaded = () => {
        kick();
      };

      window.addEventListener('scroll', kick, { passive: true });
      window.addEventListener('resize', kick, { passive: true });
      document.addEventListener('visibilitychange', kick);
      const onMeta = () => {
        smoothTime = null;
        onLoaded();
      };
      video.addEventListener('loadedmetadata', onMeta);

      if (video.readyState >= 1) {
        onMeta();
      } else {
        kick();
      }

      return () => {
        window.removeEventListener('scroll', kick);
        window.removeEventListener('resize', kick);
        document.removeEventListener('visibilitychange', kick);
        video.removeEventListener('loadedmetadata', onMeta);
        if (rafId != null) cancelAnimationFrame(rafId);
      };
    },
  },
};
</script>

<style scoped>
.page--product {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  background: #000000;
}

/* Extra height = scroll distance; pin mode is JS-driven (fixed) because sticky breaks with html/body overflow-x:hidden */
.product-hero-scroll {
  --hero-scroll: 0;
  --hero-card-reveal: 0;
  --hero-card-flip: 0;
  --hero-flip-ui: 0;
  --hero-back-title-shift: 0;
  --hero-gallery-reveal: 0;
  position: relative;
  width: 100%;
  /* ~54% scroll = hero / video scrub; rest = flip + back animations */
  height: 620vh;
  min-height: 620vh;
  box-sizing: border-box;
}

.product-hero--pin {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  min-height: 100vh;
  min-height: 100svh;
  height: 100vh;
  height: 100svh;
  max-height: 100vh;
  max-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: env(safe-area-inset-top, 0) env(safe-area-inset-right, 0) env(safe-area-inset-bottom, 0)
    env(safe-area-inset-left, 0);
  background: #09060b;
  overflow: hidden;
}

.product-hero__layout {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: clamp(0.35rem, 2.2vw, 1.5rem);
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1rem;
  box-sizing: border-box;
  isolation: isolate;
}

.product-hero__copy {
  flex: 1 1 0;
  min-width: 0;
  max-width: 17.5rem;
  position: relative;
  z-index: 3;
  pointer-events: none;
}

.product-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.5rem;
}

.product-hero__copy-title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1rem, 1.35vw + 0.65rem, 1.25rem);
  font-weight: 700;
  line-height: 1.28;
  letter-spacing: -0.02em;
  color: rgba(255, 255, 255, 0.92);
  margin: 0;
}

.product-hero__copy--left {
  text-align: right;
  padding-right: 0.35rem;
  z-index: 5;
}

.product-hero__copy-stack {
  position: relative;
  width: 100%;
  min-height: 4rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
}

/* Intro / model line: base layout; horizontal slide only on desktop (see min-width: 641px) */
.product-hero__copy-title--intro {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  margin: 0;
  text-align: right;
  opacity: calc(1 - min(1, var(--hero-scroll) / 0.4));
  will-change: transform, opacity;
}

.product-hero__copy-title--model-card {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  margin: 0;
  text-align: right;
  opacity: calc(var(--hero-card-reveal) * (1 - var(--hero-flip-ui)));
  will-change: transform, opacity;
}

@media (min-width: 641px) {
  .product-hero__copy--left {
    max-width: min(54rem, 58vw);
    transform: translateX(calc(-40px + min(1, var(--hero-scroll) / 0.4) * 64px));
  }

  .product-hero__copy--right {
    max-width: min(42rem, 46vw);
  }

  .product-hero__copy--left .product-hero__copy-title--intro {
    font-size: clamp(2.15rem, 3.2vw + 0.85rem, 3.15rem);
    line-height: 1.08;
    font-weight: 700;
    transform: translateX(calc((1 - min(1, var(--hero-scroll) / 0.2)) * 1.75rem));
  }

  .product-hero__copy--left .product-hero__copy-title--model-card {
    font-size: clamp(0.95rem, 1.1vw + 0.45rem, 1.2rem);
    line-height: 1.2;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.82);
    transform: translateX(calc((1 - var(--hero-card-reveal)) * 1.5rem));
  }

  .product-hero__copy--right .product-hero__copy-title {
    font-size: clamp(2.25rem, 3.6vw + 1rem, 3.1rem);
    line-height: 1.15;
  }
}

.product-hero__copy--right {
  text-align: left;
  padding-left: 0.35rem;
  z-index: 4;
  /* Visible in mid-scroll, then fades out as the model-card overlay appears */
  opacity: calc(clamp(0, calc((var(--hero-scroll) - 0.42) / 0.35), 1) * (1 - var(--hero-card-reveal)));
  transform: translateX(calc((1 - clamp(0, calc((var(--hero-scroll) - 0.42) / 0.35), 1)) * -24px));
}

.product-hero--pin-before {
  position: relative;
}

.product-hero--pin-fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
}

.product-hero--pin-after {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: auto;
  z-index: 1;
}

.product-hero__hint {
  position: absolute;
  left: 50%;
  bottom: max(1.25rem, env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  pointer-events: none;
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.product-hero__hint--hide {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}

.product-hero__hint-text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.product-hero__hint-line {
  width: 1px;
  height: 2rem;
  background: linear-gradient(180deg, rgba(6, 209, 212, 0.85), transparent);
  border-radius: 1px;
  animation: product-hero-hint-nudge 1.6s ease-in-out infinite;
}

@keyframes product-hero-hint-nudge {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.65;
  }
  50% {
    transform: translateY(6px);
    opacity: 1;
  }
}

.product-hero__scene {
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
  width: min(78vw, 520px);
  max-width: 100%;
  min-width: 0;
  max-height: calc(min(72vh, 78vw) - 22px);
  overflow: hidden;
  line-height: 0;
  perspective: min(1200px, 140vw);
  transform-style: preserve-3d;
}

.product-hero__video-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  line-height: 0;
  opacity: calc(1 - var(--hero-flip-ui));
}

.product-hero__video {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: calc(min(72vh, 78vw) - 22px);
  display: block;
  object-fit: contain;
  object-position: center;
  transform: translateZ(0);
  backface-visibility: hidden;
  margin: 0 auto;
}

.product-hero__card-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  min-height: 0;
  pointer-events: none;
  opacity: var(--hero-card-reveal);
  transform: translateY(calc((1 - var(--hero-card-reveal)) * 14px)));
}

.product-hero__card-flip {
  width: 100%;
  height: 100%;
  min-height: 0;
  position: relative;
  transform-style: preserve-3d;
}

.product-hero__card-flip-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--hero-card-flip) * 180deg));
}

.product-hero__card-flip-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: inherit;
}

.product-hero__card-flip-face--front {
  transform: rotateY(0deg);
}

.product-hero__card-flip-face--front :deep(.hero-model-card) {
  height: 100%;
}

.product-hero__card-flip-face--back {
  transform: rotateY(180deg);
  overflow: hidden;
  background: linear-gradient(148deg, #1c1826 0%, #0c0a10 55%, #14111a 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  box-sizing: border-box;
}

.product-hero__card-flip-back-inner {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.product-hero__card-flip-back-header {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 0.28em;
  margin: 0;
  padding: 0 0.75rem;
  transform: translate(
    -50%,
    calc(-50% - var(--hero-back-title-shift) * min(38vh, 10rem))
  );
}

@media (min-width: 641px) {
  .product-hero__card-flip-back-header {
    top: 40%;
  }
}

.product-hero__card-flip-back-text {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.1rem, 2.4vw, 1.65rem);
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.88);
}

.product-hero__card-flip-back-text--gallery {
  color: #06d1d4;
}

.product-hero__card-flip-back-gallery {
  position: absolute;
  left: 0.4rem;
  right: 0.4rem;
  bottom: 0.95rem;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(2, auto);
  align-items: start;
  gap: 0.28rem;
  height: auto;
  padding: 0 0.25rem;
  box-sizing: border-box;
  transform: translateY(calc((1 - var(--hero-gallery-reveal)) * 108%));
  opacity: calc(0.35 + 0.65 * var(--hero-gallery-reveal));
}

.product-hero__card-flip-back-gallery__item {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  min-width: 0;
  overflow: hidden;
  border-radius: 9px;
  background: #14111a;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.product-hero__card-flip-back-gallery__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

@media (max-width: 640px) {
  .product-hero__layout {
    flex-direction: column;
    gap: 1rem;
    padding: 0 1.1rem;
  }

  .product-hero__copy {
    max-width: 22rem;
  }

  .product-hero__copy--left {
    text-align: center;
    padding-right: 0;
    padding-inline: 0.25rem;
    max-width: min(26rem, 100%);
    width: 100%;
    transform: translateY(calc(min(1, var(--hero-scroll) / 0.4) * 12px));
  }

  .product-hero__copy-stack {
    min-height: 4rem;
    align-items: center;
  }

  .product-hero__copy-title--intro,
  .product-hero__copy-title--model-card {
    text-align: center;
    left: 0;
    right: 0;
    width: 100%;
    max-width: 22rem;
    margin-left: auto;
    margin-right: auto;
    transform: none;
  }

  .product-hero__copy--left .product-hero__copy-title--intro {
    font-size: clamp(1.5rem, 5vw + 0.55rem, 2.15rem);
    line-height: 1.18;
  }

  .product-hero__copy--left .product-hero__copy-title--model-card {
    font-size: clamp(0.72rem, 1.8vw + 0.35rem, 0.88rem);
    letter-spacing: 0.14em;
  }

  .product-hero__copy--right {
    text-align: center;
    padding-left: 0;
    transform: translateY(
      calc((1 - clamp(0, calc((var(--hero-scroll) - 0.42) / 0.35), 1)) * -18px)
    );
  }

  .product-hero__scene {
    width: min(94vw, 100%);
    height: min(81vh, 132vw);
    max-height: min(89vh, 142vw);
    align-self: center;
    justify-self: center;
  }

  .product-hero__video-wrap {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .product-hero__video {
    position: relative;
    z-index: 1;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    min-height: 0;
    object-fit: contain;
    object-position: center;
    transform: translateZ(0);
  }
}

.product-cta {
  padding: 2.5rem 1.5rem calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  background: #000000;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.product-cta__inner {
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

.product-cta__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.25rem, 2.5vw, 1.5rem);
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.product-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
}

.product-cta__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0 1.5rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: transparent;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.product-cta__btn:hover {
  background: rgba(255, 255, 255, 0.08);
}

.product-cta__btn--primary {
  color: #0a0a0a;
  background: #ffffff;
  border-color: #ffffff;
}

.product-cta__btn--primary:hover {
  background: rgba(255, 255, 255, 0.92);
}


@media (prefers-reduced-motion: reduce) {
  .product-hero-scroll {
    height: auto;
    min-height: 100svh;
  }

  .product-hero--pin-before,
  .product-hero--pin-fixed,
  .product-hero--pin-after {
    position: relative !important;
    top: auto !important;
    bottom: auto !important;
    left: auto !important;
    right: auto !important;
    z-index: auto;
  }

  .product-hero--pin {
    min-height: 100svh;
    height: auto;
    max-height: none;
  }

  .product-hero__hint {
    display: none;
  }

  .product-hero__copy--left,
  .product-hero__copy--right {
    opacity: 1 !important;
    transform: none !important;
    -webkit-mask-image: none !important;
    mask-image: none !important;
  }

  .product-hero__copy-title--intro {
    opacity: 0 !important;
    transform: none !important;
  }

  .product-hero__copy-title--model-card {
    position: relative !important;
    opacity: 1 !important;
    transform: none !important;
  }

  .product-hero__card-overlay {
    opacity: 1 !important;
    filter: none !important;
    transform: none !important;
  }

  .product-hero__card-flip-inner {
    transform: none !important;
  }

  .product-hero__video-wrap {
    opacity: 1 !important;
  }

  .product-cta__btn {
    transition: none;
  }
}
</style>
