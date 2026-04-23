<template>
  <div class="page page--socials">
    <!-- Editorial top: distinct from Measurements — typography-first, warm mesh -->
    <header class="soc-top" aria-labelledby="soc-top-heading" data-scroll-reveal>
      <div class="soc-top__mesh" aria-hidden="true" />
      <div class="soc-top__inner">
        <p class="soc-top__kicker">Model Card · Links</p>
        <h1 id="soc-top-heading" class="soc-top__title">
          <span class="soc-top__title-line">Socials</span>
        </h1>
        <p class="soc-top__deck">
          One link per network from a preset catalogue, checked URLs, optional custom label — then reuse the same
          data on your Model Card and published site.
        </p>
      </div>
    </header>

    <section class="soc-strip" aria-label="Steps" data-scroll-reveal>
      <div class="soc-strip__inner">
        <div class="soc-strip__item">
          <span class="soc-strip__num">01</span>
          <span class="soc-strip__label">Pick a network</span>
          <span class="soc-strip__hint">One profile per platform</span>
        </div>
        <div class="soc-strip__item">
          <span class="soc-strip__num">02</span>
          <span class="soc-strip__label">Paste your URL</span>
          <span class="soc-strip__hint">We match domain to platform</span>
        </div>
        <div class="soc-strip__item">
          <span class="soc-strip__num">03</span>
          <span class="soc-strip__label">Model Card &amp; site</span>
          <span class="soc-strip__hint">Shown where you allow</span>
        </div>
      </div>
    </section>

    <div class="soc-page">
      <div class="soc-page__inner">
    <!-- Dashboard vs published site: same person, two surfaces -->
    <section class="soc-site" aria-labelledby="soc-site-heading" data-scroll-reveal>
      <div class="soc-site__intro">
        <h2 id="soc-site-heading" class="soc-site__title">How your socials appear</h2>
        <p class="soc-site__sub">
          You add and edit links in the dashboard Model Card; the Day template shows them as icon buttons in the
          published hero (same SVG set as the site engine).
        </p>
      </div>

      <div class="soc-site__compare">
        <div class="soc-site__col">
          <div class="soc-site__col-head">
            <h3 class="soc-site__col-title">How it looks for you</h3>
            <p class="soc-site__col-sub">
              Profile → Social Media on a phone: tabs, list, and actions match the dashboard (static preview).
            </p>
          </div>
          <div
            class="soc-site__device"
            role="img"
            aria-label="Static preview: dashboard Social Media tab, mobile layout"
          >
            <DashboardSocialsTabPreview />
          </div>
        </div>

        <div class="soc-site__col">
          <div class="soc-site__col-head">
            <h3 class="soc-site__col-title">How it looks on the website</h3>
            <p class="soc-site__col-sub">
              Day template — static snapshot; no WebGL hero scene, but layout and circles match the renderer.
            </p>
          </div>
          <DayTemplateSocialPreview
            class="soc-site__preview"
            :display-name="sitePreview.displayName"
            :location-line="sitePreview.locationLine"
            :hero-image="sitePreview.heroImage"
            :lead="sitePreview.lead"
          />
        </div>
      </div>
    </section>

    <!-- Features: horizontal cards, coral accent — not bento/strip clone -->
    <section class="soc-pillars" aria-labelledby="soc-pillars-heading" data-scroll-reveal>
      <div class="soc-pillars__wrap">
        <h2 id="soc-pillars-heading" class="soc-pillars__title">What you get in the dashboard</h2>
        <ul class="soc-pillars__list">
          <li class="soc-pillar">
            <span class="soc-pillar__mark" aria-hidden="true" />
            <h3 class="soc-pillar__name">Curated platforms</h3>
            <p class="soc-pillar__text">
              Same picker as the product: Instagram, TikTok, X, LinkedIn, Snapchat, Pinterest, Behance, OnlyFans,
              Facebook, WhatsApp — one entry per network.
            </p>
          </li>
          <li class="soc-pillar">
            <span class="soc-pillar__mark" aria-hidden="true" />
            <h3 class="soc-pillar__name">Domain-aware URLs</h3>
            <p class="soc-pillar__text">
              We validate that the link matches the platform you chose — fewer wrong pastes when you are in a rush.
            </p>
          </li>
          <li class="soc-pillar">
            <span class="soc-pillar__mark" aria-hidden="true" />
            <h3 class="soc-pillar__name">Custom</h3>
            <p class="soc-pillar__text">
              Not on the list? Add a custom name and URL for a portfolio, agency, or niche network.
            </p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Interactive URL lab -->
    <section class="soc-lab" aria-labelledby="soc-lab-heading" data-scroll-reveal>
      <div class="soc-lab__intro">
        <h2 id="soc-lab-heading" class="soc-lab__title">URL shape in the app</h2>
        <p class="soc-lab__lead">
          Pick a platform to see the base URL the editor expects. Toggle short display for a compact view.
        </p>
      </div>
      <div class="soc-lab__panel">
        <div class="soc-lab__picker" role="group" aria-label="Platform">
          <button
            v-for="p in demoPlatforms"
            :key="p.id"
            type="button"
            class="soc-lab__chip"
            :class="{ 'soc-lab__chip--active': demoPlatform === p.id }"
            :aria-pressed="demoPlatform === p.id"
            @click="demoPlatform = p.id"
          >
            {{ p.label }}
          </button>
        </div>
        <div class="soc-lab__mono">
          <span class="soc-lab__mono-label">Base</span>
          <code class="soc-lab__mono-val">{{ demoUrlPrefix }}</code>
        </div>
        <div class="soc-lab__seg-row">
          <span class="soc-lab__seg-label">Display</span>
          <div class="soc-lab__seg" role="group" aria-label="Link display">
            <button
              type="button"
              class="soc-lab__seg-btn"
              :class="{ 'soc-lab__seg-btn--on': demoStyle === 'full' }"
              :aria-pressed="demoStyle === 'full'"
              @click="demoStyle = 'full'"
            >
              Full
            </button>
            <button
              type="button"
              class="soc-lab__seg-btn"
              :class="{ 'soc-lab__seg-btn--on': demoStyle === 'short' }"
              :aria-pressed="demoStyle === 'short'"
              @click="demoStyle = 'short'"
            >
              Short
            </button>
          </div>
        </div>
        <p class="soc-lab__out">
          <span class="soc-lab__out-k">{{ currentPlatformLabel }}</span>
          <span class="soc-lab__out-v">{{ demoDisplayUrl }}</span>
        </p>
        <p class="soc-lab__hint">Demo only — illustrates structure, not saved data.</p>
      </div>
    </section>

    <!-- Platform catalogue -->
    <section class="soc-all" aria-labelledby="soc-all-heading" data-scroll-reveal>
      <h2 id="soc-all-heading" class="soc-all__title">Networks in the picker</h2>
      <p class="soc-all__sub">Plus <strong>Custom</strong> for anything else.</p>
      <ul class="soc-all__tags" role="list">
        <li v-for="item in allPlatforms" :key="item.id">
          <span class="soc-all__tag">{{ item.label }}</span>
        </li>
      </ul>
    </section>

        <div class="meas-foot">
          <p class="meas-footnote">
            Adding or editing social links follows the same subscription rules as other profile depth features; you
            can remove entries you added if your plan changes.
          </p>
          <div class="meas-cta">
            <router-link to="/signup" class="meas-cta__btn">Create an account</router-link>
            <router-link to="/product/model-card" class="meas-cta__link">Model Card overview</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/** Mirrors `profile.service.ts` getAvailableSocialPlatforms (plus labels only). */
const PLATFORM_URL_PREFIX = {
  instagram: 'https://instagram.com/',
  tiktok: 'https://www.tiktok.com/@',
  x: 'https://x.com/',
  linkedin: 'https://linkedin.com/in/',
  snapchat: 'https://snapchat.com/add/',
  pinterest: 'https://pinterest.com/',
  behance: 'https://behance.net/',
  onlyfans: 'https://onlyfans.com/',
  facebook: 'https://facebook.com/',
  whatsapp: 'https://wa.me/',
  custom: 'https://',
};

const ALL_PLATFORMS = [
  { id: 'custom', label: 'Custom' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'x', label: 'X' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'snapchat', label: 'Snapchat' },
  { id: 'pinterest', label: 'Pinterest' },
  { id: 'behance', label: 'Behance' },
  { id: 'onlyfans', label: 'OnlyFans' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'whatsapp', label: 'WhatsApp' },
];

const DEMO_PICKER = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'x', label: 'X' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'behance', label: 'Behance' },
  { id: 'whatsapp', label: 'WhatsApp' },
];

const SAMPLE_HANDLE = 'yourname';

import DayTemplateSocialPreview from '../../app-components/DayTemplateSocialPreview.vue';
import DashboardSocialsTabPreview from '../../app-components/DashboardSocialsTabPreview.vue';
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'SocialsView',
  components: {
    DayTemplateSocialPreview,
    DashboardSocialsTabPreview,
  },
  data() {
    return {
      demoPlatform: 'instagram',
      demoStyle: 'full',
      demoPlatforms: DEMO_PICKER,
      allPlatforms: ALL_PLATFORMS,
      sitePreview: {
        displayName: 'Alex Morgan',
        locationLine: 'Paris, France',
        heroImage: '/images/product/portfolio/model-jennie.webp',
        lead:
          'Professional portfolio for editorial, commercial, and runway — clear, confident, and easy to book.',
      },
    };
  },
  computed: {
    demoUrlPrefix() {
      return PLATFORM_URL_PREFIX[this.demoPlatform] || PLATFORM_URL_PREFIX.instagram;
    },
    currentPlatformLabel() {
      const row = ALL_PLATFORMS.find((p) => p.id === this.demoPlatform);
      return row ? `${row.label}:` : 'Link:';
    },
    demoDisplayUrl() {
      const base = this.demoUrlPrefix;
      let path = SAMPLE_HANDLE;
      if (this.demoPlatform === 'whatsapp') path = '15551234567';
      const full =
        this.demoPlatform === 'whatsapp'
          ? `${base.replace(/\/$/, '')}/${path}`
          : `${base}${path}`;
      if (this.demoStyle === 'short') {
        if (this.demoPlatform === 'whatsapp') return `wa.me/${path}`;
        const u = full.replace(/^https:\/\//, '');
        return u.length > 36 ? `${u.slice(0, 18)}…` : u;
      }
      return full;
    },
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
.page--socials {
  min-height: 100%;
  background: #090807;
  color: #fafaf9;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
}

.page--socials :where(h1, h2, h3, h4) {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
}

/* ---- Top: warm mesh, no split hero ---- */
/* Header is `position: absolute` in App.vue — reserve space so the kicker/title clear it (see Measurements hero). */
.soc-top {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + 4.75rem + 3.25rem) 1.5rem 3.5rem;
  overflow: hidden;
}

.soc-top__mesh {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at 10% 20%, rgba(251, 146, 60, 0.22), transparent 55%),
    radial-gradient(ellipse 60% 50% at 90% 10%, rgba(244, 63, 94, 0.14), transparent 45%),
    radial-gradient(ellipse 50% 40% at 70% 80%, rgba(52, 211, 153, 0.08), transparent 50%),
    linear-gradient(165deg, #12100e 0%, #090807 45%);
  pointer-events: none;
}

.soc-top__mesh::after {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.15;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

.soc-top__inner {
  position: relative;
  z-index: 1;
  max-width: min(1120px, 94vw);
  margin: 0 auto;
  text-align: center;
}

.soc-top__kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(251, 146, 60, 0.9);
  margin: 0 0 1.25rem;
}

.soc-top__title {
  margin: 0 0 1.25rem;
  padding: 0;
}

.soc-top__title-line {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.75rem, 10vw, 4.25rem);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 1;
  display: block;
  background: linear-gradient(120deg, #fff7ed 0%, #fed7aa 35%, #fb7185 55%, #f97316 85%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.soc-top__deck {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  line-height: 1.65;
  color: rgba(255, 251, 245, 0.72);
  margin: 0 auto;
  max-width: 42rem;
}

/* ---- Steps strip (same idea as Measurements) ---- */
.soc-strip {
  position: relative;
  z-index: 2;
  margin-top: -0.5rem;
  padding: 0 1.25rem 2.25rem;
}

.soc-strip__inner {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.35);
}

.soc-strip__item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0 0.5rem;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.soc-strip__item:last-child {
  border-right: none;
}

.soc-strip__num {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #fb923c;
}

.soc-strip__label {
  font-family: 'Raleway', sans-serif;
  font-size: 1.0625rem;
  font-weight: 700;
  color: #fafafa;
}

.soc-strip__hint {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.45);
}

/* ---- Main column ---- */
.soc-page {
  padding: 1rem 1.25rem calc(env(safe-area-inset-bottom, 0px) + 4.5rem);
  background:
    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26, 188, 156, 0.06), transparent 50%),
    linear-gradient(180deg, #090807 0%, #0c0a09 35%, #090807 100%);
}

.soc-page__inner {
  max-width: 1120px;
  margin: 0 auto;
}

/* ---- Site preview: dashboard vs Day template ---- */
.soc-site {
  padding: 0 0 3rem;
}

.soc-site__intro {
  max-width: 40rem;
  margin: 0 auto clamp(1.75rem, 4vw, 2.5rem);
  text-align: center;
}

.soc-site__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 3vw, 1.6rem);
  font-weight: 700;
  color: #fafaf9;
  margin: 0 0 0.5rem;
  letter-spacing: -0.02em;
}

.soc-site__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: rgba(255, 251, 245, 0.55);
  margin: 0;
}

.soc-site__compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.75rem, 4vw, 2.75rem);
  align-items: start;
}

.soc-site__col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.soc-site__col-head {
  text-align: left;
}

.soc-site__col-title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.1rem, 2.2vw, 1.25rem);
  font-weight: 700;
  color: #fafaf9;
  margin: 0 0 0.4rem;
  letter-spacing: -0.02em;
}

.soc-site__col-sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.55;
  color: rgba(255, 251, 245, 0.5);
  margin: 0;
  max-width: 36rem;
}

/* Phone frame — mirrors Model Card overview `.model-card-overview-device` */
.soc-site__device {
  min-width: 0;
  width: 100%;
  max-width: 390px;
  justify-self: start;
  padding: clamp(0.25rem, 1.5vw, 0.35rem);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 28px 56px rgba(0, 0, 0, 0.42);
  box-sizing: border-box;
}

.soc-site__device :deep(.dashboard-mobile-model-card) {
  width: 100%;
  max-width: 100%;
  border-radius: 22px;
  overflow: hidden;
}

.soc-site__preview {
  width: 100%;
  max-width: 420px;
  justify-self: start;
}

/* ---- Pillars ---- */
.soc-pillars {
  padding: 0 0 3rem;
}

.soc-pillars__wrap {
  max-width: none;
  margin: 0;
}

.soc-pillars__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.25rem, 2.5vw, 1.45rem);
  font-weight: 700;
  text-align: center;
  margin: 0 0 2rem;
  color: #fafaf9;
  letter-spacing: -0.02em;
}

.soc-pillars__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.soc-pillar {
  position: relative;
  padding: 1.35rem 1.25rem 1.35rem 1.5rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.soc-pillar__mark {
  position: absolute;
  left: 0;
  top: 0.85rem;
  bottom: 0.85rem;
  width: 3px;
  border-radius: 2px;
  background: linear-gradient(180deg, #fb923c 0%, #f43f5e 100%);
}

.soc-pillar__name {
  font-family: 'Raleway', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: #fff7ed;
}

.soc-pillar__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.55;
  color: rgba(255, 251, 245, 0.62);
  margin: 0;
}

/* ---- Lab ---- */
.soc-lab {
  padding: 0 0 3rem;
}

.soc-lab__intro {
  max-width: 48rem;
  margin: 0 auto 1.5rem;
  text-align: center;
}

.soc-lab__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: #fafaf9;
}

.soc-lab__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 251, 245, 0.55);
  margin: 0;
  line-height: 1.55;
}

.soc-lab__panel {
  max-width: 720px;
  margin: 0 auto;
  padding: 1.5rem 1.35rem;
  border-radius: 16px;
  background: #0c0a09;
  border: 1px solid rgba(251, 146, 60, 0.2);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.soc-lab__picker {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.15rem;
}

.soc-lab__chip {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 251, 245, 0.65);
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.soc-lab__chip--active {
  border-color: rgba(251, 146, 60, 0.55);
  background: rgba(251, 146, 60, 0.12);
  color: #ffedd5;
}

.soc-lab__chip:focus-visible {
  outline: 2px solid rgba(251, 146, 60, 0.6);
  outline-offset: 2px;
}

.soc-lab__mono {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.06);
  margin-bottom: 1rem;
}

.soc-lab__mono-label {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 251, 245, 0.4);
  margin-bottom: 0.35rem;
}

.soc-lab__mono-val {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: #fdba74;
  word-break: break-all;
  line-height: 1.45;
}

.soc-lab__seg-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 1rem;
}

.soc-lab__seg-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 251, 245, 0.45);
}

.soc-lab__seg {
  display: inline-flex;
  padding: 0.2rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.soc-lab__seg-btn {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.4rem 0.9rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 251, 245, 0.5);
  cursor: pointer;
}

.soc-lab__seg-btn--on {
  background: rgba(244, 63, 94, 0.25);
  color: #ffe4e6;
}

.soc-lab__seg-btn:focus-visible {
  outline: 2px solid rgba(244, 63, 95, 0.55);
  outline-offset: 2px;
}

.soc-lab__out {
  margin: 0 0 0.65rem;
  padding: 0.85rem 1rem;
  border-radius: 10px;
  background: rgba(52, 211, 153, 0.06);
  border: 1px solid rgba(52, 211, 153, 0.2);
  font-size: 0.8125rem;
  line-height: 1.5;
}

.soc-lab__out-k {
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  color: rgba(255, 251, 245, 0.85);
  margin-right: 0.5rem;
}

.soc-lab__out-v {
  font-family: 'DM Sans', sans-serif;
  color: #fde68a;
  word-break: break-all;
}

.soc-lab__hint {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 251, 245, 0.38);
  margin: 0;
}

/* ---- All platforms ---- */
.soc-all {
  padding: 0 0 2.5rem;
  text-align: center;
}

.soc-all__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  margin: 0 0 0.35rem;
  color: #fafaf9;
}

.soc-all__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: rgba(255, 251, 245, 0.48);
  margin: 0 0 1.25rem;
}

.soc-all__tags {
  list-style: none;
  margin: 0 auto;
  padding: 0;
  max-width: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.45rem 0.5rem;
}

.soc-all__tag {
  display: inline-block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  color: rgba(255, 251, 245, 0.75);
  background: rgba(255, 255, 255, 0.05);
  border: 1px dashed rgba(251, 146, 60, 0.35);
}

/* ---- Footer CTA: match Measurements ---- */
.meas-foot {
  padding-top: 0.5rem;
}

.meas-footnote {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.42);
  margin: 0 0 1.75rem;
  max-width: 52rem;
}

.meas-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
}

.meas-cta__btn {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  color: #0a0a0a;
  background: #ffffff;
  text-decoration: none;
  padding: 0.8rem 1.65rem;
  border-radius: 999px;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.meas-cta__btn:hover {
  background: rgba(255, 255, 255, 0.9);
  transform: translateY(-1px);
}

.meas-cta__link {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
  padding-bottom: 0.1em;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.meas-cta__link:hover {
  color: #ffffff;
  border-bottom-color: rgba(255, 255, 255, 0.55);
}

@media (max-width: 900px) {
  .soc-site__intro {
    max-width: min(36rem, 100%);
    padding-inline: 0.25rem;
  }

  .soc-site__compare {
    grid-template-columns: 1fr;
  }

  .soc-site__col-head {
    text-align: center;
  }

  .soc-site__col-sub {
    margin-left: auto;
    margin-right: auto;
  }

  .soc-site__device {
    justify-self: center;
    max-width: min(390px, 100%);
  }

  .soc-site__preview {
    justify-self: center;
    max-width: min(400px, 100%);
  }

  .soc-strip__inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .soc-strip__item {
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    padding-bottom: 1rem;
  }

  .soc-strip__item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  .soc-pillars__list {
    grid-template-columns: 1fr;
  }
}
</style>
