<template>
  <div class="sup-art" :class="{ 'sup-art--light': showReadingTheme && legalTheme === 'light' }">
    <div class="sup-art__ambient" aria-hidden="true" />

    <article class="sup-art__shell">
      <header class="sup-art__header">
        <div class="sup-art__toolbar">
          <router-link :to="backTo" class="sup-art__back">{{ backLabel }}</router-link>
          <LegalPageThemeToggle
            v-if="showReadingTheme"
            :theme="legalTheme"
            @toggle="toggleLegalTheme"
          />
        </div>
        <p class="sup-art__eyebrow">{{ eyebrow }}</p>
        <h1 class="sup-art__title">{{ title }}</h1>
        <div v-if="lead || $slots.actions" class="sup-art__intro">
          <p v-if="lead" class="sup-art__lead">{{ lead }}</p>
          <div v-if="$slots.actions" class="sup-art__header-actions">
            <slot name="actions" />
          </div>
        </div>
      </header>

      <div class="sup-art__body">
        <slot />
      </div>
    </article>
  </div>
</template>

<script>
import LegalPageThemeToggle from '../legal/LegalPageThemeToggle.vue';
import {
  applyLegalReadingLightMode,
  readLegalPageTheme,
  writeLegalPageTheme,
} from '../../utils/legalPageTheme.js';

export default {
  name: 'SupportArticleLayout',
  components: { LegalPageThemeToggle },
  props: {
    backTo: {
      type: [String, Object],
      default: '/support',
    },
    backLabel: {
      type: String,
      default: '← Support',
    },
    eyebrow: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    lead: {
      type: String,
      default: '',
    },
    /** When false, hide light/dark toggle and keep the default (dark) article chrome — e.g. Support → Legal & policies index. */
    showReadingTheme: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      legalTheme: 'dark',
    };
  },
  mounted() {
    if (this.showReadingTheme) {
      this.legalTheme = readLegalPageTheme();
    }
  },
  methods: {
    toggleLegalTheme() {
      if (!this.showReadingTheme) return;
      this.legalTheme = this.legalTheme === 'dark' ? 'light' : 'dark';
      writeLegalPageTheme(this.legalTheme);
      applyLegalReadingLightMode(this.legalTheme === 'light');
    },
  },
};
</script>

<style scoped>
.sup-art {
  position: relative;
  min-height: calc(100vh - 0px);
  padding: clamp(5.5rem, 12vw, 7rem) clamp(1.25rem, 4vw, 2rem) clamp(3rem, 8vw, 5rem);
  box-sizing: border-box;
}

.sup-art__ambient {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 45% at 50% -15%, rgba(120, 120, 140, 0.12), transparent 55%),
    #030304;
  z-index: 0;
}

.sup-art__shell {
  position: relative;
  z-index: 1;
  max-width: 42rem;
  margin: 0 auto;
}

.sup-art__header {
  margin-bottom: clamp(2rem, 5vw, 2.5rem);
}

.sup-art__toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.sup-art__back {
  display: inline-block;
  margin-bottom: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.2s ease;
}

.sup-art__back:hover {
  color: rgba(255, 255, 255, 0.85);
}

.sup-art__back:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 4px;
  border-radius: 4px;
}

.sup-art__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.sup-art__title {
  margin: 0 0 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.65rem, 4.5vw, 2.05rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #fff;
}

.sup-art__intro {
  padding-bottom: 1.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sup-art__lead {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.5);
}

.sup-art__header-actions {
  margin-top: 1.15rem;
}

.sup-art__body {
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 4vw, 2.25rem);
}

.sup-art--light .sup-art__ambient {
  background:
    radial-gradient(ellipse 70% 45% at 50% -15%, rgba(60, 80, 140, 0.08), transparent 55%),
    #f4f4f6;
}

.sup-art--light .sup-art__back {
  color: rgba(0, 0, 0, 0.45);
}

.sup-art--light .sup-art__back:hover {
  color: rgba(0, 0, 0, 0.82);
}

.sup-art--light .sup-art__back:focus-visible {
  outline-color: rgba(0, 0, 0, 0.35);
}

.sup-art--light .sup-art__eyebrow {
  color: rgba(0, 0, 0, 0.42);
}

.sup-art--light .sup-art__title {
  color: #111;
}

.sup-art--light .sup-art__intro {
  border-bottom-color: rgba(0, 0, 0, 0.1);
}

.sup-art--light .sup-art__lead {
  color: rgba(0, 0, 0, 0.58);
}
</style>

<!-- Descendant classes for default slot (slot content is not scoped to this component). -->
<style>
.sup-art .sup-art-block__title {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.95);
}

.sup-art .sup-art-block__text {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.sup-art .sup-art-block__text:last-child {
  margin-bottom: 0;
}

.sup-art .sup-art-list {
  margin: 0.35rem 0 0;
  padding: 0 0 0 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.sup-art .sup-art-list li {
  margin-bottom: 0.55rem;
}

.sup-art .sup-art-list li:last-child {
  margin-bottom: 0;
}

.sup-art .sup-art-list strong {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.62);
}

.sup-art .sup-art-inline {
  color: rgba(255, 255, 255, 0.72);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.sup-art .sup-art-inline:hover {
  color: #fff;
}

.sup-art .sup-art-footnote {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.32);
}

.sup-art--light .sup-art-block__title {
  color: rgba(0, 0, 0, 0.92);
}

.sup-art--light .sup-art-block__text {
  color: rgba(0, 0, 0, 0.62);
}

.sup-art--light .sup-art-list {
  color: rgba(0, 0, 0, 0.62);
}

.sup-art--light .sup-art-list strong {
  color: rgba(0, 0, 0, 0.78);
}

.sup-art--light .sup-art-block__text strong,
.sup-art--light .sup-art-block__text b {
  color: rgba(0, 0, 0, 0.82);
}

.sup-art--light .sup-art-inline {
  color: rgba(0, 0, 0, 0.72);
}

.sup-art--light .sup-art-inline:hover {
  color: #000;
}

.sup-art--light .sup-art-footnote {
  color: rgba(0, 0, 0, 0.45);
}
</style>
