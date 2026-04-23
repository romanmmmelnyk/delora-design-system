<template>
  <div class="page page--website">
    <section class="website-hero" aria-labelledby="website-hero-heading">
      <div ref="heroParallax" class="website-hero__parallax" aria-hidden="true">
        <img
          class="website-hero__bg"
          src="/images/website/hero.png"
          alt=""
          decoding="async"
          fetchpriority="high"
        />
      </div>
      <div class="website-hero__content">
        <header class="website-hero__head">
          <p class="website-hero__eyebrow">Website</p>
          <h1 id="website-hero-heading" class="website-hero__title">Your professional site</h1>
          <p class="website-hero__lead">
            A polished model site from regular templates — quick to ship, easy to refresh.
          </p>
        </header>
      </div>
    </section>

    <div class="website-rest">
      <section class="website-lede" data-scroll-reveal aria-labelledby="website-lede-heading">
        <div class="website-lede__inner">
          <p class="website-lede__kicker">On this page</p>
          <h2 id="website-lede-heading" class="website-lede__title">A public site that keeps pace with your season</h2>
          <p class="website-lede__copy">
            Your Delora website is the calm front door: portfolio, story, and contact — wired to the same gallery and
            booking tools you already use. Scroll for full-bleed moments, a live template preview, and what you can tune
            without touching code.
          </p>
          <p class="website-lede__more">
            <a href="#website-story" class="website-lede__link">
              <span>See the template preview</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 5v14M5 12l7 7 7-7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </p>
        </div>
      </section>

      <SiteStoryPreview
        section-id="website-story"
        heading-id="website-story-heading"
        variant="product"
        heading="Layouts that read like you hired a studio"
        :lead="siteStoryLead"
      />

      <section
        ref="cinematicA"
        class="website-cine"
        :class="{ 'website-cine--parallax': cineParallaxOn }"
        :style="cineStyle('a')"
        data-scroll-reveal
        aria-labelledby="website-cine-a-heading"
      >
        <div class="website-cine__media">
          <div class="website-cine__parallax">
            <img
              src="/images/random/runwaylandscape2.webp"
              alt=""
              class="website-cine__img"
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="website-cine__scrim" aria-hidden="true" />
        </div>
        <div class="website-cine__inner">
          <p class="website-cine__eyebrow">Full-bleed presence</p>
          <h2 id="website-cine-a-heading" class="website-cine__title">Show the work the way casting directors scroll</h2>
          <p class="website-cine__lead">
            Big imagery, generous whitespace, and typography that stays readable on a phone in a cab. Your frames stay
            central — the template handles rhythm and hierarchy.
          </p>
        </div>
      </section>

      <section
        class="website-editorial"
        data-scroll-reveal
        aria-labelledby="website-editorial-heading"
        @mousemove="onEditorialMove"
        @mouseleave="onEditorialLeave"
      >
        <div class="website-editorial__inner">
          <div class="website-editorial__visual" :style="editorialCardStyle">
            <div class="website-editorial__chrome" aria-hidden="true">
              <span /><span /><span />
            </div>
            <img
              src="/assets/images/ui/bride-website.png"
              alt="Website preview on a desktop browser"
              class="website-editorial__shot"
              width="1200"
              height="760"
              loading="lazy"
              decoding="async"
            />
            <div class="website-editorial__glow" aria-hidden="true" />
          </div>
          <div class="website-editorial__copy">
            <p class="website-editorial__eyebrow">Interactive preview</p>
            <h2 id="website-editorial-heading" class="website-editorial__title">Tilt the frame — the layout holds steady</h2>
            <p class="website-editorial__lead">
              Move the cursor over the mock: a little perspective keeps the page feeling tactile, without gimmicks. In the
              product, you edit content and structure in one place; updates propagate to your public site when you
              publish.
            </p>
            <ul class="website-editorial__list" role="list">
              <li>Templates tuned for portfolios, bios, and contact — not generic blog chrome.</li>
              <li>Responsive stacks: hero, grids, and story sections that still feel intentional on small screens.</li>
              <li>Same brand thread as your Delora gallery and booking link — one ecosystem.</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        ref="cinematicB"
        class="website-cine website-cine--tall"
        :class="{ 'website-cine--parallax': cineParallaxOn }"
        :style="cineStyle('b')"
        data-scroll-reveal
        aria-labelledby="website-cine-b-heading"
      >
        <div class="website-cine__media">
          <div class="website-cine__parallax">
            <img
              src="/images/random/portraitmodelblack.webp"
              alt=""
              class="website-cine__img"
              width="1200"
              height="1600"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="website-cine__scrim website-cine__scrim--deep" aria-hidden="true" />
        </div>
        <div class="website-cine__inner">
          <p class="website-cine__eyebrow">Editorial depth</p>
          <h2 id="website-cine-b-heading" class="website-cine__title">Portrait or landscape — the story finds its crop</h2>
          <p class="website-cine__lead">
            Whether your book is cinematic wides or tight verticals, sections adapt. Colour, type, and spacing stay
            consistent so the site feels designed — not “assembled from boxes.”
          </p>
        </div>
      </section>

      <section class="website-pillars" data-scroll-reveal aria-labelledby="website-pillars-heading">
        <div class="website-pillars__inner">
          <header class="website-pillars__head">
            <p class="website-pillars__kicker">What you control</p>
            <h2 id="website-pillars-heading" class="website-pillars__title">Built for your book, not for generic templates</h2>
            <p class="website-pillars__lead">
              The website product is opinionated where it helps — navigation, performance, accessibility — and flexible
              where your career needs it.
            </p>
          </header>
          <ul class="website-pillars__grid" role="list">
            <li v-for="card in pillarCards" :key="card.key">
              <article class="website-pillar-card">
                <span class="website-pillar-card__icon" aria-hidden="true" v-html="card.iconSvg" />
                <h3 class="website-pillar-card__title">{{ card.title }}</h3>
                <p class="website-pillar-card__body">{{ card.body }}</p>
              </article>
            </li>
          </ul>
        </div>
      </section>

      <section class="website-strip-wrap" data-scroll-reveal aria-labelledby="website-strip-heading">
        <div class="website-strip-head">
          <h2 id="website-strip-heading" class="website-strip-head__title">Your imagery, cinematic bands</h2>
          <p class="website-strip-head__sub">Hover each card — subtle tilt, same quiet UI as our gallery strip.</p>
        </div>
        <div class="website-strip" role="region" aria-label="Sample portfolio frames" tabindex="0">
          <figure
            v-for="(img, idx) in stripImages"
            :key="img.src"
            class="website-strip__figure"
            @mousemove="(e) => onStripTilt(e, idx)"
            @mouseleave="resetStripTilt(idx)"
          >
            <div class="website-strip__tilt" :style="stripTiltStyle(idx)">
              <img
                :src="img.src"
                :alt="img.alt"
                class="website-strip__img"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
            <figcaption class="website-strip__cap">{{ img.caption }}</figcaption>
          </figure>
        </div>
      </section>

      <section class="website-split-metrics" data-scroll-reveal aria-labelledby="website-metrics-heading">
        <div class="website-split-metrics__inner">
          <div class="website-split-metrics__copy">
            <p class="website-split-metrics__eyebrow">Performance &amp; polish</p>
            <h2 id="website-metrics-heading" class="website-split-metrics__title">Fast loads, sharp type, no DIY hosting maze</h2>
            <p class="website-split-metrics__lead">
              We host the public site alongside your Delora stack — SSL, CDN-minded delivery, and templates that avoid
              layout shift when images arrive. You keep iterating; visitors get a smooth first impression.
            </p>
          </div>
          <div class="website-split-metrics__visual">
            <img
              src="/assets/images/ui/design-desktop-1.png"
              alt="Design system preview on desktop"
              class="website-split-metrics__img"
              width="900"
              height="560"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/assets/images/ui/design-mobile-1.png"
              alt="Matching layout on mobile"
              class="website-split-metrics__img website-split-metrics__img--phone"
              width="360"
              height="720"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section class="product-cta" aria-label="Call to action" data-scroll-reveal>
        <div class="product-cta__inner">
          <p class="product-cta__title">Ready to publish your site?</p>
          <div class="product-cta__actions">
            <router-link to="/signup" class="product-cta__btn product-cta__btn--primary">Sign up</router-link>
            <router-link to="/product" class="product-cta__btn">Full product</router-link>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { getLenis } from '../../lenisScroll.js';
import { initScrollReveal } from '../../utils/scrollReveal.js';
import SiteStoryPreview from '../../components/product/SiteStoryPreview.vue';

const PARALLAX_STRENGTH = 0.32;

const ICON_STACK =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>';
const ICON_FEATHER =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10M12 21a9 9 0 01-9-9c0-1.036.16-2.046.49-3M12 21a9 9 0 009-9 0 18.45 18.45 0 00-1.98-8.4M12 3c-1.2 0-2.4.234-3.5.68M12 3c3.638 0 6.5 2.132 6.5 4.5 0 .866-.5 1.68-1.32 2.44"/></svg>';
const ICON_LINK =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 010 5.656l-3 3a4 4 0 01-5.656-5.656l1.5-1.5m3 3L14 8.5m-3 3a4 4 0 015.656 0l3 3a4 4 0 01-5.656 5.656l-1.5-1.5"/></svg>';
const ICON_SPARK =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>';

const STRIP = [
  { src: '/images/gallery/hero/model1.jpg', alt: 'Portfolio frame 1', caption: 'Polaroid tone' },
  { src: '/images/gallery/hero/model2.jpg', alt: 'Portfolio frame 2', caption: 'Natural light' },
  { src: '/images/gallery/hero/model3.jpg', alt: 'Portfolio frame 3', caption: 'Editorial' },
  { src: '/images/gallery/hero/model4.jpg', alt: 'Portfolio frame 4', caption: 'Contrast' },
  { src: '/images/gallery/hero/model5.jpg', alt: 'Portfolio frame 5', caption: 'Soft grade' },
  { src: '/images/gallery/hero/model6.jpg', alt: 'Portfolio frame 6', caption: 'Full frame' },
];

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default {
  name: 'WebsiteView',
  components: { SiteStoryPreview },
  data() {
    return {
      siteStoryLead:
        'Pick a template, tune typography and colour, and drop in your portfolio — <strong>your public site updates</strong> when you publish. No separate hosting stack; it stays tied to your Delora profile, gallery, and booking link.',
      _parallaxRaf: 0,
      _unsubscribeLenis: null,
      _windowScrollBound: false,
      _scrollRevealCleanup: null,
      reducedMotion: false,
      cineParallaxOn: false,
      cineA: { imgY: 0, copyY: 0 },
      cineB: { imgY: 0, copyY: 0 },
      _cineRaf: null,
      _cineOnScroll: null,
      _cineOnResize: null,
      editorialTilt: { x: 0, y: 0 },
      _editorialRaf: null,
      stripTilt: STRIP.map(() => ({ x: 0, y: 0 })),
      stripImages: STRIP,
      pillarCards: [
        {
          key: 'templates',
          title: 'Templates with restraint',
          body:
            'Curated layouts that foreground imagery and credits — not noisy sidebars or mystery widgets.',
          iconSvg: ICON_STACK,
        },
        {
          key: 'content',
          title: 'Content that travels with you',
          body:
            'Pull from your Delora profile and collections so bios, sizes, and galleries stay consistent everywhere.',
          iconSvg: ICON_FEATHER,
        },
        {
          key: 'booking',
          title: 'Booking in the same story',
          body:
            'When you are ready, your booking link sits naturally beside the portfolio — one journey for clients.',
          iconSvg: ICON_LINK,
        },
        {
          key: 'refresh',
          title: 'Refresh without a rebuild',
          body:
            'Swap sections, reorder stories, and ship seasonal updates — the site keeps its polish between campaigns.',
          iconSvg: ICON_SPARK,
        },
      ],
    };
  },
  computed: {
    editorialCardStyle() {
      if (this.reducedMotion) return {};
      const t = 8;
      return {
        transform: `perspective(1100px) rotateX(${this.editorialTilt.y * t}deg) rotateY(${this.editorialTilt.x * t}deg)`,
      };
    },
  },
  mounted() {
    this.reducedMotion = prefersReducedMotion();
    if (!this.reducedMotion) {
      this.updateParallax();
      const lenis = getLenis();
      if (lenis) {
        this._unsubscribeLenis = lenis.on('scroll', this.scheduleParallax);
      } else {
        window.addEventListener('scroll', this.scheduleParallax, { passive: true });
        this._windowScrollBound = true;
      }
    }
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      if (!this.reducedMotion) this.setupCineParallax();
    });
  },
  beforeUnmount() {
    if (this._unsubscribeLenis) {
      this._unsubscribeLenis();
      this._unsubscribeLenis = null;
    } else if (this._windowScrollBound) {
      window.removeEventListener('scroll', this.scheduleParallax);
      this._windowScrollBound = false;
    }
    if (this._parallaxRaf) {
      cancelAnimationFrame(this._parallaxRaf);
      this._parallaxRaf = 0;
    }
    this._scrollRevealCleanup?.();
    this.teardownCineParallax();
    if (this._editorialRaf != null) cancelAnimationFrame(this._editorialRaf);
  },
  methods: {
    cineStyle(which) {
      const s = which === 'a' ? this.cineA : this.cineB;
      return {
        '--cine-y-img': `${s.imgY}px`,
        '--cine-y-copy': `${s.copyY}px`,
      };
    },
    getScrollY() {
      const lenis = getLenis();
      if (lenis) return lenis.scroll;
      return window.scrollY || document.documentElement.scrollTop || 0;
    },
    scheduleParallax() {
      if (this._parallaxRaf) return;
      this._parallaxRaf = requestAnimationFrame(() => {
        this._parallaxRaf = 0;
        this.updateParallax();
      });
    },
    updateParallax() {
      const el = this.$refs.heroParallax;
      if (!el || prefersReducedMotion()) return;
      const y = this.getScrollY() * PARALLAX_STRENGTH;
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    },
    setupCineParallax() {
      if (typeof window === 'undefined' || prefersReducedMotion()) return;
      this.cineParallaxOn = true;
      this._cineOnScroll = () => {
        if (this._cineRaf != null) return;
        this._cineRaf = window.requestAnimationFrame(() => {
          this._cineRaf = null;
          this.updateCineParallax();
        });
      };
      this._cineOnResize = () => this._cineOnScroll();
      window.addEventListener('scroll', this._cineOnScroll, { passive: true });
      window.addEventListener('resize', this._cineOnResize, { passive: true });
      this.updateCineParallax();
    },
    teardownCineParallax() {
      if (this._cineOnScroll) {
        window.removeEventListener('scroll', this._cineOnScroll);
        this._cineOnScroll = null;
      }
      if (this._cineOnResize) {
        window.removeEventListener('resize', this._cineOnResize);
        this._cineOnResize = null;
      }
      if (this._cineRaf != null) {
        cancelAnimationFrame(this._cineRaf);
        this._cineRaf = null;
      }
      this.cineParallaxOn = false;
      this.cineA = { imgY: 0, copyY: 0 };
      this.cineB = { imgY: 0, copyY: 0 };
    },
    updateCineParallax() {
      const updateOne = (el, key) => {
        if (!el || typeof window === 'undefined') return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom < -80 || rect.top > vh + 80) {
          this[key] = { imgY: 0, copyY: 0 };
          return;
        }
        const range = vh + rect.height;
        const t = (vh - rect.top) / Math.max(1, range);
        const u = Math.max(0, Math.min(1, t));
        const wobble = Math.sin((u - 0.5) * Math.PI);
        const imgMax = Math.min(56, vh * 0.08);
        const copyMax = Math.min(18, vh * 0.025);
        this[key] = {
          imgY: wobble * imgMax,
          copyY: (0.5 - u) * 2 * copyMax,
        };
      };
      updateOne(this.$refs.cinematicA, 'cineA');
      updateOne(this.$refs.cinematicB, 'cineB');
    },
    onEditorialMove(e) {
      if (this.reducedMotion) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (this._editorialRaf != null) cancelAnimationFrame(this._editorialRaf);
      this._editorialRaf = requestAnimationFrame(() => {
        this.editorialTilt = { x: x * 2, y: y * -2 };
        this._editorialRaf = null;
      });
    },
    onEditorialLeave() {
      this.editorialTilt = { x: 0, y: 0 };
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
.page--website {
  min-height: 100%;
  background: #030304;
  overflow-x: clip;
}

.website-rest {
  position: relative;
  z-index: 1;
  background: #000000;
}

#website-story {
  scroll-margin-top: 5rem;
}

/* --- Hero (unchanged) --- */
.website-hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  box-sizing: border-box;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.website-hero__parallax {
  position: absolute;
  left: 0;
  right: 0;
  top: -12%;
  width: 100%;
  height: 124%;
  pointer-events: none;
  will-change: transform;
}

.website-hero__bg {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  background: #0a0a10;
}

@media (max-width: 899px) {
  .website-hero__parallax {
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0a0a10;
  }

  .website-hero__bg {
    position: relative;
    width: auto;
    height: auto;
    max-width: 92%;
    max-height: 92%;
    object-fit: contain;
    object-position: center;
    flex-shrink: 0;
  }
}

.website-hero__content {
  position: relative;
  z-index: 2;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  align-self: stretch;
  text-align: center;
  padding:
    calc(env(safe-area-inset-top, 0px) + 8rem)
    max(1.25rem, env(safe-area-inset-right, 0px))
    max(2rem, env(safe-area-inset-bottom, 0px))
    max(1.25rem, env(safe-area-inset-left, 0px));
  box-sizing: border-box;
  min-height: 0;
}

.website-hero__head {
  max-width: min(52rem, 100%);
}

.website-hero__eyebrow {
  margin: 0 0 1rem;
  font-size: clamp(0.7rem, 1.85vw, 1.05rem);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.98);
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.5);
}

.website-hero__title {
  margin: 0 0 1.25rem;
  font-size: clamp(1.85rem, 6.5vw, 4rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: #f4f4f7;
  text-shadow: 0 4px 40px rgba(0, 0, 0, 0.55);
}

.website-hero__lead {
  margin-inline: auto;
  max-width: 46rem;
  font-size: clamp(1rem, 2.6vw, 1.5rem);
  line-height: 1.45;
  color: rgba(244, 244, 247, 0.95);
  text-shadow: 0 2px 28px rgba(0, 0, 0, 0.6);
}

@media (min-width: 900px) {
  .website-hero__content {
    flex: 1 1 auto;
    padding-top: calc(env(safe-area-inset-top, 0px) + 8.25rem);
    padding-bottom: max(2.5rem, env(safe-area-inset-bottom, 0px));
  }

  .website-hero__lead {
    font-size: clamp(0.9rem, 1.5vw, 1.2rem);
    line-height: 1.5;
  }
}

/* --- Lede --- */
.website-lede {
  padding: clamp(3rem, 8vw, 4.5rem) clamp(1.25rem, 4vw, 2rem) clamp(2.5rem, 6vw, 3.5rem);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(180deg, #050508 0%, #030304 100%);
}

.website-lede__inner {
  max-width: 42rem;
  margin: 0 auto;
  text-align: center;
}

.website-lede__kicker {
  margin: 0 0 0.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(6, 209, 212, 0.85);
}

.website-lede__title {
  margin: 0 0 1rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.5rem, 3.5vw + 0.35rem, 2.15rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #f5f5f8;
}

.website-lede__copy {
  margin: 0 0 1.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
}

.website-lede__more {
  margin: 0;
}

.website-lede__link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.22);
  padding-bottom: 0.1rem;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.website-lede__link:hover {
  color: #06d1d4;
  border-color: rgba(6, 209, 212, 0.55);
}

/* --- Cinematic parallax bands --- */
.website-cine {
  position: relative;
  margin: 0;
  min-height: min(58vh, 540px);
  display: grid;
  align-items: end;
  --cine-y-img: 0px;
  --cine-y-copy: 0px;
}

.website-cine--tall {
  min-height: min(68vh, 620px);
}

.website-cine__media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.website-cine__parallax {
  position: absolute;
  inset: -12% 0;
  overflow: hidden;
  pointer-events: none;
}

.website-cine__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 38%;
  transform: translate3d(0, var(--cine-y-img, 0px), 0);
}

.website-cine--parallax .website-cine__img {
  will-change: transform;
}

.website-cine__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.22) 0%, rgba(0, 0, 0, 0.45) 42%, rgba(0, 0, 0, 0.9) 100%);
  pointer-events: none;
}

.website-cine__scrim--deep {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.55) 38%, rgba(0, 0, 0, 0.92) 100%);
}

.website-cine__inner {
  position: relative;
  z-index: 1;
  max-width: 72rem;
  margin: 0 auto;
  padding: clamp(3rem, 10vw, 5rem) clamp(1.25rem, 4vw, 2rem);
  transform: translate3d(0, var(--cine-y-copy, 0px), 0);
}

.website-cine--parallax .website-cine__inner {
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .website-cine__img,
  .website-cine__inner {
    transform: none !important;
    will-change: auto;
  }
}

.website-cine__eyebrow {
  margin: 0 0 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}

.website-cine__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.65rem, 3.5vw + 0.5rem, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #ffffff;
  margin: 0 0 0.75rem;
  max-width: 22ch;
}

.website-cine__lead {
  margin: 0;
  max-width: 36rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.76);
}

/* --- Editorial + tilt --- */
.website-editorial {
  padding: clamp(3.5rem, 9vw, 6rem) clamp(1.25rem, 4vw, 2rem);
  background: linear-gradient(180deg, #000000 0%, #08080f 50%, #000000 100%);
}

.website-editorial__inner {
  max-width: min(78rem, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 5vw, 3.5rem);
  align-items: center;
}

@media (min-width: 960px) {
  .website-editorial__inner {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
    gap: clamp(2rem, 4vw, 3rem);
  }
}

.website-editorial__visual {
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  transition: transform 0.12s ease-out;
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .website-editorial__visual {
    transition: none;
    transform: none !important;
  }
}

.website-editorial__chrome {
  position: absolute;
  top: 0.65rem;
  left: 0.75rem;
  z-index: 2;
  display: flex;
  gap: 0.35rem;
}

.website-editorial__chrome span {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.website-editorial__chrome span:nth-child(1) {
  background: rgba(255, 95, 87, 0.95);
}
.website-editorial__chrome span:nth-child(2) {
  background: rgba(255, 189, 46, 0.95);
}
.website-editorial__chrome span:nth-child(3) {
  background: rgba(52, 199, 89, 0.95);
}

.website-editorial__shot {
  display: block;
  width: 100%;
  height: auto;
  vertical-align: middle;
  background: #0a0a10;
}

.website-editorial__glow {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 30% 20%, rgba(6, 209, 212, 0.12) 0%, transparent 55%);
  mix-blend-mode: screen;
}

.website-editorial__copy {
  min-width: 0;
}

.website-editorial__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(6, 209, 212, 0.9);
}

.website-editorial__title {
  margin: 0 0 1rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.55rem, 2.8vw + 0.45rem, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #ffffff;
}

.website-editorial__lead {
  margin: 0 0 1.25rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.62;
  color: rgba(255, 255, 255, 0.74);
}

.website-editorial__list {
  margin: 0;
  padding: 0 0 0 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.98rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.68);
}

.website-editorial__list li {
  margin-bottom: 0.5rem;
}

.website-editorial__list li:last-child {
  margin-bottom: 0;
}

/* --- Pillars --- */
.website-pillars {
  padding: clamp(3.5rem, 8vw, 5.5rem) clamp(1.25rem, 4vw, 2rem);
  background: #030304;
}

.website-pillars__inner {
  max-width: 72rem;
  margin: 0 auto;
}

.website-pillars__head {
  text-align: center;
  max-width: 44rem;
  margin: 0 auto clamp(2.25rem, 5vw, 3rem);
}

.website-pillars__kicker {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.website-pillars__title {
  margin: 0 0 0.85rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.55rem, 2.8vw + 0.45rem, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #ffffff;
}

.website-pillars__lead {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.62;
  color: rgba(255, 255, 255, 0.68);
}

.website-pillars__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .website-pillars__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .website-pillars__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.website-pillar-card {
  height: 100%;
  padding: 1.5rem 1.35rem;
  border-radius: 0.9rem;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.35);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.website-pillar-card:hover {
  border-color: rgba(255, 255, 255, 0.16);
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .website-pillar-card:hover {
    transform: none;
  }
}

.website-pillar-card__icon {
  display: flex;
  margin-bottom: 0.85rem;
  color: rgba(6, 209, 212, 0.95);
}

.website-pillar-card__icon :deep(svg) {
  width: 26px;
  height: 26px;
}

.website-pillar-card__title {
  margin: 0 0 0.5rem;
  font-family: 'Raleway', sans-serif;
  font-size: 1.08rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.website-pillar-card__body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.66);
}

/* --- Strip --- */
.website-strip-wrap {
  padding: clamp(3rem, 7vw, 4.5rem) 0 clamp(3.5rem, 8vw, 5rem);
  background: linear-gradient(180deg, #000000 0%, #07070c 40%, #000000 100%);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.website-strip-head {
  max-width: min(72rem, 100%);
  margin: 0 auto clamp(1.75rem, 4vw, 2.5rem);
  padding: 0 clamp(1.25rem, 4vw, 2rem);
  text-align: center;
}

.website-strip-head__title {
  margin: 0 0 0.5rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.45rem, 2.6vw + 0.4rem, 2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #ffffff;
}

.website-strip-head__sub {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.58);
}

.website-strip {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding: 0.5rem clamp(1.25rem, 4vw, 2rem) 1rem;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
}

.website-strip:focus-visible {
  outline: 2px solid rgba(6, 209, 212, 0.65);
  outline-offset: 4px;
}

.website-strip__figure {
  flex: 0 0 min(240px, 72vw);
  scroll-snap-align: start;
  margin: 0;
}

.website-strip__tilt {
  border-radius: 0.65rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
  transition: transform 0.08s ease-out;
}

.website-strip__img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.website-strip__cap {
  margin: 0.5rem 0 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
}

/* --- Metrics split --- */
.website-split-metrics {
  padding: clamp(3.5rem, 8vw, 6rem) clamp(1.25rem, 4vw, 2rem);
  background: #030304;
}

.website-split-metrics__inner {
  max-width: min(78rem, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 5vw, 3rem);
  align-items: center;
}

@media (min-width: 960px) {
  .website-split-metrics__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  }
}

.website-split-metrics__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.website-split-metrics__title {
  margin: 0 0 1rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.5rem, 2.6vw + 0.4rem, 2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #ffffff;
}

.website-split-metrics__lead {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.62;
  color: rgba(255, 255, 255, 0.7);
}

.website-split-metrics__visual {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(1rem, 3vw, 2rem);
  min-height: 280px;
}

.website-split-metrics__img {
  max-width: 100%;
  height: auto;
  border-radius: 0.65rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.5);
}

.website-split-metrics__img--phone {
  max-width: min(200px, 34vw);
  align-self: flex-end;
}

/* --- CTA --- */
.product-cta {
  padding: clamp(3rem, 7vw, 4.5rem) clamp(1.25rem, 4vw, 2rem);
  background: radial-gradient(ellipse at 50% 0%, rgba(6, 209, 212, 0.08) 0%, transparent 55%), #000000;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.product-cta__inner {
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
}

.product-cta__title {
  margin: 0 0 1.25rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.45rem, 2.5vw + 0.4rem, 1.85rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.product-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 0.75rem;
  justify-content: center;
}

.product-cta__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.85rem;
  padding: 0 1.5rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.04);
  transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}

.product-cta__btn:hover {
  transform: translateY(-1px);
  border-color: rgba(255, 255, 255, 0.35);
}

.product-cta__btn--primary {
  color: #0a0a0a;
  background: #ffffff;
  border-color: #ffffff;
}

.product-cta__btn--primary:hover {
  box-shadow: 0 12px 36px rgba(255, 255, 255, 0.12);
}

@media (prefers-reduced-motion: reduce) {
  .product-cta__btn:hover {
    transform: none;
  }
}
</style>
