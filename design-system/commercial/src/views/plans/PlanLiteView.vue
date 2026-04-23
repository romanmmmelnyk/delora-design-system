<template>
  <div class="plan-lite-page">
    <section class="plan-lite-hero" aria-labelledby="plan-lite-hero-heading" data-scroll-reveal>
      <!-- Full-section layer: never inside the photo column (avoids grid/img clipping) -->
      <div class="plan-lite-hero__glow" aria-hidden="true" />
      <div class="plan-lite-hero__inner">
        <div class="plan-lite-hero__copy">
          <p class="plan-lite-hero__eyebrow">
            <span class="plan-lite-hero__eyebrow-text">Delora Lite for </span>
            <span class="plan-lite-hero__eyebrow-price">{{ priceDisplay }}</span>
            <span class="plan-lite-hero__eyebrow-text"> per month</span>
          </p>
          <h1 id="plan-lite-hero-heading" class="plan-lite-hero__title">Your portfolio, your rhythm</h1>
          <p class="plan-lite-hero__lead">
            The plan for creators who want a sharp site without the noise — launch fast, stay organised, and show the
            work that books you.
          </p>
          <p class="plan-lite-hero__legal">Paid plan terms apply when you subscribe.</p>
          <router-link to="/signup" class="plan-lite-hero__cta" aria-label="Lite plan signup">Join Lite</router-link>
        </div>
        <div class="plan-lite-hero__media">
          <div class="plan-lite-hero__photo">
            <img
              src="/images/plans/lite-model.png"
              alt="Model wearing a grey coat — Lite plan visual"
              class="plan-lite-hero__img"
              width="800"
              height="1000"
            />
          </div>
        </div>
      </div>
    </section>

    <div class="plan-lite-main">
      <SiteStoryPreview heading-id="lite-site-heading" variant="lite" />

      <section class="plan-block plan-block--bookings" aria-labelledby="lite-book-heading" data-scroll-reveal>
        <div class="plan-block--bookings__grid">
          <div class="plan-block--bookings__copy">
            <h2 id="lite-book-heading" class="plan-block__title plan-block__title--bookings">Bookings, under control</h2>
            <p class="plan-block__lead plan-block__lead--bookings">
              Keep castings and commitments in one flow so nothing slips. Less inbox chaos, more time on set.
            </p>
          </div>
          <div class="plan-bookings">
            <div class="plan-bookings__tiles" role="group" aria-label="Booking highlights">
              <button
                v-for="(item, i) in bookingFlowItems"
                :key="item.key"
                type="button"
                class="plan-bookings__tile"
                :class="{ 'is-active': bookingsFocus === i }"
                :id="`bookings-tab-${i}`"
                :aria-pressed="bookingsFocus === i"
                @click="setBookingsFocus(i)"
                @keydown="onBookingsKeydown($event, i)"
              >
                <span class="plan-bookings__tile-icon" aria-hidden="true" v-html="item.iconSvg" />
                <span class="plan-bookings__tile-title">{{ item.title }}</span>
                <span class="plan-bookings__tile-sub">{{ item.subtitle }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="plan-block plan-block--time" aria-labelledby="lite-time-heading" data-scroll-reveal>
        <div class="plan-block--time__grid">
          <div class="plan-block--time__copy">
            <h2 id="lite-time-heading" class="plan-block__title plan-block__title--time">
              Working time &amp; holidays, visible
            </h2>
            <p class="plan-block__lead plan-block__lead--time">
              Mark when you’re available and when you’re away — clear for clients and bookers, fewer awkward threads.
            </p>
          </div>
          <div class="plan-time">
            <div class="plan-time__tiles" role="group" aria-label="Availability and time off">
              <button
                v-for="(item, i) in timeAvailabilityItems"
                :key="item.key"
                type="button"
                class="plan-time__tile"
                :class="{ 'is-active': timeFocus === i }"
                :id="`time-tab-${i}`"
                :aria-pressed="timeFocus === i"
                @click="setTimeFocus(i)"
                @keydown="onTimeKeydown($event, i)"
              >
                <span class="plan-time__tile-icon" aria-hidden="true" v-html="item.iconSvg" />
                <span class="plan-time__tile-title">{{ item.title }}</span>
                <span class="plan-time__tile-sub">{{ item.subtitle }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="plan-block plan-block--show" aria-labelledby="lite-show-heading" data-scroll-reveal>
        <div class="plan-block--show__wrap">
          <header class="plan-block--show__head">
            <h2 id="lite-show-heading" class="plan-block__title plan-block__title--show">Show the work</h2>
            <p class="plan-block__lead plan-block__lead--show">
              <strong>Polaroids</strong> and gallery tools that put your look front and centre — the presentation agencies
              expect when they scroll fast.
            </p>
          </header>

          <div ref="showWorkBentoViewport" class="plan-show__bento-viewport">
            <div class="plan-show__bento" role="group" aria-label="Polaroids, gallery, and collections">
              <button
                v-for="(item, i) in showWorkMenuItems"
                :key="item.key"
                type="button"
                class="plan-show__bento-card"
                :class="[
                  `plan-show__bento-card--${i}`,
                  { 'is-active': showWorkFocus === i },
                ]"
                :id="`show-work-tab-${i}`"
                :aria-pressed="showWorkFocus === i"
                @click="setShowWorkFocus(i, { syncScroll: true })"
                @keydown="onShowWorkKeydown($event, i)"
              >
              <span class="plan-show__bento-bg" aria-hidden="true">
                <img
                  class="plan-show__bento-img"
                  :src="item.cardImage"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="1000"
                />
              </span>
              <span class="plan-show__bento-scrim" aria-hidden="true" />
              <span class="plan-show__bento-text">
                <span class="plan-show__bento-title">{{ item.shortLabel }}</span>
                <span class="plan-show__bento-teaser">{{ item.cardTeaser }}</span>
              </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="plan-spec" aria-labelledby="lite-spec-heading" data-scroll-reveal>
        <header class="plan-spec__header">
          <p class="plan-spec__eyebrow">Lite plan</p>
          <h2 id="lite-spec-heading" class="plan-spec__title">What you get</h2>
          <p class="plan-spec__lead">
            Straightforward limits for a portfolio that stays organised — ship your site, show the work, and keep bookings
            clear.
          </p>
        </header>

        <ul class="plan-spec__list" role="list">
          <li v-for="item in planSpecItems" :key="item.key" class="plan-spec__item">
            <span class="plan-spec__check" aria-hidden="true" v-html="planSpecCheckIconSvg" />
            <div class="plan-spec__item-body">
              <p class="plan-spec__item-title">{{ item.title }}</p>
              <p class="plan-spec__item-desc">{{ item.desc }}</p>
            </div>
          </li>
        </ul>

        <div class="plan-spec__footnote">
          <p class="plan-spec__footnote-label">Not included on Lite</p>
          <p class="plan-spec__footnote-text">
            Premium templates, website analytics, agent linking, and watermark-free portfolio — see what
            <router-link to="/product/plan-pro" class="plan-spec__inline">Pro</router-link>
            adds.
          </p>
        </div>
      </section>
    </div>

    <section class="plan-lite-cta" aria-label="Lite plan call to action" data-scroll-reveal>
      <div class="plan-lite-cta__inner">
        <router-link to="/signup" class="plan-lite-cta__btn">Join Lite</router-link>
        <router-link to="/product/plan-pro" class="plan-lite-cta__link">Compare with Pro →</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { fetchCountryCode, isEuroLiteRegion } from '../../utils/litePlanPricing.js';
import { initScrollReveal } from '../../utils/scrollReveal.js';
import SiteStoryPreview from '../../components/product/SiteStoryPreview.vue';

export default {
  name: 'PlanLiteView',
  components: { SiteStoryPreview },
  data() {
    return {
      pricingEuro: false,
      bookingsFocus: 0,
      bookingFlowItems: [
        {
          key: 'inbox',
          title: 'One flow',
          subtitle: 'Threads that stay readable when the week gets loud.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
        },
        {
          key: 'calendar',
          title: 'Clear dates',
          subtitle: 'See what’s firm vs what’s still open.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>',
        },
        {
          key: 'set',
          title: 'Set-ready',
          subtitle: 'Fewer last-minute “where are we?” messages.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
        },
      ],
      timeFocus: 0,
      timeAvailabilityItems: [
        {
          key: 'hours',
          title: 'Working hours',
          subtitle: 'Show when you’re reachable — so replies match real life.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
        },
        {
          key: 'away',
          title: 'Holidays & time off',
          subtitle: 'Blackout days and travel, visible without a dozen messages.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
        },
        {
          key: 'bookers',
          title: 'Clear for bookers',
          subtitle: 'Clients see availability at a glance — fewer awkward threads.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>',
        },
      ],
      planSpecCheckIconSvg:
        '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>',
      planSpecItems: [
        {
          key: 'storage',
          title: '8 GB storage',
          desc: 'Space for portfolio assets and media.',
        },
        {
          key: 'collections',
          title: 'Up to 10 collections',
          desc: 'Group sets by client, season, or campaign.',
        },
        {
          key: 'gallery-ai',
          title: '60 Gallery AI requests / month',
          desc: 'Smart help for gallery workflows.',
        },
        {
          key: 'templates',
          title: 'Regular templates',
          desc: 'Curated layouts, ready to publish.',
        },
        {
          key: 'tools',
          title: 'Site, polaroids & availability',
          desc: 'Website creation, polaroid cards, and holidays / time-off tools.',
        },
      ],
      showWorkFocus: 0,
      showWorkMenuItems: [
        {
          key: 'polaroids',
          shortLabel: 'Polaroids',
          cardTeaser: 'Cards that read fast on any screen.',
          cardImage: '/images/plans/show-the-work/1.jpg',
        },
        {
          key: 'gallery',
          shortLabel: 'Gallery',
          cardTeaser: 'Full-bleed layouts, hero shots pinned.',
          cardImage: '/images/plans/show-the-work/2.jpg',
        },
        {
          key: 'collections',
          shortLabel: 'Collections',
          cardTeaser: 'The right book for every casting.',
          cardImage: '/images/plans/show-the-work/3.jpg',
        },
      ],
      showWorkCarouselObserver: null,
      showWorkCarouselResizeHandler: null,
    };
  },
  computed: {
    priceDisplay() {
      return this.pricingEuro ? '€15' : '£12';
    },
  },
  mounted() {
    this.resolvePricingEyebrow();
    this.$nextTick(() => {
      this._showWorkCarouselWasMobile = this.isShowWorkCarouselLayout();
      this.setupShowWorkCarouselObserver();
      this.bindShowWorkCarouselResize();
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this.unbindShowWorkCarouselResize();
    this.teardownShowWorkCarouselObserver();
    this._scrollRevealCleanup?.();
  },
  methods: {
    async resolvePricingEyebrow() {
      const code = await fetchCountryCode();
      this.pricingEuro = isEuroLiteRegion(code);
    },
    setBookingsFocus(index) {
      this.bookingsFocus = Math.max(0, Math.min(index, this.bookingFlowItems.length - 1));
    },
    onBookingsKeydown(e, i) {
      const n = this.bookingFlowItems.length;
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        next = (i + 1) % n;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        next = (i - 1 + n) % n;
      } else if (e.key === 'Home') {
        e.preventDefault();
        next = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        next = n - 1;
      }
      if (next !== null) {
        this.setBookingsFocus(next);
        this.$nextTick(() => {
          document.getElementById(`bookings-tab-${next}`)?.focus();
        });
      }
    },
    setTimeFocus(index) {
      this.timeFocus = Math.max(0, Math.min(index, this.timeAvailabilityItems.length - 1));
    },
    onTimeKeydown(e, i) {
      const n = this.timeAvailabilityItems.length;
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        next = (i + 1) % n;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        next = (i - 1 + n) % n;
      } else if (e.key === 'Home') {
        e.preventDefault();
        next = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        next = n - 1;
      }
      if (next !== null) {
        this.setTimeFocus(next);
        this.$nextTick(() => {
          document.getElementById(`time-tab-${next}`)?.focus();
        });
      }
    },
    isShowWorkCarouselLayout() {
      if (typeof window === 'undefined') return false;
      return window.matchMedia('(max-width: 720px)').matches;
    },
    setShowWorkFocus(index, options = {}) {
      const i = Math.max(0, Math.min(index, this.showWorkMenuItems.length - 1));
      this.showWorkFocus = i;
      if (options.syncScroll) {
        this.$nextTick(() => this.scrollShowWorkCarouselToIndex(i));
      }
    },
    scrollShowWorkCarouselToIndex(index) {
      if (!this.isShowWorkCarouselLayout()) return;
      const root = this.$refs.showWorkBentoViewport;
      const cards = root?.querySelectorAll?.('.plan-show__bento-card');
      const card = cards?.[index];
      if (!root || !card) return;
      const reduceMotion =
        typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      // Scroll only the horizontal strip — never scrollIntoView on the card: iOS Safari will often
      // scroll the *window* too (jumps to this section) when the address bar resize fires resize().
      const cardRect = card.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const rootCenter = rootRect.left + root.clientWidth / 2;
      const delta = cardCenter - rootCenter;
      const maxScroll = Math.max(0, root.scrollWidth - root.clientWidth);
      const nextLeft = Math.max(0, Math.min(maxScroll, root.scrollLeft + delta));
      root.scrollTo({ left: nextLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    },
    setupShowWorkCarouselObserver() {
      this.teardownShowWorkCarouselObserver();
      if (!this.isShowWorkCarouselLayout()) return;
      const root = this.$refs.showWorkBentoViewport;
      if (!root || typeof IntersectionObserver === 'undefined') return;
      const cards = root.querySelectorAll('.plan-show__bento-card');
      if (!cards.length) return;
      this.showWorkCarouselObserver = new IntersectionObserver(
        (entries) => {
          const best = entries
            .filter((e) => e.isIntersecting && e.intersectionRatio >= 0.51)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!best?.target) return;
          const idx = [...cards].indexOf(best.target);
          if (idx >= 0 && idx !== this.showWorkFocus) {
            this.setShowWorkFocus(idx);
          }
        },
        { root, rootMargin: '0px', threshold: [0.45, 0.55, 0.65, 0.75] }
      );
      cards.forEach((c) => this.showWorkCarouselObserver.observe(c));
    },
    teardownShowWorkCarouselObserver() {
      if (this.showWorkCarouselObserver) {
        this.showWorkCarouselObserver.disconnect();
        this.showWorkCarouselObserver = null;
      }
    },
    bindShowWorkCarouselResize() {
      this.showWorkCarouselResizeHandler = () => {
        const isMobile = this.isShowWorkCarouselLayout();
        // iOS Safari fires resize when the URL bar shows/hides — that is NOT a layout breakpoint change.
        // Re-running observer + horizontal scroll on every resize caused scrollIntoView to yank the page.
        if (isMobile === this._showWorkCarouselWasMobile) {
          return;
        }
        this._showWorkCarouselWasMobile = isMobile;
        this.teardownShowWorkCarouselObserver();
        if (isMobile) {
          this.setupShowWorkCarouselObserver();
          this.$nextTick(() => this.scrollShowWorkCarouselToIndex(this.showWorkFocus));
        }
      };
      window.addEventListener('resize', this.showWorkCarouselResizeHandler);
    },
    unbindShowWorkCarouselResize() {
      if (this.showWorkCarouselResizeHandler) {
        window.removeEventListener('resize', this.showWorkCarouselResizeHandler);
        this.showWorkCarouselResizeHandler = null;
      }
    },
    onShowWorkKeydown(e, i) {
      const n = this.showWorkMenuItems.length;
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        next = (i + 1) % n;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        next = (i - 1 + n) % n;
      } else if (e.key === 'Home') {
        e.preventDefault();
        next = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        next = n - 1;
      }
      if (next !== null) {
        this.setShowWorkFocus(next, { syncScroll: true });
        this.$nextTick(() => {
          document.getElementById(`show-work-tab-${next}`)?.focus();
        });
      }
    },
  },
};
</script>

<style scoped>
.plan-lite-page {
  min-height: 100%;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  background: #000000;
}

.plan-lite-hero {
  position: relative;
  isolation: isolate;
  min-height: min(72vh, 640px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + 5.75rem) clamp(1.25rem, 4vw, 3rem)
    calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  overflow: visible;
  background: #000000;
}

/* Behind all hero content; sized to the section, not the img column */
.plan-lite-hero__glow {
  position: absolute;
  z-index: 0;
  pointer-events: none;
  /* Wider band so the haze fills more space (volume, not brighter core) */
  top: -8%;
  right: -5%;
  bottom: -8%;
  left: 28%;
  /* Feather bottom edge so it doesn’t read as a straight cut at section boundary */
  -webkit-mask-image: linear-gradient(
    to bottom,
    #000 0%,
    #000 58%,
    rgba(0, 0, 0, 0.55) 78%,
    rgba(0, 0, 0, 0.18) 91%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    #000 0%,
    #000 58%,
    rgba(0, 0, 0, 0.55) 78%,
    rgba(0, 0, 0, 0.18) 91%,
    transparent 100%
  );
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  background:
    /* Very wide, soft fill */
    radial-gradient(
      ellipse 145% 130% at 84% 46%,
      rgba(88, 98, 118, 0.09) 0%,
      rgba(55, 62, 76, 0.04) 45%,
      transparent 72%
    ),
    radial-gradient(
      ellipse 115% 105% at 80% 44%,
      rgba(145, 156, 178, 0.26) 0%,
      rgba(105, 116, 138, 0.12) 42%,
      transparent 78%
    ),
    radial-gradient(
      ellipse 135% 100% at 88% 48%,
      rgba(78, 88, 108, 0.16) 0%,
      rgba(48, 54, 66, 0.07) 55%,
      rgba(20, 22, 28, 0.03) 78%,
      transparent 96%
    );
}

.plan-lite-hero__inner {
  position: relative;
  z-index: 1;
  max-width: min(72rem, 100%);
  width: 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
  align-items: center;
  text-align: left;
  overflow: visible;
}

.plan-lite-hero__copy {
  min-width: 0;
}

.plan-lite-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.125rem, 0.55vw + 0.95rem, 1.375rem);
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.55);
  margin: 0 0 1.125rem;
}

.plan-lite-hero__eyebrow-text {
  color: rgba(255, 255, 255, 0.55);
}

.plan-lite-hero__eyebrow-price {
  font-size: 1.12em;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  text-shadow: 0 0 32px rgba(180, 195, 230, 0.35);
}

.plan-lite-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.75rem, 5vw + 1rem, 4rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #ffffff;
  margin: 0 0 1.35rem;
  max-width: 18ch;
}

.plan-lite-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.125rem, 1.1vw + 0.95rem, 1.3125rem);
  font-weight: 400;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.78);
  margin: 0;
  max-width: 42rem;
}

.plan-lite-hero__legal {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 0.25vw + 0.95rem, 1.0625rem);
  line-height: 1.52;
  color: rgba(255, 255, 255, 0.55);
  margin: 1.125rem 0 0;
  max-width: 42rem;
}

.plan-lite-hero__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2.125rem;
  min-height: 3.25rem;
  padding: 0 2rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  color: #0a0a0a;
  background: #ffffff;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.plan-lite-hero__cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

.plan-lite-hero__media {
  position: relative;
  min-width: 0;
  width: 100%;
  overflow: visible;
}

.plan-lite-hero__photo {
  position: relative;
  z-index: 1;
  min-width: 0;
  width: 100%;
  max-width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  perspective: 1400px;
  transform-style: preserve-3d;
}

.plan-lite-hero__img {
  position: relative;
  display: block;
  width: auto;
  max-width: min(720px, 100%);
  height: auto;
  object-fit: contain;
  object-position: center right;
  transform-origin: 72% 50%;
  animation: plan-lite-hero-img-reveal 26s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes plan-lite-hero-img-reveal {
  0% {
    filter: brightness(0.60);
    transform: rotateY(-9deg);
  }
  100% {
    filter: brightness(1);
    transform: rotateY(0deg);
  }
}

@keyframes plan-lite-hero-img-reveal-desktop {
  0% {
    filter: brightness(0.60);
    transform: rotateY(-12deg);
  }
  100% {
    filter: brightness(1);
    transform: rotateY(0deg);
  }
}

@media (min-width: 901px) {
  /* Без вертикального центрування секції — інакше translateY на тексті майже не видно */
  .plan-lite-hero {
    align-items: flex-start;
  }

  /* Один рядок сітки: текст лишається зліва як раніше, фото зверху по z-index і може заходити під текст */
  .plan-lite-hero__inner {
    max-width: min(72rem, 100%);
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    gap: 0;
    align-items: start;
    isolation: isolate;
    overflow: visible;
  }

  .plan-lite-hero__copy {
    grid-column: 1;
    grid-row: 1;
    position: relative;
    z-index: 2;
    max-width: min(44rem, 72%);
    padding-right: 0.5rem;
    align-self: start;
    justify-self: start;
    transform: translateY(9.25rem);
  }

  .plan-lite-hero__title {
    font-size: clamp(3.1rem, 5.5vw + 1rem, 4.65rem);
    max-width: 28ch;
  }

  .plan-lite-hero__lead,
  .plan-lite-hero__legal {
    max-width: min(52rem, 100%);
  }

  .plan-lite-hero__media {
    grid-column: 1;
    grid-row: 1;
    z-index: 1;
    /* Той самий розмір (80%), зсув праворуч без стиснення */
    width: min(1180px, 80%);
    max-width: 100%;
    min-width: 0;
    justify-self: end;
    align-self: center;
    margin-left: auto;
    margin-right: -12rem;
    transform: translateX(8rem);
    pointer-events: none;
  }

  .plan-lite-hero__img {
    animation-name: plan-lite-hero-img-reveal-desktop;
    width: 100%;
    max-width: 100%;
    height: auto;
    object-position: 100% 50%;
    clip-path: inset(0 0 15% 5%);
  }
}

@media (max-width: 900px) {
  .plan-lite-hero {
    overflow-x: clip;
  }

  .plan-lite-hero__inner {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .plan-lite-hero__photo {
    justify-content: center;
  }

  /* Stack: halo behind the lower (image) block — no horizontal bleed (avoids page scroll) */
  .plan-lite-hero__glow {
    left: 0;
    right: 0;
    top: 22%;
    bottom: -10%;
    -webkit-mask-image: linear-gradient(
      to bottom,
      #000 0%,
      #000 52%,
      rgba(0, 0, 0, 0.5) 74%,
      rgba(0, 0, 0, 0.15) 88%,
      transparent 100%
    );
    mask-image: linear-gradient(
      to bottom,
      #000 0%,
      #000 52%,
      rgba(0, 0, 0, 0.5) 74%,
      rgba(0, 0, 0, 0.15) 88%,
      transparent 100%
    );
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    background:
      radial-gradient(
        ellipse 140% 120% at 50% 54%,
        rgba(88, 98, 118, 0.08) 0%,
        rgba(55, 62, 76, 0.04) 48%,
        transparent 76%
      ),
      radial-gradient(
        ellipse 120% 100% at 50% 56%,
        rgba(145, 156, 178, 0.22) 0%,
        rgba(105, 116, 138, 0.1) 46%,
        transparent 80%
      ),
      radial-gradient(
        ellipse 130% 110% at 52% 58%,
        rgba(78, 88, 108, 0.14) 0%,
        rgba(48, 54, 66, 0.06) 58%,
        transparent 96%
      );
  }

  .plan-lite-hero__img {
    max-width: min(600px, 100%);
    width: 100%;
    margin: 0 auto;
    transform-origin: 50% 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plan-lite-hero__img {
    animation: none;
    filter: none;
    transform: none;
  }

  .plan-lite-hero__cta:hover {
    transform: none;
  }
}

@media (min-width: 901px) and (prefers-reduced-motion: reduce) {
  .plan-lite-hero__copy {
    transform: none;
  }

  .plan-lite-hero__media {
    transform: none;
  }
}

.plan-lite-main {
  padding: 0 1.5rem 3rem;
  background: linear-gradient(180deg, #000000 0%, #07070c 35%, #000000 100%);
}

.plan-block {
  max-width: 42rem;
  margin: 0 auto 2.75rem;
}

.plan-block__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.25rem, 2.6vw, 1.5rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 0.75rem;
}

.plan-block__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}

.plan-block__lead strong {
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.plan-block--bookings,
.plan-block--time {
  max-width: min(72rem, 100%);
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 3rem;
}

.plan-block--show {
  max-width: min(72rem, 100%);
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 3rem;
}

.plan-block--bookings__grid,
.plan-block--time__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.75rem, 4vw, 2.75rem);
  align-items: start;
}

@media (min-width: 900px) {
  .plan-block--bookings__grid,
  .plan-block--time__grid {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    gap: clamp(2rem, 5vw, 3.5rem);
    align-items: stretch;
  }
}

.plan-block__title--bookings,
.plan-block__title--time,
.plan-block__title--show {
  font-size: clamp(1.75rem, 4vw + 0.5rem, 2.35rem);
  line-height: 1.15;
  margin: 0 0 1rem;
}

.plan-block__lead--bookings,
.plan-block__lead--time,
.plan-block__lead--show {
  max-width: 36rem;
}

.plan-block--show__wrap {
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 4vw, 2.75rem);
}

.plan-block--show__head {
  text-align: center;
  max-width: 42rem;
  margin-left: auto;
  margin-right: auto;
}

.plan-block--show .plan-block__title--show {
  font-size: clamp(1.85rem, 4.5vw + 0.5rem, 2.5rem);
  letter-spacing: -0.03em;
  margin: 0 0 0.85rem;
}

.plan-block--show .plan-block__lead--show {
  margin: 0 auto;
  max-width: 38rem;
  color: rgba(255, 255, 255, 0.68);
}

.plan-bookings,
.plan-time {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-width: 0;
}

.plan-bookings__tiles,
.plan-time__tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.65rem;
}

@media (max-width: 640px) {
  .plan-bookings__tiles,
  .plan-time__tiles {
    grid-template-columns: 1fr;
  }
}

.plan-bookings__tile,
.plan-time__tile {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  text-align: left;
  padding: 1rem 1rem 1.1rem;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  color: rgba(255, 255, 255, 0.88);
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  transition:
    border-color 0.22s ease,
    background 0.22s ease,
    transform 0.2s ease,
    box-shadow 0.22s ease;
}

.plan-bookings__tile:hover,
.plan-time__tile:hover {
  border-color: rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  transform: translateY(-2px);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
}

.plan-bookings__tile.is-active,
.plan-time__tile.is-active {
  border-color: rgba(180, 195, 230, 0.45);
  background: radial-gradient(120% 120% at 0% 0%, rgba(145, 156, 178, 0.14) 0%, rgba(255, 255, 255, 0.04) 55%);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.06),
    0 16px 48px rgba(0, 0, 0, 0.35);
}

.plan-bookings__tile:focus,
.plan-time__tile:focus {
  outline: none;
}

.plan-bookings__tile:focus-visible,
.plan-time__tile:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.55);
  outline-offset: 3px;
}

.plan-bookings__tile-icon,
.plan-time__tile-icon {
  display: flex;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 0.15rem;
}

.plan-bookings__tile.is-active .plan-bookings__tile-icon,
.plan-time__tile.is-active .plan-time__tile-icon {
  color: rgba(255, 255, 255, 0.95);
}

.plan-bookings__tile-title,
.plan-time__tile-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.plan-bookings__tile-sub,
.plan-time__tile-sub {
  font-size: 0.875rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.62);
}

@media (prefers-reduced-motion: reduce) {
  .plan-bookings__tile,
  .plan-time__tile {
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .plan-bookings__tile:hover,
  .plan-time__tile:hover {
    transform: none;
  }
}

.plan-show__bento-viewport {
  width: 100%;
  min-width: 0;
}

.plan-show__bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.65rem, 2vw, 1rem);
  align-items: end;
  width: 100%;
}

.plan-show__bento-card {
  position: relative;
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 0;
  border: none;
  border-radius: clamp(1.25rem, 3vw, 1.75rem);
  overflow: hidden;
  cursor: pointer;
  text-align: left;
  background: #0a0a0c;
  color: #ffffff;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.plan-show__bento-card--0,
.plan-show__bento-card--2 {
  height: clamp(340px, 38vw, 480px);
}

.plan-show__bento-card--1 {
  height: clamp(440px, 48vw, 580px);
}

.plan-show__bento-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.55);
}

.plan-show__bento-card.is-active {
  box-shadow:
    0 0 0 2px rgba(180, 195, 230, 0.65),
    0 22px 56px rgba(0, 0, 0, 0.5);
}

.plan-show__bento-card:focus {
  outline: none;
}

.plan-show__bento-card:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.75);
  outline-offset: 3px;
}

.plan-show__bento-bg {
  position: absolute;
  inset: 0;
  display: block;
}

.plan-show__bento-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1);
  transition: transform 0.45s ease;
}

.plan-show__bento-card:hover .plan-show__bento-img {
  transform: scale(1.06);
}

.plan-show__bento-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.15) 35%,
    rgba(0, 0, 0, 0.55) 100%
  );
  pointer-events: none;
}

.plan-show__bento-text {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  padding: clamp(1rem, 3vw, 1.35rem);
  pointer-events: none;
}

.plan-show__bento-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1rem, 2.2vw, 1.2rem);
  letter-spacing: -0.02em;
  line-height: 1.2;
  text-shadow: 0 2px 16px rgba(0, 0, 0, 0.45);
}

.plan-show__bento-teaser {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.78rem, 1.6vw, 0.875rem);
  line-height: 1.4;
  max-width: 12rem;
  color: rgba(255, 255, 255, 0.82);
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.5);
}

@media (max-width: 720px) {
  .plan-show__bento-viewport {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-snap-stop: always;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    touch-action: pan-x;
    overscroll-behavior-x: contain;
    overscroll-behavior-y: contain;
    padding-inline: max(1rem, env(safe-area-inset-left, 0px));
    scroll-padding-inline: max(1rem, env(safe-area-inset-left, 0px));
  }

  .plan-show__bento-viewport::-webkit-scrollbar {
    display: none;
  }

  .plan-show__bento {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    gap: 0.75rem;
    width: max-content;
    align-items: stretch;
  }

  .plan-show__bento-card--0,
  .plan-show__bento-card--1,
  .plan-show__bento-card--2 {
    flex: 0 0 min(18rem, 82vw);
    width: min(18rem, 82vw);
    max-width: none;
    scroll-snap-align: center;
    scroll-snap-stop: always;
    height: auto;
    aspect-ratio: 2 / 3;
    min-height: 22.5rem;
  }

  .plan-show__bento-card:hover {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plan-show__bento-card,
  .plan-show__bento-img {
    transition: none;
  }

  .plan-show__bento-card:hover {
    transform: translateY(0);
  }

  .plan-show__bento-card:hover .plan-show__bento-img {
    transform: none;
  }
}

.plan-spec {
  max-width: min(40rem, 100%);
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 2rem) clamp(1.25rem, 3vw, 1.75rem);
  border-radius: 1.25rem;
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 20px 48px rgba(0, 0, 0, 0.35);
}

.plan-spec__header {
  text-align: center;
  margin-bottom: clamp(1.35rem, 3vw, 1.75rem);
  padding-bottom: clamp(1.1rem, 2.5vw, 1.35rem);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.plan-spec__eyebrow {
  margin: 0 0 0.5rem;
  font-family: 'Raleway', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(180, 195, 230, 0.75);
}

.plan-spec__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.5rem, 3.5vw + 0.5rem, 1.85rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #ffffff;
  margin: 0 0 0.65rem;
}

.plan-spec__lead {
  margin: 0 auto;
  max-width: 32rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.98rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.66);
}

.plan-spec__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.plan-spec__item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  padding: 0.95rem 1rem;
  border-radius: 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(0, 0, 0, 0.22);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.plan-spec__item:hover {
  border-color: rgba(255, 255, 255, 0.12);
  background: rgba(0, 0, 0, 0.3);
}

.plan-spec__check {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-top: 0.05rem;
  border-radius: 999px;
  color: rgba(145, 200, 160, 0.95);
  background: rgba(90, 140, 110, 0.2);
  border: 1px solid rgba(120, 180, 150, 0.25);
}

.plan-spec__check :deep(svg) {
  display: block;
}

.plan-spec__item-body {
  min-width: 0;
  flex: 1;
}

.plan-spec__item-title {
  margin: 0 0 0.25rem;
  font-family: 'Raleway', sans-serif;
  font-size: 1.02rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.3;
  color: rgba(255, 255, 255, 0.96);
}

.plan-spec__item-desc {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.62);
}

.plan-spec__footnote {
  margin-top: clamp(1.25rem, 3vw, 1.5rem);
  padding: 1rem 1.1rem;
  border-radius: 0.85rem;
  border: 1px dashed rgba(255, 255, 255, 0.14);
  background: rgba(0, 0, 0, 0.18);
}

.plan-spec__footnote-label {
  margin: 0 0 0.4rem;
  font-family: 'Raleway', sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.plan-spec__footnote-text {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.58);
}

.plan-spec__inline {
  color: rgba(180, 195, 255, 0.98);
  text-decoration: none;
  font-weight: 600;
  border-bottom: 1px solid rgba(167, 180, 255, 0.4);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.plan-spec__inline:hover {
  color: #e0e7ff;
  border-bottom-color: rgba(224, 231, 255, 0.65);
}

.plan-lite-cta {
  padding: 2.5rem 1.5rem calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  background: #000000;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.plan-lite-cta__inner {
  max-width: 40rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.plan-lite-cta__btn {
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

.plan-lite-cta__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

.plan-lite-cta__link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 0.1em;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.plan-lite-cta__link:hover {
  color: #ffffff;
  border-bottom-color: rgba(255, 255, 255, 0.45);
}

@media (prefers-reduced-motion: reduce) {
  .plan-lite-cta__btn:hover {
    transform: none;
  }
}
</style>
