<template>
  <div class="plan-pro-page">
    <section
      class="plan-pro-hero"
      :style="heroLightenStyle"
      aria-labelledby="plan-pro-hero-heading"
      data-scroll-reveal
    >
      <div class="plan-pro-hero__video-wrap" aria-hidden="true">
        <video
          ref="heroVideo"
          class="plan-pro-hero__video"
          autoplay
          muted
          loop
          playsinline
          preload="auto"
          disablepictureinpicture
          disableremoteplayback
          @loadedmetadata="onHeroVideoLoaded"
          @timeupdate="onHeroVideoTimeUpdate"
        >
          <source src="/videos/product/pro-plan-15s.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="plan-pro-hero__scrim" aria-hidden="true" />
      <div class="plan-pro-hero__inner">
        <div class="plan-pro-hero__copy">
          <p class="plan-pro-hero__eyebrow">
            <span class="plan-pro-hero__eyebrow-text">Delora Pro for </span>
            <span class="plan-pro-hero__eyebrow-price">{{ priceDisplay }}</span>
            <span class="plan-pro-hero__eyebrow-text"> per month</span>
          </p>
          <h1 id="plan-pro-hero-heading" class="plan-pro-hero__title">Built for when your career scales</h1>
          <p class="plan-pro-hero__lead">
            Premium templates, analytics, agent workflows, and limits that match full-time use — concrete numbers, no
            fluff.
          </p>
          <p class="plan-pro-hero__legal">Paid plan terms apply when you subscribe.</p>
          <div class="plan-pro-hero__actions">
            <router-link to="/signup" class="plan-pro-hero__cta" aria-label="Pro plan signup">Join Pro</router-link>
            <router-link to="/product/compare-plans" class="plan-pro-hero__cta plan-pro-hero__cta--ghost">
              Compare plans
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <div class="plan-pro-main">
      <section class="plan-pro-band" aria-labelledby="pro-features-heading" data-scroll-reveal>
        <div class="plan-pro-band__inner">
          <header class="plan-pro-band__head">
            <p class="plan-pro-band__eyebrow">Everything in Lite, elevated</p>
            <h2 id="pro-features-heading" class="plan-pro-band__title">The Pro toolkit</h2>
            <p class="plan-pro-band__lead">
              Same solid foundation as Lite — with upgrades for campaigns that move fast and teams that need clarity.
            </p>
          </header>
          <ul class="plan-pro-grid" role="list">
            <li v-for="item in featureTiles" :key="item.key" class="plan-pro-grid__item">
              <span class="plan-pro-grid__icon" :class="'plan-pro-grid__icon--' + item.tone" aria-hidden="true" v-html="item.iconSvg" />
              <span class="plan-pro-grid__title">{{ item.title }}</span>
              <span class="plan-pro-grid__desc">{{ item.desc }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section class="plan-pro-split" aria-labelledby="pro-split-heading" data-scroll-reveal>
        <div class="plan-pro-split__inner">
          <div class="plan-pro-split__visual">
            <div class="plan-pro-split__photo-wrap">
              <img
                v-if="splitPhotoSrc"
                :src="splitPhotoSrc"
                alt="Model in a white feathered coat against black — motion blur"
                class="plan-pro-split__img"
                loading="lazy"
                decoding="async"
                width="1200"
                height="900"
              />
              <div v-else class="plan-pro-split__placeholder" aria-hidden="true" />
            </div>
          </div>
          <div class="plan-pro-split__copy">
            <h2 id="pro-split-heading" class="plan-pro-split__title">Built for the full season</h2>
            <p class="plan-pro-split__lead">
              Premium templates, analytics, and generous headroom — so your site, portfolio, and agents stay aligned when
              the week gets loud. One subscription, everything that books you stays in flow.
            </p>
            <router-link to="/signup" class="plan-pro-split__btn">Join Pro</router-link>
          </div>
        </div>
      </section>

      <section
        ref="cinematicSection"
        class="plan-pro-cinematic"
        :class="{ 'plan-pro-cinematic--parallax': cinematicParallaxActive }"
        :style="cinematicParallaxStyle"
        aria-labelledby="pro-cinematic-heading"
        data-scroll-reveal
      >
        <div class="plan-pro-cinematic__media">
          <div class="plan-pro-cinematic__parallax">
            <img
              src="/images/random/runwaylandscape.webp"
              alt=""
              class="plan-pro-cinematic__img"
              width="1920"
              height="1080"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="plan-pro-cinematic__scrim" aria-hidden="true" />
        </div>
        <div class="plan-pro-cinematic__inner">
          <p class="plan-pro-cinematic__eyebrow">Presence that reads premium</p>
          <h2 id="pro-cinematic-heading" class="plan-pro-cinematic__title">Show the work like it belongs on a brief</h2>
          <p class="plan-pro-cinematic__lead">
            Watermark-free portfolio output, generous storage, and collections without a cap — so every season and client
            gets its own lane.
          </p>
        </div>
      </section>

      <section class="plan-pro-panels" aria-labelledby="pro-panels-heading" data-scroll-reveal>
        <div class="plan-pro-panels__inner">
          <h2 id="pro-panels-heading" class="plan-pro-panels__title">Where Pro pulls ahead</h2>
          <div class="plan-pro-panels__grid">
            <article v-for="panel in detailPanels" :key="panel.key" class="plan-pro-panel">
              <h3 class="plan-pro-panel__title">{{ panel.title }}</h3>
              <p class="plan-pro-panel__body">{{ panel.body }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="plan-spec" aria-labelledby="pro-limits-heading" data-scroll-reveal>
        <h2 id="pro-limits-heading" class="plan-spec__title">Limits (Pro vs Lite)</h2>
        <div class="plan-table-wrap" role="region" aria-label="Plan comparison table">
          <table class="plan-table">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">Lite</th>
                <th scope="col">Pro</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Storage</th>
                <td>8 GB</td>
                <td><strong>25 GB</strong></td>
              </tr>
              <tr>
                <th scope="row">Collections</th>
                <td>10 max</td>
                <td><strong>Unlimited</strong></td>
              </tr>
              <tr>
                <th scope="row">Gallery AI / month</th>
                <td>60</td>
                <td><strong>150</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 class="plan-spec__sub">25 GB — what that can mean (estimate)</h3>
        <p class="plan-spec__muted">
          Illustrative only; actual count depends on resolution and format. Roughly <strong>~4,000–7,000</strong>
          high-quality JPEGs if you assume about <strong>4–8 MB</strong> per file — fewer for very large RAWs or video,
          more for heavily compressed web assets.
        </p>
        <p class="plan-spec__muted">
          <strong>Collections:</strong> Lite stops at 10; Pro is unlimited — separate campaigns, clients, or seasons
          without merging sets you’d rather keep apart.
        </p>
        <p class="plan-spec__legal">Paid plan terms apply when you subscribe.</p>
      </section>
    </div>

    <section class="plan-pro-footer-cta" aria-label="Pro plan call to action" data-scroll-reveal>
      <div class="plan-pro-footer-cta__inner">
        <router-link to="/signup" class="plan-pro-footer-cta__btn">Join Pro</router-link>
        <router-link to="/product/plan-lite" class="plan-pro-footer-cta__link">Compare with Lite →</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { fetchCountryCode, isEuroLiteRegion } from '../../utils/litePlanPricing.js';
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'PlanProView',
  data() {
    return {
      cinematicImgY: 0,
      cinematicCopyY: 0,
      cinematicParallaxActive: false,
      _cinematicParallaxRaf: null,
      _cinematicOnScroll: null,
      _cinematicOnResize: null,
      pricingEuro: false,
      /** 0 = dark (start of loop) → 1 = lighter; synced to video time */
      heroLighten: 0,
      splitPhotoSrc: '/images/random/model-white.jpg',
      featureTiles: [
        {
          key: 'templates',
          tone: 'indigo',
          title: 'Premium templates',
          desc: 'Full access to advanced layouts and flexible sections.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>',
        },
        {
          key: 'analytics',
          tone: 'amber',
          title: 'Website analytics',
          desc: 'See what visitors open and where they drop off.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
        },
        {
          key: 'agents',
          tone: 'violet',
          title: 'Agent management',
          desc: 'Link representatives, align roles, fewer duplicate sends.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
        },
        {
          key: 'watermark',
          tone: 'emerald',
          title: 'Portfolio without watermark',
          desc: 'Clean exports for decks and castings.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>',
        },
        {
          key: 'storage',
          tone: 'sky',
          title: '25 GB storage',
          desc: 'Room for campaigns, galleries, and iterations.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 110-.01M5 8a2 2 0 110-.01M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>',
        },
        {
          key: 'collections',
          tone: 'rose',
          title: 'Unlimited collections',
          desc: 'Separate sets per client, season, or campaign.',
          iconSvg:
            '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>',
        },
      ],
      detailPanels: [
        {
          key: 'analytics',
          title: 'Website analytics',
          body:
            'See how visitors use your site — what they open and where they drop off — so you optimise with data, not guesswork.',
        },
        {
          key: 'agents',
          title: 'Link your agents',
          body:
            'Connect the people who represent you, align access and roles, and cut duplicate packages and mis-sent updates.',
        },
        {
          key: 'wm',
          title: 'Portfolio without watermark',
          body:
            'Export and present clean portfolio output — deck-ready for castings and first impressions that matter.',
        },
      ],
    };
  },
  computed: {
    priceDisplay() {
      return this.pricingEuro ? '€25' : '£20';
    },
    cinematicParallaxStyle() {
      return {
        '--cine-y-img': `${this.cinematicImgY}px`,
        '--cine-y-copy': `${this.cinematicCopyY}px`,
      };
    },
    heroLightenStyle() {
      return { '--hero-lighten': String(this.heroLighten) };
    },
  },
  mounted() {
    this.resolvePricingEyebrow();
    this.tryPlayHeroVideo();
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      this.setupCinematicParallax();
    });
  },
  beforeUnmount() {
    this.teardownHeroLighten();
    this.teardownCinematicParallax();
    this._scrollRevealCleanup?.();
  },
  methods: {
    async resolvePricingEyebrow() {
      const code = await fetchCountryCode();
      this.pricingEuro = isEuroLiteRegion(code);
    },
    onHeroVideoLoaded(event) {
      const video = event.target;
      video.muted = true;
      this.initHeroLighten(video);
      video.play().catch(() => {});
    },
    onHeroVideoTimeUpdate(event) {
      this.updateHeroLighten(event.target);
    },
    tryPlayHeroVideo() {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const video = this.$refs.heroVideo;
      if (!video) return;
      video.muted = true;
      this.initHeroLighten(video);
      video.play().catch(() => {});
    },
    initHeroLighten(video) {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        this.heroLighten = 1;
        return;
      }
      this.heroLighten = 0;
      this.updateHeroLighten(video);
    },
    updateHeroLighten(video) {
      if (!video || typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const d = Number(video.duration);
      if (!Number.isFinite(d) || d <= 0) return;
      const t = video.currentTime;
      const fadePortion = 0.46;
      const fadeEnd = d * fadePortion;
      const p = fadeEnd <= 0 ? 1 : Math.min(1, Math.max(0, t / fadeEnd));
      const eased = 1 - (1 - p) ** 2.15;
      this.heroLighten = eased;
    },
    teardownHeroLighten() {
      this.heroLighten = 0;
    },
    setupCinematicParallax() {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      this.cinematicParallaxActive = true;
      this._cinematicOnScroll = () => {
        if (this._cinematicParallaxRaf != null) return;
        this._cinematicParallaxRaf = window.requestAnimationFrame(() => {
          this._cinematicParallaxRaf = null;
          this.updateCinematicParallax();
        });
      };
      this._cinematicOnResize = () => this._cinematicOnScroll();
      window.addEventListener('scroll', this._cinematicOnScroll, { passive: true });
      window.addEventListener('resize', this._cinematicOnResize, { passive: true });
      this.updateCinematicParallax();
    },
    teardownCinematicParallax() {
      if (this._cinematicOnScroll) {
        window.removeEventListener('scroll', this._cinematicOnScroll);
        this._cinematicOnScroll = null;
      }
      if (this._cinematicOnResize) {
        window.removeEventListener('resize', this._cinematicOnResize);
        this._cinematicOnResize = null;
      }
      if (this._cinematicParallaxRaf != null) {
        window.cancelAnimationFrame(this._cinematicParallaxRaf);
        this._cinematicParallaxRaf = null;
      }
      this.cinematicParallaxActive = false;
      this.cinematicImgY = 0;
      this.cinematicCopyY = 0;
    },
    updateCinematicParallax() {
      const el = this.$refs.cinematicSection;
      if (!el || typeof window === 'undefined') return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -80 || rect.top > vh + 80) {
        this.cinematicImgY = 0;
        this.cinematicCopyY = 0;
        return;
      }
      const range = vh + rect.height;
      const t = (vh - rect.top) / Math.max(1, range);
      const u = Math.max(0, Math.min(1, t));
      const wobble = Math.sin((u - 0.5) * Math.PI);
      const imgMax = Math.min(56, vh * 0.08);
      const copyMax = Math.min(18, vh * 0.025);
      this.cinematicImgY = wobble * imgMax;
      this.cinematicCopyY = (0.5 - u) * 2 * copyMax;
    },
  },
};
</script>

<style scoped>
.plan-pro-page {
  min-height: 100%;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  background: #000000;
}

.plan-pro-hero {
  position: relative;
  isolation: isolate;
  min-height: min(88vh, 900px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(env(safe-area-inset-top, 0px) + 5.75rem) clamp(1.25rem, 4vw, 3rem)
    calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  overflow: hidden;
  background: #030304;
  --hero-lighten: 0;
}

.plan-pro-hero__video-wrap {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.plan-pro-hero__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Right + lower in the frame: smaller Y = anchor higher on source → picture reads lower */
  object-position: 70% 26%;
  display: block;
  background: #030304;
  /* Dark → light over first ~half of loop (see --hero-lighten from timeupdate) */
  filter: brightness(calc(0.34 + var(--hero-lighten) * 0.52));
}

.plan-pro-hero__scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    linear-gradient(105deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.35) 42%, rgba(0, 0, 0, 0.2) 62%, rgba(0, 0, 0, 0.45) 100%),
    linear-gradient(to bottom, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.35) 55%, rgba(0, 0, 0, 0.75) 100%);
  opacity: calc(1 - var(--hero-lighten) * 0.42);
}

.plan-pro-hero__inner {
  position: relative;
  z-index: 2;
  max-width: min(72rem, 100%);
  width: 100%;
  min-width: 0;
  text-align: left;
}

.plan-pro-hero__copy {
  max-width: min(44rem, 100%);
}

.plan-pro-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.125rem, 0.55vw + 0.95rem, 1.375rem);
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.55);
  margin: 0 0 1.125rem;
}

.plan-pro-hero__eyebrow-price {
  font-size: 1.12em;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #f5e6c8;
  text-shadow: 0 0 36px rgba(200, 170, 100, 0.35);
}

.plan-pro-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.75rem, 5vw + 1rem, 4rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #ffffff;
  margin: 0 0 1.35rem;
  max-width: 20ch;
  text-shadow: 0 2px 28px rgba(0, 0, 0, 0.55);
}

.plan-pro-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.125rem, 1.1vw + 0.95rem, 1.3125rem);
  font-weight: 400;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.78);
  margin: 0;
  max-width: 42rem;
}

.plan-pro-hero__legal {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 0.25vw + 0.95rem, 1.0625rem);
  line-height: 1.52;
  color: rgba(255, 255, 255, 0.5);
  margin: 1.125rem 0 0;
  max-width: 42rem;
}

.plan-pro-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 2rem;
}

.plan-pro-hero__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
  border: 1px solid transparent;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.plan-pro-hero__cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

.plan-pro-hero__cta--ghost {
  color: rgba(255, 255, 255, 0.92);
  background: transparent;
  border-color: rgba(255, 255, 255, 0.28);
}

.plan-pro-hero__cta--ghost:hover {
  border-color: rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.06);
  box-shadow: none;
}

@media (min-width: 901px) {
  .plan-pro-hero__title {
    font-size: clamp(3rem, 5.5vw + 1rem, 4.5rem);
    max-width: 32ch;
  }

  .plan-pro-hero__lead,
  .plan-pro-hero__legal {
    max-width: min(52rem, 100%);
  }
}

@media (max-width: 900px) {
  .plan-pro-hero {
    overflow-x: clip;
    min-height: min(80vh, 720px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .plan-pro-hero {
    --hero-lighten: 1;
  }

  .plan-pro-hero__video-wrap,
  .plan-pro-hero__scrim {
    display: none;
  }

  .plan-pro-hero__cta:hover {
    transform: none;
  }
}

.plan-pro-main {
  padding: 0 0 3rem;
  background: linear-gradient(180deg, #000000 0%, #0a0a0c 40%, #000000 100%);
}

.plan-pro-band {
  padding: clamp(3rem, 8vw, 5.5rem) clamp(1.25rem, 4vw, 2rem);
  background: #121212;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.plan-pro-band__inner {
  max-width: 72rem;
  margin: 0 auto;
}

.plan-pro-band__head {
  text-align: center;
  max-width: 40rem;
  margin: 0 auto clamp(2.5rem, 5vw, 3.5rem);
}

.plan-pro-band__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.42);
}

.plan-pro-band__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.85rem, 4vw + 0.5rem, 2.65rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #ffffff;
  margin: 0 0 0.85rem;
}

.plan-pro-band__lead {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.65);
}

.plan-pro-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.75rem, 2vw, 1.1rem);
}

@media (min-width: 720px) {
  .plan-pro-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.plan-pro-grid__item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  padding: 1.25rem 1.2rem 1.35rem;
  border-radius: 0.75rem;
  background: #1a1a1a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.plan-pro-grid__item:hover {
  border-color: rgba(255, 255, 255, 0.16);
  background: #1f1f1f;
  transform: translateY(-2px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

.plan-pro-grid__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.65rem;
  margin-bottom: 0.15rem;
}

.plan-pro-grid__icon--indigo {
  color: #a5b4fc;
  background: rgba(99, 102, 241, 0.18);
  border: 1px solid rgba(129, 140, 248, 0.35);
}

.plan-pro-grid__icon--amber {
  color: #fcd34d;
  background: rgba(217, 119, 6, 0.2);
  border: 1px solid rgba(251, 191, 36, 0.35);
}

.plan-pro-grid__icon--violet {
  color: #d8b4fe;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(196, 181, 253, 0.35);
}

.plan-pro-grid__icon--emerald {
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.18);
  border: 1px solid rgba(52, 211, 153, 0.35);
}

.plan-pro-grid__icon--sky {
  color: #7dd3fc;
  background: rgba(14, 165, 233, 0.2);
  border: 1px solid rgba(56, 189, 248, 0.35);
}

.plan-pro-grid__icon--rose {
  color: #fda4af;
  background: rgba(244, 63, 94, 0.16);
  border: 1px solid rgba(251, 113, 133, 0.35);
}

.plan-pro-grid__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.plan-pro-grid__desc {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.58);
}

@media (prefers-reduced-motion: reduce) {
  .plan-pro-grid__item:hover {
    transform: none;
  }
}

.plan-pro-split {
  padding: clamp(2rem, 5vw, 3.25rem) clamp(1rem, 3vw, 1.75rem) 0;
  background: #080c0b;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.plan-pro-split__inner {
  max-width: min(96rem, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2rem, 5vw, 3rem);
  align-items: stretch;
}

@media (min-width: 900px) {
  .plan-pro-split__inner {
    grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
    gap: clamp(2rem, 4vw, 4rem);
  }
}

.plan-pro-split__visual {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: stretch;
}

@media (min-width: 900px) {
  .plan-pro-split__visual {
    min-height: 0;
  }
}

.plan-pro-split__photo-wrap {
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  border-radius: 1.25rem 1.25rem 0 0;
  overflow: hidden;
  background: #080c0b;
  box-shadow: 0 -8px 48px rgba(0, 0, 0, 0.35);
}

@media (max-width: 899px) {
  .plan-pro-split__photo-wrap {
    border-radius: 1rem 1rem 0 0;
  }
}

/* Intrinsic aspect ratio preserved; cap size so the full image stays visible (no cover crop). */
.plan-pro-split__img {
  display: block;
  width: auto;
  height: auto;
  max-width: min(100%, 820px);
  max-height: min(80vh, 880px);
}

@media (max-width: 899px) {
  .plan-pro-split__img {
    max-width: min(100%, 640px);
    max-height: min(72vh, 760px);
  }
}

.plan-pro-split__placeholder {
  width: 100%;
  min-height: min(36vh, 280px);
  background:
    radial-gradient(ellipse 90% 80% at 20% 30%, rgba(120, 90, 60, 0.35) 0%, transparent 55%),
    radial-gradient(ellipse 70% 60% at 85% 70%, rgba(40, 35, 32, 0.9) 0%, transparent 50%),
    linear-gradient(145deg, #141210 0%, #0a0908 42%, #161412 100%);
}

.plan-pro-split__copy {
  min-width: 0;
  padding: 0 0 clamp(1.75rem, 4vw, 2.5rem);
}

@media (min-width: 900px) {
  .plan-pro-split__copy {
    align-self: center;
    padding: clamp(1rem, 3vw, 2rem) 0.25rem clamp(2rem, 5vw, 3rem) 0.5rem;
  }
}

.plan-pro-split__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.85rem, 3.5vw + 0.5rem, 2.65rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #ffffff;
  margin: 0 0 1rem;
  max-width: 18ch;
}

.plan-pro-split__lead {
  margin: 0 0 1.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 1vw + 0.9rem, 1.125rem);
  line-height: 1.62;
  color: rgba(255, 255, 255, 0.72);
  max-width: 38rem;
}

.plan-pro-split__btn {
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

.plan-pro-split__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

@media (prefers-reduced-motion: reduce) {
  .plan-pro-split__btn:hover {
    transform: none;
  }
}

.plan-pro-cinematic {
  position: relative;
  margin: 0;
  min-height: min(56vh, 520px);
  display: grid;
  align-items: end;
  --cine-y-img: 0px;
  --cine-y-copy: 0px;
}

.plan-pro-cinematic__media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.plan-pro-cinematic__parallax {
  position: absolute;
  inset: -12% 0;
  overflow: hidden;
  pointer-events: none;
}

.plan-pro-cinematic__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transform: translate3d(0, var(--cine-y-img, 0px), 0);
}

.plan-pro-cinematic--parallax .plan-pro-cinematic__img {
  will-change: transform;
}

.plan-pro-cinematic__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.25) 0%, rgba(0, 0, 0, 0.5) 45%, rgba(0, 0, 0, 0.88) 100%);
  pointer-events: none;
}

.plan-pro-cinematic__inner {
  position: relative;
  z-index: 1;
  max-width: 72rem;
  margin: 0 auto;
  padding: clamp(3rem, 10vw, 5rem) clamp(1.25rem, 4vw, 2rem);
  transform: translate3d(0, var(--cine-y-copy, 0px), 0);
}

.plan-pro-cinematic--parallax .plan-pro-cinematic__inner {
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .plan-pro-cinematic__img,
  .plan-pro-cinematic__inner {
    transform: none !important;
    will-change: auto;
  }
}

.plan-pro-cinematic__eyebrow {
  margin: 0 0 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}

.plan-pro-cinematic__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.65rem, 3.5vw + 0.5rem, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: #ffffff;
  margin: 0 0 0.75rem;
  max-width: 22ch;
}

.plan-pro-cinematic__lead {
  margin: 0;
  max-width: 36rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.72);
}

.plan-pro-panels {
  padding: clamp(3.5rem, 8vw, 6rem) clamp(1.25rem, 4vw, 2rem);
}

.plan-pro-panels__inner {
  max-width: 72rem;
  margin: 0 auto;
}

.plan-pro-panels__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.65rem, 3vw + 0.5rem, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  text-align: center;
  color: #ffffff;
  margin: 0 0 clamp(2rem, 4vw, 2.75rem);
}

.plan-pro-panels__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .plan-pro-panels__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.plan-pro-panel {
  padding: 1.5rem 1.35rem;
  border-radius: 0.85rem;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.plan-pro-panel:hover {
  border-color: rgba(255, 255, 255, 0.16);
  transform: translateY(-2px);
}

.plan-pro-panel__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 0.6rem;
}

.plan-pro-panel__body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.58;
  color: rgba(255, 255, 255, 0.65);
}

@media (prefers-reduced-motion: reduce) {
  .plan-pro-panel:hover {
    transform: none;
  }
}

.plan-spec {
  max-width: 46rem;
  margin: 0 auto;
  padding: clamp(1.75rem, 4vw, 2.25rem) clamp(1.25rem, 3vw, 1.5rem);
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.plan-spec__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.2rem, 2.4vw, 1.4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 1rem;
}

.plan-spec__sub {
  font-family: 'Raleway', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.88);
  margin: 1.5rem 0 0.5rem;
}

.plan-spec__muted {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.62);
  margin: 0 0 0.85rem;
}

.plan-spec__muted strong {
  color: rgba(255, 255, 255, 0.88);
  font-weight: 600;
}

.plan-spec__legal {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.38);
  margin: 1.25rem 0 0;
}

.plan-table-wrap {
  overflow-x: auto;
  margin-bottom: 0.25rem;
}

.plan-table {
  width: 100%;
  border-collapse: collapse;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
}

.plan-table th,
.plan-table td {
  padding: 0.65rem 0.5rem;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.plan-table thead th {
  font-weight: 700;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.plan-table tbody th[scope='row'] {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);
}

.plan-table td strong {
  color: #c7d2fe;
  font-weight: 700;
}

.plan-pro-footer-cta {
  padding: 2.5rem 1.5rem calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  background: #141414;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.plan-pro-footer-cta__inner {
  max-width: 40rem;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.plan-pro-footer-cta__btn {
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

.plan-pro-footer-cta__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 40px rgba(255, 255, 255, 0.12);
}

.plan-pro-footer-cta__link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 0.1em;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.plan-pro-footer-cta__link:hover {
  color: #ffffff;
  border-bottom-color: rgba(255, 255, 255, 0.45);
}

@media (prefers-reduced-motion: reduce) {
  .plan-pro-footer-cta__btn:hover {
    transform: none;
  }
}
</style>
