<template>
  <div class="marketing-placeholder" data-scroll-reveal>
    <h1 class="marketing-placeholder__title">{{ title }}</h1>
    <p class="marketing-placeholder__lead">This page is coming soon.</p>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';

export default {
  name: 'MarketingPlaceholderView',
  mounted() {
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
  },
  computed: {
    title() {
      return this.$route.meta?.title || 'Page';
    },
  },
};
</script>

<style scoped>
.marketing-placeholder {
  min-height: 60vh;
  padding: 8rem 1.5rem 4rem;
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.marketing-placeholder__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.75rem, 4vw, 2.25rem);
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 1rem;
}

.marketing-placeholder__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}
</style>
