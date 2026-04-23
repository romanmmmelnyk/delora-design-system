<template>
  <div class="subdemo">
    <div class="subdemo__search" role="search" aria-label="Preview your Delora site URL">
      <label class="subdemo__label" for="subdemo-input">Your subdomain</label>
      <div class="subdemo__field-wrap">
        <span class="subdemo__icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" stroke-linecap="round" />
          </svg>
        </span>
        <input
          id="subdemo-input"
          class="subdemo__input"
          type="text"
          inputmode="text"
          autocomplete="off"
          spellcheck="false"
          maxlength="40"
          :value="slugInput"
          placeholder="your-name"
          aria-describedby="subdemo-hint"
          @input="onSlugInput"
        />
        <span class="subdemo__suffix" aria-hidden="true">{{ baseDomain }}</span>
      </div>
      <p id="subdemo-hint" class="subdemo__hint">
        This is a preview. The exact hostname and availability are set when you publish from the dashboard.
      </p>
    </div>

    <div class="subdemo__browser" aria-label="Preview of your public site in a browser window">
      <div class="subdemo__chrome">
        <div class="subdemo__dots" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div class="subdemo__urlbar">
          <span class="subdemo__lock" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
          </span>
          <span class="subdemo__url">{{ previewUrl }}</span>
        </div>
      </div>

      <div class="subdemo__viewport">
        <!-- Snapshot styled like `day` template (site-engine day.renderer.ts / DayTemplateSocialPreview.vue) -->
        <div class="subdemo__site">
          <div class="subdemo__site-scroll">
            <header class="subdemo__day-topbar">
              <div class="subdemo__day-topbar-inner">
                <div class="subdemo__day-brand">
                  <small>Daylight Story</small>
                  <span class="subdemo__day-brand-name">{{ displayName }}</span>
                </div>
                <nav class="subdemo__day-nav" aria-label="Section navigation (preview)">
                  <span>Vision</span>
                  <span>Gallery</span>
                  <span>Book</span>
                </nav>
              </div>
            </header>

            <section class="subdemo__day-hero">
              <div class="subdemo__day-hero-bg" aria-hidden="true" />
              <div class="subdemo__day-shell">
                <div class="subdemo__day-grid">
                  <div class="subdemo__day-glass">
                    <span class="subdemo__day-eyebrow">{{ locationLine }}</span>
                    <h2 class="subdemo__day-h1">{{ displayName }}</h2>
                    <p class="subdemo__day-lead">{{ dayLead }}</p>
                    <div class="subdemo__day-socials" aria-label="Social links">
                      <span
                        v-for="s in previewSocials"
                        :key="s.id"
                        class="subdemo__day-social"
                      >
                        <svg class="subdemo__day-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                          <path fill="currentColor" :d="s.path" />
                        </svg>
                      </span>
                    </div>
                    <div class="subdemo__day-actions">
                      <span class="subdemo__day-btn subdemo__day-btn--primary">Book</span>
                      <span class="subdemo__day-btn">Gallery</span>
                    </div>
                  </div>
                  <div class="subdemo__day-visual">
                    <div class="subdemo__day-portrait">
                      <img
                        :src="heroImageSrc"
                        alt=""
                        width="800"
                        height="1000"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <p class="subdemo__site-caption">Day template — aligned with our site renderer preview.</p>
      </div>
    </div>

    <p class="subdemo__custom-foot">
      <span class="subdemo__custom-foot-label">Custom domain</span>
      <span class="subdemo__custom-foot-soon">Coming soon</span>
      <span class="subdemo__custom-foot-example" aria-hidden="true">·</span>
      <span class="subdemo__custom-foot-url">e.g. https://www.jennie-kim.com</span>
    </p>
  </div>
</template>

<script>
/** Public site host used in marketing copy (slug.<domain>). */
const BASE_DOMAIN = 'delora.studio';

/** Same default lead as `day.renderer.ts` DAY_GENERIC_EN_COPY.fallbackLead. */
const DAY_LEAD =
  'Professional portfolio for editorial, commercial, runway, and bridal work — clear, confident, and easy to book.';

/** SVG paths from DayTemplateSocialPreview (Simple Icons). */
const SOCIAL_PATH = {
  instagram:
    'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
  tiktok:
    'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
};

function sanitizeSlug(raw) {
  let s = String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return s.slice(0, 40);
}

export default {
  name: 'SubdomainSiteDemo',
  data() {
    return {
      slugInput: 'jennie',
      baseDomain: `.${BASE_DOMAIN}`,
      heroImageSrc: '/images/product/portfolio/model-jennie.webp',
    };
  },
  computed: {
    slug() {
      const s = sanitizeSlug(this.slugInput);
      return s || 'your-name';
    },
    previewUrl() {
      return `https://${this.slug}.${BASE_DOMAIN}/`;
    },
    displayName() {
      const s = this.slug;
      if (s === 'your-name') return 'Your name';
      return s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    },
    locationLine() {
      return 'Paris, France';
    },
    dayLead() {
      return DAY_LEAD;
    },
    previewSocials() {
      return [
        { id: 'instagram', path: SOCIAL_PATH.instagram },
        { id: 'tiktok', path: SOCIAL_PATH.tiktok },
        { id: 'x', path: SOCIAL_PATH.x },
      ];
    },
  },
  methods: {
    onSlugInput(e) {
      this.slugInput = sanitizeSlug(e.target.value);
    },
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Sora:wght@400;500;600;700&display=swap');

.subdemo {
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.subdemo__search {
  text-align: left;
}

.subdemo__label {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.85);
  margin-bottom: 0.65rem;
}

.subdemo__field-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.35rem 0.35rem 0.85rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.subdemo__field-wrap:focus-within {
  border-color: rgba(26, 188, 156, 0.45);
  box-shadow:
    0 0 0 3px rgba(26, 188, 156, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.subdemo__icon {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.35);
}

.subdemo__input {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  font-weight: 500;
  color: #fff;
  outline: none;
  padding: 0.5rem 0.25rem;
}

.subdemo__input::placeholder {
  color: rgba(255, 255, 255, 0.28);
}

.subdemo__suffix {
  flex-shrink: 0;
  padding: 0.5rem 0.85rem 0.5rem 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.45);
  user-select: none;
}

.subdemo__hint {
  margin: 0.65rem 0 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.42);
}

/* Browser chrome */
.subdemo__browser {
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(180deg, #1a1d24 0%, #12151a 100%);
  box-shadow:
    0 28px 64px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.subdemo__chrome {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(0, 0, 0, 0.25);
}

.subdemo__dots {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.subdemo__dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}

.subdemo__dots span:nth-child(1) {
  background: rgba(255, 95, 87, 0.85);
}
.subdemo__dots span:nth-child(2) {
  background: rgba(245, 191, 66, 0.85);
}
.subdemo__dots span:nth-child(3) {
  background: rgba(52, 199, 89, 0.75);
}

.subdemo__urlbar {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.65rem;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.subdemo__lock {
  flex-shrink: 0;
  color: rgba(52, 199, 89, 0.75);
  display: flex;
}

.subdemo__url {
  font-family: ui-monospace, 'SF Mono', Menlo, Monaco, monospace;
  font-size: 0.6875rem;
  color: rgba(255, 255, 255, 0.72);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Day template snapshot (see site-engine day.renderer.ts) */
.subdemo__viewport {
  position: relative;
  background: #fbf7f1;
  border-radius: 0 0 12px 12px;
  overflow: hidden;
}

.subdemo__viewport::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.4;
  background:
    linear-gradient(rgba(125, 86, 54, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(125, 86, 54, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse 90% 70% at 50% 30%, #000 25%, transparent 75%);
}

.subdemo__site {
  position: relative;
  z-index: 1;
  border-top: 1px solid rgba(78, 49, 28, 0.06);
}

.subdemo__site-scroll {
  max-height: min(420px, 62vh);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.subdemo__day-topbar {
  position: sticky;
  top: 0;
  z-index: 3;
  padding: 0.55rem 0;
  backdrop-filter: blur(14px);
  background: rgba(248, 243, 235, 0.92);
  border-bottom: 1px solid rgba(78, 49, 28, 0.08);
}

.subdemo__day-topbar-inner {
  padding: 0 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.55rem;
}

.subdemo__day-brand {
  display: grid;
  gap: 0.15rem;
  text-align: center;
  min-width: 0;
}

.subdemo__day-brand small {
  font-family: 'Sora', sans-serif;
  color: #9c4f28;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.6rem;
  font-weight: 700;
}

.subdemo__day-brand-name {
  font-family: 'Instrument Serif', serif;
  font-size: clamp(1.2rem, 3.8vw, 1.45rem);
  font-weight: 400;
  line-height: 1.05;
  color: #241813;
  overflow-wrap: anywhere;
}

.subdemo__day-nav {
  display: flex;
  flex-wrap: nowrap;
  gap: 0;
  width: 100%;
  padding: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(96, 60, 32, 0.1);
  font-family: 'Sora', sans-serif;
}

.subdemo__day-nav span {
  flex: 1 1 0;
  min-width: 0;
  text-align: center;
  padding: 0.4rem 0.1rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  font-size: clamp(0.58rem, 1.8vw, 0.68rem);
  line-height: 1.2;
  border-radius: 999px;
  color: #735f52;
}

.subdemo__day-hero {
  position: relative;
  min-height: 0;
}

.subdemo__day-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.55;
  background:
    radial-gradient(circle at 0% 0%, rgba(255, 215, 175, 0.65), transparent 26%),
    radial-gradient(circle at 90% 10%, rgba(242, 170, 114, 0.32), transparent 24%),
    radial-gradient(circle at 50% 100%, rgba(229, 194, 162, 0.52), transparent 30%),
    linear-gradient(180deg, #fbf7f1 0%, #f7efe4 48%, #f3e5d6 100%);
}

.subdemo__day-shell {
  position: relative;
  z-index: 1;
  width: 100%;
  margin: 0 auto;
  padding: 0.65rem 0.65rem 1rem;
}

.subdemo__day-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.65rem;
}

.subdemo__day-glass {
  font-family: 'Sora', sans-serif;
  background: rgba(255, 250, 243, 0.62);
  border: 1px solid rgba(88, 56, 30, 0.11);
  box-shadow: 0 20px 56px rgba(126, 82, 47, 0.12);
  backdrop-filter: blur(14px);
  border-radius: 18px;
  padding: 0.85rem 0.9rem 0.95rem;
}

.subdemo__day-eyebrow {
  display: block;
  color: #9c4f28;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.62rem;
  font-weight: 700;
  margin-bottom: 0.3rem;
}

.subdemo__day-h1 {
  margin: 0;
  font-family: 'Instrument Serif', serif;
  font-weight: 400;
  font-size: clamp(1.85rem, 5.5vw, 2.35rem);
  line-height: 0.95;
  color: #241813;
  max-width: 14ch;
}

.subdemo__day-lead {
  margin: 0.5rem 0 0;
  color: #735f52;
  font-size: 0.72rem;
  line-height: 1.6;
}

.subdemo__day-socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 0.65rem;
}

.subdemo__day-social {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.42);
  border: 1px solid rgba(96, 60, 32, 0.1);
  color: #735f52;
}

.subdemo__day-icon {
  width: 18px;
  height: 18px;
  display: block;
}

.subdemo__day-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.75rem;
}

.subdemo__day-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0 1rem;
  border-radius: 999px;
  font-family: 'Sora', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  border: 1px solid rgba(96, 60, 32, 0.1);
  background: rgba(255, 255, 255, 0.42);
  color: #241813;
}

.subdemo__day-btn--primary {
  color: #fff9f3;
  border: 0;
  background: linear-gradient(135deg, #db7d4a, #9c4f28);
  box-shadow: 0 10px 24px rgba(156, 79, 40, 0.2);
}

.subdemo__day-visual {
  border-radius: 18px;
  padding: 8px;
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.85), transparent 28%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.55), rgba(250, 241, 231, 0.58)),
    rgba(255, 250, 243, 0.62);
  border: 1px solid rgba(88, 56, 30, 0.11);
  box-shadow: 0 18px 48px rgba(126, 82, 47, 0.1);
}

.subdemo__day-portrait {
  border-radius: 14px;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  max-height: 200px;
  margin: 0 auto;
  max-width: 220px;
}

.subdemo__day-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 22%;
  display: block;
}

.subdemo__site-caption {
  margin: 0;
  padding: 0.5rem 0.65rem 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  line-height: 1.4;
  color: rgba(36, 24, 19, 0.45);
  text-align: center;
  background: rgba(248, 243, 235, 0.95);
  border-top: 1px solid rgba(78, 49, 28, 0.06);
  position: relative;
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .subdemo__site-scroll {
    scroll-behavior: auto;
  }
}

.subdemo__custom-foot {
  margin: 0;
  padding: 0 0.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.45);
  text-align: center;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.35rem 0.5rem;
}

.subdemo__custom-foot-label {
  color: rgba(255, 255, 255, 0.55);
  font-weight: 600;
}

.subdemo__custom-foot-soon {
  display: inline-block;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
  background: rgba(99, 102, 241, 0.2);
  border: 1px solid rgba(99, 102, 241, 0.32);
}

.subdemo__custom-foot-example {
  color: rgba(255, 255, 255, 0.25);
}

.subdemo__custom-foot-url {
  font-family: ui-monospace, 'SF Mono', Menlo, Monaco, monospace;
  font-size: 0.75rem;
  color: rgba(94, 234, 212, 0.65);
}

@media (max-width: 480px) {
  .subdemo__suffix {
    font-size: 0.75rem;
    padding-right: 0.5rem;
  }

  .subdemo__url {
    font-size: 0.625rem;
  }

  .subdemo__custom-foot {
    flex-direction: column;
    gap: 0.25rem;
  }

  .subdemo__custom-foot-example {
    display: none;
  }
}
</style>
