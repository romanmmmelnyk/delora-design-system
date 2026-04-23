<template>
  <div class="page page--model-card">
    <section
      ref="scrollStage"
      class="model-card-scroll-stage"
      aria-label="Model Card hero"
    >
      <div
        class="model-card-scroll-sticky"
        :class="pinHeroClass"
        :style="heroStickyStyle"
      >
        <div class="model-card-morph-wrap">
          <div
            class="model-card-hero-overlay"
            :style="heroOverlayCaptionStyle"
            :aria-hidden="!showHeroOverlayTitle"
          >
            <h1
              v-if="showHeroOverlayTitle"
              id="model-card-hero-title"
              class="model-card-hero-overlay__title"
            >
              Your portfolio starts with your profile
            </h1>
          </div>
          <div class="model-card-trio" :style="trioStyle">
            <!-- Side cards: same structure, appear in final segment of scroll -->
            <article
              class="model-card-side model-card-side--left"
              :style="sideCardShellStyle('left')"
            >
              <div class="model-card-side__frame" :style="sideCardFrameStyle">
                <img
                  class="model-card-side__img"
                  :src="cards.left.src"
                  alt=""
                  :style="{ objectPosition: cards.left.objectPosition }"
                  decoding="async"
                />
                <div class="model-card-side__meta" :style="cardMetaStyle">
                  <p class="model-card-side__name">{{ cards.left.name }}</p>
                  <p class="model-card-side__loc">{{ cards.left.location }}</p>
                </div>
              </div>
            </article>

            <div class="model-card-morph model-card-morph--center" :style="morphStyle">
              <div class="model-card-morph__inner">
                <img
                  class="model-card-morph__img"
                  :src="cards.center.src"
                  alt=""
                  width="5184"
                  height="3456"
                  decoding="async"
                  :style="{ objectPosition: cards.center.objectPosition }"
                />
                <div class="model-card-morph__meta" :style="cardMetaStyle">
                  <p class="model-card-morph__name">{{ cards.center.name }}</p>
                  <p class="model-card-morph__loc">{{ cards.center.location }}</p>
                </div>
              </div>
            </div>

            <article
              class="model-card-side model-card-side--right"
              :style="sideCardShellStyle('right')"
            >
              <div class="model-card-side__frame" :style="sideCardFrameStyle">
                <img
                  class="model-card-side__img"
                  :src="cards.right.src"
                  alt=""
                  :style="{ objectPosition: cards.right.objectPosition }"
                  decoding="async"
                />
                <div class="model-card-side__meta" :style="cardMetaStyle">
                  <p class="model-card-side__name">{{ cards.right.name }}</p>
                  <p class="model-card-side__loc">{{ cards.right.location }}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Static intro — always sits below the hero strip, not part of scroll-stage animation -->
    <section class="model-card-lede" aria-labelledby="model-card-lede-heading" data-scroll-reveal>
      <h2 id="model-card-lede-heading" class="model-card-lede__title">Model Card</h2>
      <p class="model-card-lede__subtitle">
        Your professional identity in one place — for your site, castings, and everyone who needs the
        essentials, without the noise.
      </p>
    </section>

    <main class="page__main model-card-main">
      <div class="model-card-content">
        <section class="model-card-block model-card-block--intro" aria-labelledby="model-card-overview-heading" data-scroll-reveal>
          <div class="model-card-overview-layout">
            <div class="model-card-overview-copy">
              <p class="model-card-eyebrow model-card-eyebrow--overview">Overview</p>
              <h2 id="model-card-overview-heading" class="model-card-section-title">What Model Card is</h2>
              <p class="model-card-prose model-card-prose--lead">
                Think of it as one clear profile for Delora—easy for bookers and agencies to read, without
                turning into a copy of every social app.
              </p>
              <ul class="model-card-overview-list">
                <li>Your <strong>display name</strong> and a short line about who you are</li>
                <li><strong>Where you are based</strong> (city, country, travel notes when you add them)</li>
                <li>
                  <strong>How to reach you</strong>—email or phone only when you want them shown, under your
                  visibility rules
                </li>
                <li>
                  <strong>Public social links</strong> you choose (for example Instagram or TikTok), in one
                  tidy list
                </li>
              </ul>
            </div>
            <div
              class="model-card-overview-device"
              role="region"
              aria-label="Example of the Model Card in the dashboard on a phone"
            >
              <DashboardMobileModelCard
                :avatar-src="overviewPreview.avatarSrc"
                :display-name="overviewPreview.displayName"
                :location-line="overviewPreview.locationLine"
                :profile-completion="overviewPreview.profileCompletion"
                :social-count="overviewPreview.socialCount"
                :measurement-count="overviewPreview.measurementCount"
                :verified="overviewPreview.verified"
                @settings="noop"
                @avatar="noop"
                @metric="noop"
              />
            </div>
          </div>
        </section>

        <section class="model-card-block" aria-labelledby="model-card-fields-heading" data-scroll-reveal>
          <p class="model-card-eyebrow">Dashboard</p>
          <h2 id="model-card-fields-heading" class="model-card-section-title">What you set in the dashboard</h2>
          <p class="model-card-prose model-card-prose--sub">
            These fields power your Model Card and downstream surfaces. Exact labels may match the product UI.
          </p>

          <h3 class="model-card-sr-only">Core Model Card fields and why they matter</h3>
          <div class="model-card-field-grid" role="list">
            <article
              v-for="row in coreFields"
              :key="row.area"
              class="model-card-field-card"
              role="listitem"
            >
              <p class="model-card-field-card__area">{{ row.area }}</p>
              <p class="model-card-field-card__label">Typical fields</p>
              <p class="model-card-field-card__fields">{{ row.fields }}</p>
              <p class="model-card-field-card__label">Purpose</p>
              <p class="model-card-field-card__purpose">{{ row.purpose }}</p>
            </article>
          </div>
        </section>

        <section class="model-card-block" aria-labelledby="model-card-related-heading" data-scroll-reveal>
          <p class="model-card-eyebrow">Delora</p>
          <h2 id="model-card-related-heading" class="model-card-section-title">How this connects to the rest of Delora</h2>
          <p class="model-card-prose model-card-prose--sub">
            Model Card is the profile layer. Other product areas build on it — use these hubs to go deeper
            when those pages are live.
          </p>
          <ul class="model-card-hub-list">
            <li v-for="hub in relatedHubs" :key="hub.to">
              <router-link :to="hub.to" class="model-card-hub-tile">
                <span class="model-card-hub-tile__title">{{ hub.title }}</span>
                <span class="model-card-hub-tile__desc">{{ hub.description }}</span>
                <span class="model-card-hub-tile__chevron" aria-hidden="true">›</span>
              </router-link>
            </li>
          </ul>
        </section>

        <section class="model-card-block" aria-labelledby="model-card-trust-heading" data-scroll-reveal>
          <div class="model-card-trust-panel">
            <h2 id="model-card-trust-heading" class="model-card-section-title model-card-section-title--panel">Data and control</h2>
            <p class="model-card-prose model-card-prose--panel">
              You choose what is public versus reserved for verified flows. For how we process personal data,
              see the privacy policy shipped with your deployment (legal hub).
            </p>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import DashboardMobileModelCard from '../../app-components/DashboardMobileModelCard.vue';
import { initScrollReveal } from '../../utils/scrollReveal.js';

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Demo profiles — swap `src` when you add more assets under public/images/product/portfolio/ */
const PROFILE_CARDS = {
  left: {
    name: 'Sofia Keller',
    location: 'Berlin, Germany',
    src: '/images/product/portfolio/model-sofia.webp',
    objectPosition: 'center 28%',
  },
  center: {
    name: 'Ali Hassan',
    location: 'London, United Kingdom',
    src: '/images/product/portfolio/model-ali.webp',
    objectPosition: 'bottom center',
  },
  right: {
    name: 'Lisa Morgan',
    location: 'Amsterdam, Netherlands',
    src: '/images/product/portfolio/model-lisa.webp',
    objectPosition: 'center 30%',
  },
};

const CORE_MODEL_CARD_FIELDS = [
  {
    area: 'Identity',
    fields: 'Display name, profile URL slug',
    purpose: 'Consistent naming on your public site and shared links.',
  },
  {
    area: 'Contact',
    fields: 'Phone, email (with visibility rules)',
    purpose: 'Reachable when you want to be — often gated behind bookings or agent access.',
  },
  {
    area: 'About',
    fields: 'Short bio, optional tagline; bio assistant / generator where available',
    purpose: 'Clear positioning for castings and clients without generic filler.',
  },
  {
    area: 'Location',
    fields: 'City, country; travel or base notes as offered',
    purpose: 'Helps matching and logistics without over-sharing.',
  },
  {
    area: 'Measurements',
    fields: 'Height, sizes, and other stats you choose to keep on file (often cm/in)',
    purpose: 'Helps castings and clients match you accurately without repeated back-and-forth.',
  },
  {
    area: 'Social',
    fields: 'Instagram, TikTok, and other public links you add',
    purpose: 'One place to list professional presences you want to promote.',
  },
];

const RELATED_HUBS = [
  {
    to: '/product/measurements',
    title: 'Measurements',
    description: 'Body map, units, and notes that stay aligned with your Model Card.',
  },
  {
    to: '/gallery',
    title: 'Gallery',
    description: 'Imagery and categories that your site and PDFs can draw from.',
  },
  {
    to: '/product',
    title: 'Product overview',
    description: 'Website, bookings, analytics, and more as we publish each area.',
  },
  {
    to: '/agents',
    title: 'Agents',
    description: 'How agencies and teams relate to profiles and access.',
  },
  {
    to: '/pricing',
    title: 'Pricing',
    description: 'Plans that may unlock profile depth, site features, or booking tools.',
  },
];

export default {
  name: 'ModelCardView',
  components: {
    DashboardMobileModelCard,
  },
  data() {
    return {
      cards: PROFILE_CARDS,
      coreFields: CORE_MODEL_CARD_FIELDS,
      relatedHubs: RELATED_HUBS,
      /** Demo data for the dashboard-style preview in Overview (separate from hero trio). */
      overviewPreview: {
        avatarSrc: '/images/product/portfolio/model-jennie.webp',
        displayName: 'Jennie Okonkwo',
        locationLine: 'Paris, France',
        profileCompletion: 72,
        socialCount: 2,
        measurementCount: 1,
        verified: true,
      },
      progress: 0,
      rafId: null,
      winW: 1024,
      winH: 800,
      prefersReducedMotion: false,
      /** before | fixed | after — same pattern as ProductView; sticky breaks under html/body overflow-x:hidden */
      heroPinMode: 'before',
    };
  },
  computed: {
    /** Raw scroll progress through the hero stage */
    t() {
      if (this.prefersReducedMotion) return 0;
      return Math.min(1, Math.max(0, this.progress));
    },
    /** Center morph — unchanged overall length; sides now overlap this phase */
    pCenter() {
      if (this.prefersReducedMotion) return 0;
      return Math.min(1, this.t / 0.82);
    },
    /** Side cards: start ~halfway through hero scroll so they appear while center is still morphing */
    sideT() {
      if (this.prefersReducedMotion) return 0;
      return Math.max(0, Math.min(1, (this.t - 0.5) / 0.28));
    },
    /** Labels shortly after sides begin */
    metaOpacity() {
      if (this.prefersReducedMotion) return 0;
      return Math.max(0, Math.min(1, (this.t - 0.58) / 0.2));
    },
    finalCenterW() {
      return Math.min(340, this.winW * 0.88);
    },
    finalCenterH() {
      return this.finalCenterW * 1.72;
    },
    /** Side cards ~92% of center width for hierarchy */
    finalSideW() {
      return this.finalCenterW * 0.92;
    },
    finalSideH() {
      return this.finalSideW * 1.72;
    },
    morphStyle() {
      const p = this.pCenter;
      const w0 = this.winW;
      const h0 = Math.min(this.winH * 0.94, 1020);
      const w1 = this.finalCenterW;
      const h1 = this.finalCenterH;
      const w = lerp(w0, w1, p);
      const h = lerp(h0, h1, p);
      const br = lerp(0, 28, p);
      const bw = lerp(0, 2, p);
      return {
        width: `${Math.min(w, w0)}px`,
        height: `${h}px`,
        borderRadius: `${br}px`,
        borderWidth: `${bw}px`,
        borderStyle: bw > 0.01 ? 'solid' : 'none',
        borderColor: '#ffffff',
        boxSizing: 'border-box',
        maxWidth: '100%',
      };
    },
    sideCardFrameStyle() {
      const st = this.sideT;
      const w = lerp(0, this.finalSideW, st);
      const h = lerp(0, this.finalSideH, st);
      const br = lerp(0, 28, st);
      const bw = lerp(0, 2, st);
      return {
        width: `${w}px`,
        height: `${h}px`,
        borderRadius: `${br}px`,
        borderWidth: `${bw}px`,
        borderStyle: bw > 0.01 ? 'solid' : 'none',
        borderColor: '#ffffff',
        boxSizing: 'border-box',
      };
    },
    cardMetaStyle() {
      return {
        opacity: this.metaOpacity,
      };
    },
    /** Large headline on the image (right); fades in first ~14% of scroll */
    heroOverlayCaptionStyle() {
      if (this.prefersReducedMotion) {
        return { opacity: 0, visibility: 'hidden' };
      }
      const p = this.t;
      const fadeEnd = 0.14;
      const u = p >= fadeEnd ? 1 : p / fadeEnd;
      const opacity = p >= fadeEnd ? 0 : 1 - u;
      const isMobile = this.winW <= 720;
      let transform;
      if (isMobile) {
        const driftY = Math.min(56, this.winH * 0.1);
        transform = `translateY(${u * driftY}px)`;
      } else {
        const driftPx = Math.min(44, this.winW * 0.09);
        transform = `translateX(${-u * driftPx}px)`;
      }
      return {
        opacity,
        visibility: opacity < 0.02 ? 'hidden' : 'visible',
        transform,
        willChange: u > 0 && u < 1 ? 'transform, opacity' : undefined,
      };
    },
    showHeroOverlayTitle() {
      if (this.prefersReducedMotion) return false;
      return this.t < 0.14;
    },
    /** Top inset only after scroll starts — full-bleed at t≈0 so content doesn’t sit under the nav bar with a padded strip */
    heroStickyStyle() {
      if (this.prefersReducedMotion) {
        return { paddingTop: '0' };
      }
      const padMax = Math.min(76, Math.max(52, this.winH * 0.055));
      const p = this.t;
      const start = 0.1;
      const end = 0.42;
      let u = 0;
      if (p > start) {
        u = Math.min(1, (p - start) / (end - start));
      }
      return {
        paddingTop: `${u * padMax}px`,
      };
    },
    /** No gap / no max-width cap while only the center card is full-bleed — avoids black body showing at the sides */
    trioStyle() {
      const st = this.sideT;
      const solo = st < 0.02;
      const gapPx = solo ? 0 : lerp(0, Math.min(16, this.winW * 0.02), Math.min(1, (st - 0.02) / 0.98));
      const padH = solo ? 0 : Math.min(16, this.winW * 0.02);
      return {
        gap: `${gapPx}px`,
        maxWidth: solo ? 'none' : '1200px',
        paddingLeft: `${padH}px`,
        paddingRight: `${padH}px`,
      };
    },
    pinHeroClass() {
      if (this.prefersReducedMotion) return '';
      return `model-card-scroll-sticky--pin-${this.heroPinMode}`;
    },
  },
  methods: {
    sideCardShellStyle(side) {
      const st = this.sideT;
      const shift = st < 0.02 ? 0 : lerp(12, 0, st);
      const x = side === 'left' ? -shift : shift;
      return {
        transform: `translateX(${x}px)`,
        opacity: st,
        pointerEvents: st < 0.05 ? 'none' : undefined,
        maxWidth: st < 0.02 ? '0' : undefined,
        overflow: 'hidden',
      };
    },
    onResize() {
      this.winW = window.innerWidth;
      this.winH = window.innerHeight;
      this.updateProgress();
    },
    onScroll() {
      if (this.prefersReducedMotion) return;
      if (this.rafId != null) return;
      this.rafId = requestAnimationFrame(() => {
        this.rafId = null;
        this.updateProgress();
      });
    },
    updateProgress() {
      const el = this.$refs.scrollStage;
      if (!el) return;
      const viewport = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - viewport;
      if (total <= 0) {
        this.progress = 0;
        if (!this.prefersReducedMotion && this.heroPinMode !== 'before') {
          this.heroPinMode = 'before';
        }
        return;
      }
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      this.progress = scrolled / total;

      if (!this.prefersReducedMotion) {
        const eps = 1;
        let nextMode = 'before';
        if (rect.bottom <= viewport + eps) {
          nextMode = 'after';
        } else if (rect.top < 0) {
          nextMode = 'fixed';
        }
        if (this.heroPinMode !== nextMode) {
          this.heroPinMode = nextMode;
        }
      }
    },
    noop() {},
  },
  mounted() {
    this.winW = window.innerWidth;
    this.winH = window.innerHeight;
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize);
    this.updateProgress();
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);
    if (this.rafId != null) cancelAnimationFrame(this.rafId);
  },
};
</script>

<style scoped>
.model-card-scroll-stage {
  height: 175vh;
  position: relative;
}

.model-card-scroll-sticky {
  position: relative;
  /*
   * Match ProductView hero pin: fixed height = viewport so pin-fixed (top:0) and
   * pin-after (bottom:0 of scroll stage) paint the same frame. If height followed
   * content only, after mode bottom-aligns a shorter box and the trio jumps down.
   */
  min-height: 100vh;
  min-height: 100svh;
  height: 100vh;
  height: 100svh;
  max-height: 100vh;
  max-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  /* padding-top from heroStickyStyle — 0 at start of animation */
  padding: 0 0 1rem;
}

/* Pin modes mirror ProductView — native sticky is unreliable with root overflow-x:hidden */
.model-card-scroll-sticky--pin-before {
  position: relative;
}

.model-card-scroll-sticky--pin-fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
}

.model-card-scroll-sticky--pin-after {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: auto;
  z-index: 1;
}

.model-card-morph-wrap {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex: 0 0 auto;
  align-self: stretch;
}

/* Right-side headline on the hero photo — narrow column, clipped width */
.model-card-hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: clamp(1.75rem, 7.5vw, 5.5rem);
  padding-left: min(42%, 21rem);
  box-sizing: border-box;
  pointer-events: none;
}

.model-card-hero-overlay__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(3rem, 11vw, 6.75rem);
  line-height: 1;
  letter-spacing: -0.045em;
  color: #ffffff;
  text-align: right;
  margin: 0;
  max-width: min(26rem, 48vw);
  text-shadow:
    0 1px 2px rgba(0, 0, 0, 0.45),
    0 4px 28px rgba(0, 0, 0, 0.35);
  /* No line-clamp — full headline wraps and stays visible */
  overflow: visible;
}

@media (max-width: 720px) {
  .model-card-hero-overlay {
    align-items: flex-start;
    justify-content: center;
    padding-top: clamp(7.25rem, 26vw, 11rem);
    padding-right: 1rem;
    padding-left: 1rem;
    padding-bottom: 1rem;
  }

  .model-card-hero-overlay__title {
    text-align: center;
    max-width: min(100%, 26rem);
    font-size: clamp(2.85rem, 11vw, 4.25rem);
  }

  .model-card-trio {
    justify-content: center;
  }
}

.model-card-trio {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
}

.model-card-side {
  flex: 0 0 auto;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.model-card-side__frame {
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  will-change: width, height, opacity;
}

.model-card-side__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.model-card-side__meta,
.model-card-morph__meta {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 1.1rem 1.15rem 1.35rem;
  text-align: left;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.72), transparent);
  border-radius: 0 0 24px 24px;
}

.model-card-side__name,
.model-card-morph__name {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.125rem, 3.1vw, 1.45rem);
  color: #ffffff;
  margin: 0 0 0.25rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
}

.model-card-side__loc,
.model-card-morph__loc {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.8125rem, 2.25vw, 1rem);
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
}

.model-card-morph {
  overflow: hidden;
  flex-shrink: 0;
  will-change: width, height, border-radius;
}

.model-card-morph--center {
  z-index: 1;
}

.model-card-morph__inner {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: inherit;
}

.model-card-morph__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.model-card-lede {
  max-width: 38rem;
  margin: 0 auto;
  padding: clamp(2.25rem, 5vw, 3.5rem) 1.5rem clamp(2.5rem, 6vw, 4rem);
  text-align: center;
}

.model-card-lede__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.85rem, 4.2vw, 2.65rem);
  letter-spacing: -0.03em;
  line-height: 1.18;
  color: #ffffff;
  margin: 0 0 0.85rem;
}

.model-card-lede__subtitle {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.02rem, 2.15vw, 1.2rem);
  font-weight: 400;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .model-card-scroll-sticky {
    min-height: auto;
    height: auto;
    max-height: none;
    overflow: visible;
  }

  .model-card-morph,
  .model-card-side__frame {
    will-change: auto;
  }
}

/* After base `.model-card-side { display: flex }` — hide side cards on narrow viewports */
@media (max-width: 720px) {
  .model-card-side {
    display: none;
  }
}

/* —— Page shell & Apple-style content bands —— */
.page--model-card {
  background: #000000;
  color: #f5f5f7;
}

.model-card-main {
  width: 100%;
}

.model-card-content {
  max-width: 61rem;
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 1.5rem) clamp(3.5rem, 8vw, 5.5rem);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
}

.model-card-block {
  padding-bottom: clamp(3rem, 7vw, 4.5rem);
}

.model-card-block:not(:first-child) {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: clamp(3rem, 7vw, 4.5rem);
}

.model-card-block--intro {
  padding-bottom: clamp(3rem, 7vw, 4.25rem);
}

.model-card-overview-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, min(390px, 100%));
  gap: clamp(2rem, 5vw, 3.5rem);
  align-items: center;
  width: 100%;
  min-width: 0;
}

.model-card-overview-copy {
  min-width: 0;
}

.model-card-eyebrow--overview {
  margin-top: 0;
}

.model-card-overview-device {
  min-width: 0;
  width: 100%;
  max-width: 390px;
  justify-self: end;
  padding: clamp(0.25rem, 1.5vw, 0.35rem);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 28px 56px rgba(0, 0, 0, 0.42);
  box-sizing: border-box;
}

.model-card-overview-device :deep(.dashboard-mobile-model-card) {
  width: 100%;
  max-width: 100%;
  border-radius: 22px;
  overflow: hidden;
}

@media (max-width: 960px) {
  .model-card-overview-layout {
    grid-template-columns: 1fr;
    justify-items: center;
    align-items: start;
  }

  .model-card-overview-device {
    justify-self: center;
    max-width: min(390px, 100%);
  }

  .model-card-overview-copy {
    max-width: 40rem;
    text-align: center;
  }

  .model-card-overview-copy .model-card-eyebrow--overview {
    text-align: center;
  }

  .model-card-overview-copy .model-card-prose {
    margin-left: auto;
    margin-right: auto;
  }
}

.model-card-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0 0 0.65rem;
}

.model-card-section-title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(1.65rem, 3.8vw, 2.35rem);
  letter-spacing: -0.035em;
  line-height: 1.15;
  color: #ffffff;
  margin: 0 0 1rem;
}

.model-card-prose {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.0625rem, 1.9vw, 1.1875rem);
  font-weight: 400;
  line-height: 1.58;
  color: rgba(245, 245, 247, 0.78);
  margin: 0;
  max-width: 46rem;
}

.model-card-prose--lead {
  font-size: clamp(1.125rem, 2.1vw, 1.28rem);
  line-height: 1.55;
  color: rgba(245, 245, 247, 0.82);
}

.model-card-overview-list {
  margin: 1.1rem 0 0;
  padding: 0;
  list-style: none;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.02rem, 1.85vw, 1.125rem);
  font-weight: 400;
  line-height: 1.52;
  color: rgba(245, 245, 247, 0.78);
  max-width: 38rem;
}

.model-card-overview-list li {
  position: relative;
  padding-left: 1.2rem;
  margin-bottom: 0.7rem;
}

.model-card-overview-list li:last-child {
  margin-bottom: 0;
}

.model-card-overview-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
}

.model-card-overview-list strong {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

@media (max-width: 768px) {
  .model-card-overview-list {
    display: none;
  }
}

.model-card-prose--sub {
  margin-bottom: 1.75rem;
  color: rgba(245, 245, 247, 0.62);
}

.model-card-sr-only {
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

/* Field cards — bento grid */
.model-card-field-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17.5rem, 1fr));
  gap: 0.85rem;
}

.model-card-field-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1.25rem 1.35rem 1.4rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04) inset;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

@media (hover: hover) {
  .model-card-field-card:hover {
    background: rgba(255, 255, 255, 0.055);
    border-color: rgba(255, 255, 255, 0.14);
  }
}

.model-card-field-card__area {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.0625rem;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 0.35rem;
}

.model-card-field-card__label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
  margin: 0.5rem 0 0;
}

.model-card-field-card__label:first-of-type {
  margin-top: 0;
}

.model-card-field-card__fields,
.model-card-field-card__purpose {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: rgba(245, 245, 247, 0.72);
  margin: 0;
}

.model-card-field-card__purpose {
  color: rgba(245, 245, 247, 0.58);
  font-size: 0.875rem;
  line-height: 1.52;
}

/* Hub tiles */
.model-card-hub-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.model-card-hub-tile {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 11rem) 1fr auto;
  align-items: baseline;
  gap: 0.75rem 1rem;
  padding: 1.1rem 1.25rem 1.1rem 1.35rem;
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    transform 0.2s ease;
}

@media (hover: hover) {
  .model-card-hub-tile:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: rgba(255, 255, 255, 0.16);
  }

  .model-card-hub-tile:active {
    transform: scale(0.995);
  }
}

.model-card-hub-tile:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 2px;
}

.model-card-hub-tile__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.0625rem;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.model-card-hub-tile__desc {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.45;
  color: rgba(245, 245, 247, 0.62);
}

.model-card-hub-tile__chevron {
  font-size: 1.35rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.35);
  line-height: 1;
  align-self: center;
}

@media (max-width: 640px) {
  .model-card-hub-tile {
    grid-template-columns: 1fr auto;
    grid-template-rows: auto auto;
  }

  .model-card-hub-tile__title {
    grid-column: 1;
  }

  .model-card-hub-tile__desc {
    grid-column: 1 / -1;
  }

  .model-card-hub-tile__chevron {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
  }
}

/* Trust panel */
.model-card-trust-panel {
  padding: clamp(1.75rem, 4vw, 2.25rem) clamp(1.5rem, 4vw, 2rem);
  border-radius: 20px;
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.06) 0%,
    rgba(255, 255, 255, 0.02) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.model-card-section-title--panel {
  font-size: clamp(1.35rem, 2.8vw, 1.75rem);
  margin-bottom: 0.75rem;
}

.model-card-prose--panel {
  max-width: none;
  color: rgba(245, 245, 247, 0.68);
  font-size: 1rem;
  line-height: 1.55;
}
</style>
