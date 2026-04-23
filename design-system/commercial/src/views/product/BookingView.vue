<template>
  <div class="page page--booking">
    <section
      ref="heroRef"
      class="booking-hero"
      aria-labelledby="booking-hero-heading"
      @mousemove="onHeroMouseMove"
      @mouseleave="onHeroMouseLeave"
    >
      <div class="booking-hero__media" aria-hidden="true">
        <picture>
          <source srcset="/images/gallery/gallery-hero1.webp" type="image/webp" />
          <img
            src="/images/gallery/gallery-hero.jpg"
            alt=""
            class="booking-hero__img"
            width="1920"
            height="1080"
            fetchpriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div class="booking-hero__parallax" aria-hidden="true" />
      <div class="booking-hero__scrim" aria-hidden="true" />
      <div class="booking-hero__content">
        <div class="booking-hero__layout">
          <header class="booking-hero__shell">
            <div class="booking-hero__eyebrow-row">
              <span class="booking-hero__rule" aria-hidden="true" />
              <p class="booking-hero__eyebrow">Booking</p>
            </div>
            <h1 id="booking-hero-heading" class="booking-hero__title">
              Bookings, availability, and your link — one rhythm
            </h1>
            <p class="booking-hero__lead">
              The same tools you use in the Delora dashboard: manage requests, set when you’re reachable, and share a
              booking link when you’re ready for online scheduling.
            </p>
            <div class="booking-hero__cta" role="group" aria-label="Next steps">
              <router-link to="/signup" class="booking-hero__btn booking-hero__btn--primary">Sign up</router-link>
              <router-link to="/product" class="booking-hero__btn">Full product</router-link>
            </div>
            <p class="booking-hero__more">
              <a href="#booking-features" class="booking-hero__more-link">
                <span class="booking-hero__more-text">See what’s included</span>
                <span class="booking-hero__more-chev" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 5v14M5 12l7 7 7-7" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </span>
              </a>
            </p>
          </header>

          <div class="booking-hero__preview">
            <ModelsBookingClientPreview class="booking-hero__models-preview" />
          </div>
        </div>
      </div>
    </section>

    <section id="booking-features" class="booking-features" data-scroll-reveal aria-labelledby="booking-features-heading">
      <div class="booking-features__inner">
        <p class="booking-features__kicker">Built into Delora</p>
        <h2 id="booking-features-heading" class="booking-features__title">What booking covers</h2>
        <ul class="booking-features__grid" role="list">
          <li v-for="card in featureCards" :key="card.id">
            <a :href="'#' + card.anchor" class="booking-feature-card">
              <span class="booking-feature-card__icon" aria-hidden="true" v-html="card.iconSvg" />
              <span class="booking-feature-card__title">{{ card.title }}</span>
              <span class="booking-feature-card__sub">{{ card.sub }}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>

    <ProductBookingShowcase section-id="booking-dashboard" heading-id="booking-dashboard-heading" />

    <section id="booking-time" class="booking-time" data-scroll-reveal aria-labelledby="booking-time-heading">
      <div class="booking-time__glow" aria-hidden="true" />
      <div class="booking-time__inner">
        <div class="booking-time__copy">
          <p class="booking-time__eyebrow">Availability &amp; working hours</p>
          <h2 id="booking-time-heading" class="booking-time__title">When you’re open — and when you’re away</h2>
          <p class="booking-time__lead">
            Set working hours so replies match real life. Mark holidays and time off so clients and bookers see
            availability without a dozen threads. Tune online-booking settings, buffers, and what’s shareable on your
            booking link.
          </p>
        </div>
        <div class="booking-time__tiles" role="group" aria-label="Availability and time off">
          <button
            v-for="(item, i) in timeItems"
            :key="item.key"
            type="button"
            class="booking-time__tile"
            :class="{ 'is-active': timeFocus === i }"
            :aria-pressed="timeFocus === i"
            @click="timeFocus = i"
          >
            <span class="booking-time__tile-icon" aria-hidden="true" v-html="item.iconSvg" />
            <span class="booking-time__tile-title">{{ item.title }}</span>
            <span class="booking-time__tile-sub">{{ item.subtitle }}</span>
          </button>
        </div>
      </div>
    </section>

    <section id="booking-link" class="booking-link" data-scroll-reveal aria-labelledby="booking-link-heading">
      <div class="booking-link__inner">
        <div class="booking-link__copy">
          <p class="booking-link__eyebrow">Booking link</p>
          <h2 id="booking-link-heading" class="booking-link__title">Share a link when you’re ready</h2>
          <p class="booking-link__lead">
            Turn on online booking and share a booking link — clients request only what you allow, with tokens and
            limits you control in the product. Your site and gallery stay in the same flow.
          </p>
        </div>
        <div class="booking-link__mock" role="region" aria-label="Example booking link">
          <div class="blm-chrome">
            <span class="blm-dot" /><span class="blm-dot" /><span class="blm-dot" />
            <span class="blm-chrome__label">Share</span>
          </div>
          <div class="blm-body">
            <p class="blm-url" id="booking-link-url">{{ demoUrl }}</p>
            <button type="button" class="blm-copy" :class="{ 'is-done': linkCopied }" @click="copyDemoLink">
              {{ linkCopied ? 'Copied' : 'Copy link' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section id="booking-frames" class="booking-frames" data-scroll-reveal aria-labelledby="booking-frames-heading">
      <div class="booking-frames__inner">
        <div class="booking-frames__copy">
          <p class="booking-frames__eyebrow">Two sides</p>
          <h2 id="booking-frames-heading" class="booking-frames__title">Your board, their calm request</h2>
          <p class="booking-frames__lead">
            Switch between how you manage bookings and what a client sees — same pipeline, less noise.
          </p>
        </div>
        <div class="booking-frames__show">
          <div class="booking-frames__display">
            <transition name="fade" mode="out-in">
              <img
                v-if="frameView === 'management'"
                key="management"
                src="/images/whatweoffercards/bookingpics/management.png"
                alt="Booking management board in Delora"
                class="booking-frames__img"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <img
                v-else
                key="customer"
                src="/images/whatweoffercards/bookingpics/client.png"
                alt="Client-facing booking view"
                class="booking-frames__img"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </transition>
          </div>
          <div class="booking-frames__controls">
            <button
              type="button"
              class="booking-frames__btn"
              :class="{ 'is-active': frameView === 'management' }"
              @click="frameView = 'management'"
            >
              Management
            </button>
            <button
              type="button"
              class="booking-frames__btn"
              :class="{ 'is-active': frameView === 'client' }"
              @click="frameView = 'client'"
            >
              Client side
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="booking-strip" data-scroll-reveal aria-label="Sample gallery frames">
      <div class="booking-strip__head">
        <div class="booking-strip__head-inner">
          <p class="booking-strip__kicker">From your gallery</p>
          <h2 class="booking-strip__title">The same portfolio, one booking flow</h2>
        </div>
      </div>
      <div class="booking-strip__scroll" role="region" tabindex="0">
        <figure
          v-for="(img, idx) in stripImages"
          :key="img.src"
          class="booking-strip__figure"
          @mousemove="(e) => onStripTilt(e, idx)"
          @mouseleave="resetStripTilt(idx)"
        >
          <div
            class="booking-strip__tilt"
            :style="stripTiltStyle(idx)"
          >
            <img
              :src="img.src"
              :alt="img.alt"
              class="booking-strip__img"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
          <figcaption class="booking-strip__cap">{{ img.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="product-cta" aria-label="Call to action" data-scroll-reveal>
      <div class="product-cta__inner">
        <p class="product-cta__title">Ready to try Delora?</p>
        <div class="product-cta__actions">
          <router-link to="/signup" class="product-cta__btn product-cta__btn--primary">Sign up</router-link>
          <router-link to="/product" class="product-cta__btn">Full product tour</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';
import ProductBookingShowcase from '../../components/product/ProductBookingShowcase.vue';
import ModelsBookingClientPreview from '../../components/product/ModelsBookingClientPreview.vue';

const ICON_CLOCK =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
const ICON_GLOBE =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
const ICON_LINK =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 01-5.656-5.656l1.5-1.5m3 3L14 8.5m-3 3a4 4 0 015.656 0l3 3a4 4 0 01-5.656 5.656l-1.5-1.5"/></svg>';
const ICON_CAL =
  '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>';

const STRIP = [
  { src: '/images/gallery/hero/model1.jpg', alt: 'Portfolio frame 1', caption: 'Polaroid tone' },
  { src: '/images/gallery/hero/model2.jpg', alt: 'Portfolio frame 2', caption: 'Natural light' },
  { src: '/images/gallery/hero/model3.jpg', alt: 'Portfolio frame 3', caption: 'Editorial' },
  { src: '/images/gallery/hero/model4.jpg', alt: 'Portfolio frame 4', caption: 'Contrast' },
  { src: '/images/gallery/hero/model5.jpg', alt: 'Portfolio frame 5', caption: 'Soft grade' },
  { src: '/images/gallery/hero/model6.jpg', alt: 'Portfolio frame 6', caption: 'Full frame' },
];

export default {
  name: 'BookingView',
  components: { ProductBookingShowcase, ModelsBookingClientPreview },
  data() {
    return {
      reducedMotion: false,
      heroRaf: null,
      _scrollRevealCleanup: null,
      timeFocus: 0,
      frameView: 'management',
      linkCopied: false,
      copyTimer: null,
      stripTilt: STRIP.map(() => ({ x: 0, y: 0 })),
      stripImages: STRIP,
      featureCards: [
        {
          id: 'f1',
          anchor: 'booking-dashboard',
          title: 'Booking',
          sub: 'Calendar, timeline, statuses — one dashboard flow.',
          iconSvg: ICON_CAL,
        },
        {
          id: 'f2',
          anchor: 'booking-time',
          title: 'Availability',
          sub: 'Buffers, toggles, and what clients can request.',
          iconSvg: ICON_GLOBE,
        },
        {
          id: 'f3',
          anchor: 'booking-time',
          title: 'Working hours',
          sub: 'When you’re reachable + time off, visible at a glance.',
          iconSvg: ICON_CLOCK,
        },
        {
          id: 'f4',
          anchor: 'booking-link',
          title: 'Booking link',
          sub: 'Share when online booking is on — tokens you control.',
          iconSvg: ICON_LINK,
        },
      ],
      timeItems: [
        {
          key: 'hours',
          title: 'Working hours',
          subtitle: 'Show when you’re reachable — so replies match real life.',
          iconSvg: ICON_CLOCK,
        },
        {
          key: 'away',
          title: 'Holidays & time off',
          subtitle: 'Blackout days and travel, visible without extra messages.',
          iconSvg: ICON_GLOBE,
        },
        {
          key: 'bookers',
          title: 'Clear for bookers',
          subtitle: 'Clients see availability at a glance — fewer awkward threads.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>',
        },
      ],
    };
  },
  computed: {
    demoUrl() {
      return 'https://yoursite.delora.app/book/summer-castings';
    },
  },
  mounted() {
    this.reducedMotion =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
    if (this.heroRaf != null) cancelAnimationFrame(this.heroRaf);
    if (this.copyTimer != null) clearTimeout(this.copyTimer);
  },
  methods: {
    onHeroMouseMove(e) {
      if (this.reducedMotion) return;
      const el = this.$refs.heroRef;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (this.heroRaf != null) cancelAnimationFrame(this.heroRaf);
      this.heroRaf = requestAnimationFrame(() => {
        el.style.setProperty('--hx', `${x * 28}px`);
        el.style.setProperty('--hy', `${y * 22}px`);
        this.heroRaf = null;
      });
    },
    onHeroMouseLeave() {
      const el = this.$refs.heroRef;
      if (!el) return;
      el.style.setProperty('--hx', '0px');
      el.style.setProperty('--hy', '0px');
    },
    copyDemoLink() {
      const text = this.demoUrl;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          this.flashCopied();
        });
      } else {
        this.flashCopied();
      }
    },
    flashCopied() {
      this.linkCopied = true;
      if (this.copyTimer != null) clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => {
        this.linkCopied = false;
        this.copyTimer = null;
      }, 2000);
    },
    onStripTilt(e, idx) {
      if (this.reducedMotion) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      const next = [...this.stripTilt];
      next[idx] = { x: x * 8, y: y * -8 };
      this.stripTilt = next;
    },
    resetStripTilt(idx) {
      const next = [...this.stripTilt];
      next[idx] = { x: 0, y: 0 };
      this.stripTilt = next;
    },
    stripTiltStyle(idx) {
      const t = this.stripTilt[idx] || { x: 0, y: 0 };
      return {
        transform: `perspective(900px) rotateX(${t.y}deg) rotateY(${t.x}deg)`,
      };
    },
  },
};
</script>

<style scoped>
.page--booking {
  min-height: 100%;
  background: #030304;
}

#booking-dashboard,
#booking-time,
#booking-link,
#booking-frames,
#booking-features {
  scroll-margin-top: 5rem;
}

/* --- Hero --- */
.booking-hero {
  position: relative;
  width: 100%;
  min-height: min(100vh, 920px);
  min-height: min(100dvh, 920px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  --hx: 0px;
  --hy: 0px;
}

.booking-hero__media {
  position: absolute;
  inset: 0;
  background: #0a0a10;
}

.booking-hero__media picture,
.booking-hero__media img {
  display: block;
  width: 100%;
  height: 100%;
}

.booking-hero__img {
  object-fit: cover;
  object-position: center 30%;
  filter: brightness(0.58) saturate(1.04);
}

.booking-hero__parallax {
  pointer-events: none;
  position: absolute;
  inset: -8%;
  z-index: 1;
  background: radial-gradient(
    closest-side at calc(50% + var(--hx)) calc(42% + var(--hy)),
    rgba(6, 209, 212, 0.22) 0%,
    rgba(6, 209, 212, 0.06) 38%,
    transparent 62%
  );
  transition: opacity 0.4s ease;
}

.booking-hero__scrim {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.5) 0%,
    rgba(0, 0, 0, 0.28) 42%,
    rgba(0, 0, 0, 0.82) 100%
  );
}

.booking-hero__content {
  position: relative;
  z-index: 3;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding:
    calc(env(safe-area-inset-top, 0px) + 5.5rem)
    max(1.25rem, env(safe-area-inset-right, 0px))
    calc(env(safe-area-inset-bottom, 0px) + 2.5rem)
    max(1.25rem, env(safe-area-inset-left, 0px));
  box-sizing: border-box;
  width: 100%;
}

.booking-hero__layout {
  width: 100%;
  max-width: min(78rem, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 4vw, 2.5rem);
  align-items: center;
}

@media (min-width: 1024px) {
  .booking-hero__layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.06fr);
    gap: clamp(0.5rem, 1vw, 0.85rem);
    align-items: center;
  }
}

.booking-hero__shell {
  width: 100%;
  max-width: min(40rem, 100%);
}

@media (min-width: 1024px) {
  .booking-hero__shell {
    max-width: none;
  }
}

.booking-hero__preview {
  min-width: 0;
  width: 100%;
  max-width: min(560px, 100%);
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 1024px) {
  .booking-hero__preview {
    justify-self: end;
    margin-left: 0;
    margin-right: 0;
    max-width: min(520px, 100%);
  }
}

.booking-hero__models-preview {
  width: 100%;
}

.booking-hero__eyebrow-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1rem;
}

.booking-hero__rule {
  flex-shrink: 0;
  width: 2.25rem;
  height: 1px;
  background: linear-gradient(90deg, rgba(6, 209, 212, 0.9), rgba(6, 209, 212, 0.15));
}

.booking-hero__eyebrow {
  margin: 0;
  font-size: clamp(0.7rem, 1.85vw, 1.05rem);
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #06d1d4;
  font-family: 'DM Sans', sans-serif;
}

.booking-hero__title {
  margin: 0 0 1rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.85rem, 4.5vw + 0.5rem, 3.1rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #ffffff;
}

.booking-hero__lead {
  margin: 0 0 1.75rem;
  max-width: 38rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 1.2vw + 0.85rem, 1.125rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.78);
}

.booking-hero__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 0.75rem;
  margin-bottom: 1.35rem;
}

.booking-hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.85rem;
  padding: 0 1.35rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(0, 0, 0, 0.25);
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.booking-hero__btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.4);
}

.booking-hero__btn--primary {
  color: #0a0a0a;
  background: #ffffff;
  border-color: #ffffff;
}

.booking-hero__btn--primary:hover {
  background: rgba(255, 255, 255, 0.92);
  border-color: rgba(255, 255, 255, 0.92);
}

.booking-hero__more {
  margin: 0;
}

.booking-hero__more-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: none;
  transition: color 0.2s ease;
}

.booking-hero__more-link:hover {
  color: #06d1d4;
}

.booking-hero__more-chev {
  display: flex;
  color: #06d1d4;
  opacity: 0.85;
  transition: transform 0.25s ease;
}

.booking-hero__more-link:hover .booking-hero__more-chev {
  transform: translateY(3px);
}

/* --- Feature grid --- */
.booking-features {
  padding: clamp(2.75rem, 6vw, 4rem) 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(180deg, #060608 0%, #050508 100%);
}

.booking-features__inner {
  max-width: min(72rem, 100%);
  margin: 0 auto;
}

.booking-features__kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.75rem;
}

.booking-features__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.5rem, 3vw + 0.5rem, 2.1rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 1.75rem;
  letter-spacing: -0.02em;
}

.booking-features__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}

.booking-feature-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: 100%;
  padding: 1.15rem 1.1rem;
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.booking-feature-card:hover {
  border-color: rgba(6, 209, 212, 0.45);
  background: rgba(6, 209, 212, 0.06);
  transform: translateY(-2px);
}

.booking-feature-card__icon {
  color: #06d1d4;
  display: flex;
}

.booking-feature-card__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #fff;
}

.booking-feature-card__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.65);
}

/* --- Time --- */
.booking-time {
  position: relative;
  padding: clamp(2.75rem, 6vw, 4.5rem) 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #050508;
  overflow: hidden;
}

.booking-time__glow {
  pointer-events: none;
  position: absolute;
  width: min(90vw, 52rem);
  height: min(90vw, 52rem);
  left: -20%;
  bottom: -40%;
  background: radial-gradient(closest-side, rgba(6, 209, 212, 0.12) 0%, transparent 70%);
}

.booking-time__inner {
  position: relative;
  z-index: 1;
  max-width: min(72rem, 100%);
  margin: 0 auto;
  display: grid;
  gap: clamp(1.75rem, 4vw, 2.5rem);
  align-items: start;
}

@media (min-width: 900px) {
  .booking-time__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  }
}

.booking-time__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.75rem;
}

.booking-time__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.65rem, 3.5vw + 0.5rem, 2.35rem);
  font-weight: 700;
  line-height: 1.12;
  color: #fff;
  margin: 0 0 1rem;
  letter-spacing: -0.03em;
}

.booking-time__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
  max-width: 38rem;
}

.booking-time__tiles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
}

@media (min-width: 520px) {
  .booking-time__tiles {
    grid-template-columns: repeat(3, 1fr);
  }
}

.booking-time__tile {
  text-align: left;
  padding: 0.85rem 0.9rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  color: inherit;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.booking-time__tile:hover {
  border-color: rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
}

.booking-time__tile.is-active {
  border-color: rgba(6, 209, 212, 0.45);
  background: rgba(6, 209, 212, 0.08);
  box-shadow: 0 0 0 1px rgba(6, 209, 212, 0.12);
}

.booking-time__tile-icon {
  display: flex;
  color: #06d1d4;
  margin-bottom: 0.45rem;
}

.booking-time__tile-title {
  display: block;
  font-family: 'Raleway', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.25rem;
}

.booking-time__tile-sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.58);
}

/* --- Booking link --- */
.booking-link {
  padding: clamp(2.75rem, 6vw, 4.5rem) 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(165deg, #050508 0%, #0a0a10 50%, #050508 100%);
}

.booking-link__inner {
  max-width: min(72rem, 100%);
  margin: 0 auto;
  display: grid;
  gap: clamp(1.75rem, 4vw, 2.5rem);
  align-items: center;
}

@media (min-width: 900px) {
  .booking-link__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}

.booking-link__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.75rem;
}

.booking-link__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.65rem, 3.5vw + 0.5rem, 2.35rem);
  font-weight: 700;
  line-height: 1.12;
  color: #fff;
  margin: 0 0 1rem;
  letter-spacing: -0.03em;
}

.booking-link__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
  max-width: 36rem;
}

.booking-link__mock {
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(155deg, rgba(22, 20, 28, 0.98) 0%, rgba(8, 8, 12, 0.99) 100%);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  overflow: hidden;
  max-width: 440px;
  margin-left: auto;
  margin-right: auto;
}

@media (min-width: 900px) {
  .booking-link__mock {
    margin-left: 0;
    margin-right: 0;
    max-width: none;
  }
}

.blm-chrome {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.55rem 0.85rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(0, 0, 0, 0.35);
}

.blm-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}
.blm-dot:nth-child(1) {
  background: #ff5f57;
}
.blm-dot:nth-child(2) {
  background: #febc2e;
}
.blm-dot:nth-child(3) {
  background: #28c840;
}

.blm-chrome__label {
  margin-left: auto;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.blm-body {
  padding: 1.1rem 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.blm-url {
  margin: 0;
  font-family: ui-monospace, 'Cascadia Code', monospace;
  font-size: 0.78rem;
  line-height: 1.45;
  word-break: break-all;
  color: rgba(255, 255, 255, 0.82);
  padding: 0.65rem 0.75rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.blm-copy {
  align-self: flex-start;
  border: none;
  border-radius: 999px;
  padding: 0.55rem 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  color: #0a0a0a;
  background: #06d1d4;
  transition: background 0.2s ease, transform 0.15s ease;
}

.blm-copy:hover {
  background: #5ee9ec;
}

.blm-copy.is-done {
  background: rgba(120, 220, 140, 0.95);
  color: #0a160c;
}

/* --- Frames --- */
.booking-frames {
  padding: clamp(2.75rem, 6vw, 4rem) 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #050508;
}

.booking-frames__inner {
  max-width: min(56rem, 100%);
  margin: 0 auto;
}

.booking-frames__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.75rem;
}

.booking-frames__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.5rem, 3vw + 0.5rem, 2.1rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.75rem;
}

.booking-frames__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
  margin: 0 0 1.75rem;
  max-width: 36rem;
}

.booking-frames__display {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #000;
  margin-bottom: 1rem;
}

.booking-frames__img {
  display: block;
  width: 100%;
  height: auto;
  vertical-align: middle;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.28s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.booking-frames__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.booking-frames__btn {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.75);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.booking-frames__btn:hover {
  border-color: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.booking-frames__btn.is-active {
  border-color: rgba(6, 209, 212, 0.45);
  background: rgba(6, 209, 212, 0.08);
  color: #fff;
}

/* --- Strip --- */
.booking-strip {
  padding: clamp(2.5rem, 5vw, 3.5rem) 0 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(180deg, #060608 0%, #030304 100%);
}

.booking-strip__head {
  padding: 0 1.5rem 1.5rem;
  max-width: min(72rem, 100%);
  margin: 0 auto;
}

.booking-strip__kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #06d1d4;
  margin: 0 0 0.5rem;
}

.booking-strip__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 2.8vw + 0.5rem, 1.85rem);
  font-weight: 700;
  color: #fff;
  margin: 0;
  letter-spacing: -0.02em;
}

.booking-strip__scroll {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 0 1.5rem calc(env(safe-area-inset-bottom, 0px) + 2rem);
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.booking-strip__scroll {
  scrollbar-width: thin;
  scrollbar-color: rgba(6, 209, 212, 0.35) transparent;
}

.booking-strip__figure {
  flex: 0 0 clamp(200px, 42vw, 260px);
  scroll-snap-align: start;
  margin: 0;
}

.booking-strip__tilt {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.12s ease-out;
  will-change: transform;
}

.booking-strip__img {
  display: block;
  width: 100%;
  height: auto;
  vertical-align: middle;
}

.booking-strip__cap {
  margin: 0.5rem 0 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.45);
}

/* --- CTA --- */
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
  .booking-time__tile,
  .booking-feature-card,
  .booking-hero__btn,
  .blm-copy,
  .booking-frames__btn {
    transition: none;
  }

  .booking-hero__more-link:hover .booking-hero__more-chev {
    transform: none;
  }

  .booking-strip__tilt {
    transform: none !important;
  }
}
</style>
