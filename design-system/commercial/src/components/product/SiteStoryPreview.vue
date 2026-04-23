<template>
  <section
    class="site-story-preview"
    :class="'site-story-preview--' + variant"
    :id="sectionId || undefined"
    :aria-labelledby="headingId"
    data-scroll-reveal
  >
    <h2 :id="headingId" class="site-story-preview__heading">{{ heading }}</h2>
    <p v-if="lead" class="site-story-preview__lead" v-html="lead" />
    <p v-else class="site-story-preview__lead">
      Build a polished model website from <strong>regular templates</strong> — quick to ship, easy to refresh. No dev
      team. Just you and a layout that matches your look.
    </p>
    <p class="plan-block__site-story-sr" aria-live="polite">{{ siteStorySrLabel }}</p>
    <div
      class="plan-block__site-visual"
      :class="{ 'plan-block__site-visual--invert-chrome': siteStoryInvertChrome }"
    >
      <div class="plan-block__site-bg-stack" aria-hidden="true">
        <img
          v-for="(slide, i) in siteStorySlides"
          :key="slide.src"
          :src="slide.src"
          alt=""
          class="plan-block__site-img"
          :class="{ 'plan-block__site-img--visible': i === siteStoryActiveIndex }"
          width="1920"
          height="1080"
          decoding="async"
        />
      </div>
      <div class="plan-block__site-mock" aria-hidden="true">
        <div class="plan-block__site-mock-inner">
          <header class="plan-block__site-mock-header">
            <div class="plan-block__site-mock-logo-wrap">
              <Transition name="plan-site-tagline">
                <p :key="siteStoryActiveIndex" class="plan-block__site-mock-logotype">{{ currentSiteLogotype }}</p>
              </Transition>
            </div>
            <nav class="plan-block__site-mock-nav">
              <span>Work</span>
              <span>About</span>
              <span>Contact</span>
            </nav>
            <span class="plan-block__site-mock-nav-book">Book</span>
            <span class="plan-block__site-mock-burger" aria-hidden="true">
              <span class="plan-block__site-mock-burger-line" />
              <span class="plan-block__site-mock-burger-line" />
              <span class="plan-block__site-mock-burger-line" />
            </span>
          </header>
          <div class="plan-block__site-mock-body">
            <div class="plan-block__site-mock-tagline-wrap">
              <Transition name="plan-site-tagline">
                <p :key="siteStoryActiveIndex" class="plan-block__site-mock-tagline">{{ currentSiteTagline }}</p>
              </Transition>
            </div>
          </div>
        </div>
      </div>
      <div class="plan-block__site-frame" aria-hidden="true" />
    </div>
    <div
      class="plan-block__site-carousel-controls"
      aria-label="Website preview slides"
      :style="{ '--site-story-ms': `${siteStoryRotateMs}ms` }"
    >
      <button
        v-for="(slide, i) in siteStorySlides"
        :key="slide.src"
        type="button"
        class="plan-block__site-carousel-dot"
        :class="{ active: siteStoryActiveIndex === i }"
        :aria-current="siteStoryActiveIndex === i ? 'true' : undefined"
        :aria-label="`Preview slide ${i + 1} of ${siteStorySlides.length}`"
        @click="onSiteStoryDotClick(i)"
      >
        <span
          v-if="siteStoryActiveIndex === i"
          :key="`progress-${siteStoryActiveIndex}-${siteStoryProgressTick}`"
          class="plan-block__site-carousel-dot-fill"
          aria-hidden="true"
        />
      </button>
    </div>
  </section>
</template>

<script>
const SITE_STORY_ROTATE_MS = 7000;

export default {
  name: 'SiteStoryPreview',
  props: {
    headingId: {
      type: String,
      required: true,
    },
    heading: {
      type: String,
      default: 'Your site, your story',
    },
    /** Anchor id for deep links (e.g. product page `#product-website`). */
    sectionId: {
      type: String,
      default: '',
    },
    variant: {
      type: String,
      default: 'lite',
      validator: (v) => v === 'lite' || v === 'product',
    },
    /** Optional HTML lead; when omitted, the default Lite-oriented copy is shown. */
    lead: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      siteStoryActiveIndex: 0,
      siteStoryTimer: null,
      siteStoryRotateMs: SITE_STORY_ROTATE_MS,
      siteStoryProgressTick: 0,
      siteStorySlides: [
        {
          src: '/images/plans/site-bg.webp',
          logotype: 'Nina Park',
          tagline: 'Power Your Experience',
        },
        {
          src: '/images/plans/site-bg-2.webp',
          logotype: 'Leo Hart',
          tagline: 'Your look, one link away.',
        },
        {
          src: '/images/plans/site-bg-3.webp',
          logotype: 'Mira Lane',
          tagline: 'Built for the booking moment.',
          invertChrome: true,
        },
      ],
    };
  },
  computed: {
    currentSiteTagline() {
      return this.siteStorySlides[this.siteStoryActiveIndex]?.tagline ?? 'Power Your Experience';
    },
    currentSiteLogotype() {
      return this.siteStorySlides[this.siteStoryActiveIndex]?.logotype ?? 'Nina Park';
    },
    siteStorySrLabel() {
      return `Preview ${this.siteStoryActiveIndex + 1} of ${this.siteStorySlides.length}`;
    },
    siteStoryInvertChrome() {
      return this.siteStorySlides[this.siteStoryActiveIndex]?.invertChrome === true;
    },
  },
  mounted() {
    this.startSiteStoryRotation();
  },
  beforeUnmount() {
    this.stopSiteStoryRotation();
  },
  methods: {
    startSiteStoryRotation() {
      this.stopSiteStoryRotation();
      if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const ms = this.siteStoryRotateMs;
      this.siteStoryTimer = window.setInterval(() => {
        this.siteStoryActiveIndex = (this.siteStoryActiveIndex + 1) % this.siteStorySlides.length;
        this.siteStoryProgressTick += 1;
      }, ms);
    },
    onSiteStoryDotClick(index) {
      this.siteStoryActiveIndex = index;
      this.siteStoryProgressTick += 1;
      this.startSiteStoryRotation();
    },
    stopSiteStoryRotation() {
      if (this.siteStoryTimer != null) {
        clearInterval(this.siteStoryTimer);
        this.siteStoryTimer = null;
      }
    },
  },
};
</script>

<style scoped src="./SiteStoryPreview.styles.css"></style>
