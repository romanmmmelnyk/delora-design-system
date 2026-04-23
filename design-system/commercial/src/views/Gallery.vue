<template>
  <div class="gallery-page" ref="rootEl">
    <section
      ref="heroRef"
      class="g-hero"
      aria-labelledby="g-hero-heading"
      @mousemove="onHeroMouseMove"
      @mouseleave="onHeroMouseLeave"
    >
      <div class="g-hero__bg" aria-hidden="true">
        <div class="g-hero__bg-depth" />
        <div class="g-hero__bg-img" />
        <div class="g-hero__bg-vignette" />
      </div>
      <div class="g-hero__grid" aria-hidden="true" />

      <div class="gallery-page__inner g-hero__inner">
        <p class="g-eyebrow">Gallery</p>
        <h1 id="g-hero-heading" class="g-hero__title">
          One place.<br />
          Every frame.
        </h1>
        <p class="g-hero__lead">
          Your professional portfolio in one place — upload and organize your photos, create stunning galleries,
          and showcase your work to the world.
        </p>
        <p class="g-hero__hint" aria-hidden="true">
          <span class="g-hero__hint-line" />
          <span class="g-hero__hint-text">Scroll</span>
        </p>
      </div>
    </section>

    <section class="g-band" data-scroll-reveal>
      <div class="gallery-page__inner g-band__inner">
        <p class="g-band__kicker">What you get</p>
        <ul class="g-pillars" role="list">
          <li class="g-pillar">
            <span class="g-pillar__idx" aria-hidden="true">01</span>
            <div class="g-pillar__body">
              <h2 class="g-pillar__title">Organize</h2>
              <p class="g-pillar__text">
                Collections, tags, and folders — structure thousands of images the way you think, without the clutter.
              </p>
            </div>
          </li>
          <li class="g-pillar">
            <span class="g-pillar__idx" aria-hidden="true">02</span>
            <div class="g-pillar__body">
              <h2 class="g-pillar__title">Intelligence</h2>
              <p class="g-pillar__text">
                AI helps sort, surface, and describe shots so your portfolio stays searchable and ready to send.
              </p>
            </div>
          </li>
          <li class="g-pillar">
            <span class="g-pillar__idx" aria-hidden="true">03</span>
            <div class="g-pillar__body">
              <h2 class="g-pillar__title">Control</h2>
              <p class="g-pillar__text">
                Metadata, privacy, and presentation — one calm interface built for people who live behind the lens.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="g-editorial" data-scroll-reveal aria-labelledby="g-editorial-heading">
      <div class="g-editorial__bg" aria-hidden="true">
        <img
          class="g-editorial__img"
          src="/images/gallery/gallery-hero1.webp"
          alt=""
          loading="eager"
          decoding="async"
          fetchpriority="low"
        />
        <div class="g-editorial__scrim" />
      </div>
      <div class="gallery-page__inner g-editorial__content">
        <span class="g-editorial__rule" aria-hidden="true" />
        <p class="g-editorial__label">Gallery</p>
        <h2 id="g-editorial-heading" class="g-editorial__title">Show the work.</h2>
        <p class="g-editorial__lead">
          Upload, organize, and send — your eye stays on the frame, not the interface.
        </p>
      </div>
    </section>

    <section
      ref="parallaxBlockRef"
      class="g-type"
      :style="typeSectionStyle"
      aria-hidden="true"
    >
      <div class="gallery-page__inner g-type__inner">
        <span class="g-type__word">Focus</span>
      </div>
    </section>

    <section class="g-strip-wrap" data-scroll-reveal aria-labelledby="g-strip-heading">
      <div class="gallery-page__inner g-strip-head">
        <h2 id="g-strip-heading" class="g-strip__title">Move through the set</h2>
        <p class="g-strip__sub">Drag or swipe — more frames, same quiet UI.</p>
      </div>
      <div
        ref="stripScrollRef"
        class="g-strip"
        role="region"
        aria-label="Sample gallery frames"
        tabindex="0"
        @pointerdown="onStripPointerDown"
        @pointermove="onStripPointerMove"
        @pointerup="onStripPointerUp"
        @pointercancel="onStripPointerUp"
      >
        <figure
          v-for="(img, idx) in stripImages"
          :key="img.src"
          class="g-strip__figure"
          @mousemove="(e) => onStripMove(e)"
          @mouseleave="onStripLeave"
          @click="onStripFigureClick($event, img.src)"
        >
          <div class="g-strip__tilt">
            <img
              :src="img.src"
              :alt="img.alt"
              class="g-strip__img"
              draggable="false"
              :loading="idx < stripEagerCount ? 'eager' : 'lazy'"
              decoding="async"
              sizes="(max-width: 899px) 68vw, 240px"
              :fetchpriority="stripFetchPriority(idx)"
            />
          </div>
          <figcaption class="g-strip__cap">{{ img.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="g-closer" data-scroll-reveal aria-labelledby="g-closer-heading">
      <div class="gallery-page__inner g-closer__inner">
        <p id="g-closer-heading" class="g-closer__line">
          Built for models and clients who care how the work feels — not how busy the dashboard looks.
        </p>
        <div class="g-closer__actions">
          <router-link to="/signup" class="g-btn g-btn--signup">Sign up</router-link>
          <router-link to="/product" class="g-btn g-btn--ghost">Explore product</router-link>
        </div>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="lightboxSrc"
        class="g-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Enlarged photo"
        @click.self="closeLightbox"
      >
        <button type="button" class="g-lightbox__close" aria-label="Close" @click="closeLightbox">
          ×
        </button>
        <img :src="lightboxSrc" alt="" class="g-lightbox__img" fetchpriority="high" decoding="async" />
      </div>
    </Teleport>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';

/** First N strip cards load without lazy (horizontal strip is in view after scroll). */
const STRIP_EAGER_COUNT = 6;

const STRIP = [
  { src: '/images/gallery/hero/model1.jpg', alt: 'Portfolio frame 1', caption: 'Polaroid tone' },
  { src: '/images/gallery/hero/model2.jpg', alt: 'Portfolio frame 2', caption: 'Natural light' },
  { src: '/images/gallery/hero/model3.jpg', alt: 'Portfolio frame 3', caption: 'Editorial' },
  { src: '/images/gallery/hero/model4.jpg', alt: 'Portfolio frame 4', caption: 'Contrast' },
  { src: '/images/gallery/hero/model5.jpg', alt: 'Portfolio frame 5', caption: 'Soft grade' },
  { src: '/images/gallery/hero/model6.jpg', alt: 'Portfolio frame 6', caption: 'Full frame' },
  { src: '/images/gallery/model1.jpg', alt: 'Gallery frame 7', caption: 'Set A' },
  { src: '/images/gallery/model2.jpg', alt: 'Gallery frame 8', caption: 'Set B' },
  { src: '/images/gallery/model7.jpg', alt: 'Gallery frame 9', caption: 'Set C' },
  { src: '/images/gallery/model9.jpg', alt: 'Gallery frame 10', caption: 'Set D' },
  { src: '/images/gallery/model10.jpg', alt: 'Gallery frame 11', caption: 'Set E' },
  { src: '/images/gallery/moswl8.jpg', alt: 'Gallery frame 12', caption: 'Set F' },
];

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

export default {
  name: 'Gallery',
  data() {
    return {
      stripEagerCount: STRIP_EAGER_COUNT,
      stripImages: STRIP,
      reducedMotion: false,
      typeShift: 0,
      lightboxSrc: null,
      _scrollRevealCleanup: null,
      _onScroll: null,
      _ro: null,
      _onScrollRaf: null,
      _scrollTicking: false,
      _onKey: null,
      _heroMouseRaf: null,
      _pendingHero: null,
      _stripTiltRaf: null,
      _stripTiltPending: null,
      _typeParallaxActive: false,
      _typeParallaxIo: null,
      stripDragActive: false,
      stripDragMoved: false,
      stripDragBlockClick: false,
      _stripDragPointerId: null,
      _stripDragStartX: 0,
      _stripDragStartScroll: 0,
      _stripDragBlockClear: null,
      _preloadLinks: [],
    };
  },
  computed: {
    typeSectionStyle() {
      if (this.reducedMotion) return {};
      return { '--g-type-shift': `${this.typeShift}px` };
    },
  },
  mounted() {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.injectImagePreloads();
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      if (!this.reducedMotion) {
        this._onScroll = () => {
          if (!this._typeParallaxActive) return;
          this.scheduleScrollParallax();
        };
        window.addEventListener('scroll', this._onScroll, { passive: true });
        this._ro = new ResizeObserver(() => {
          if (!this._typeParallaxActive) return;
          this.scheduleScrollParallax();
        });
        const parallaxEl = this.$refs.parallaxBlockRef;
        if (parallaxEl) {
          this._ro.observe(parallaxEl);
          this._typeParallaxIo = new IntersectionObserver(
            (entries) => {
              const e = entries[0];
              if (!e) return;
              this._typeParallaxActive = e.isIntersecting;
              if (this._typeParallaxActive) this.scheduleScrollParallax();
            },
            { root: null, rootMargin: '160px 0px 160px 0px', threshold: 0 }
          );
          this._typeParallaxIo.observe(parallaxEl);
        }
      }
    });
    this._onKey = (e) => {
      if (e.key === 'Escape' && this.lightboxSrc) this.closeLightbox();
    };
    window.addEventListener('keydown', this._onKey);
  },
  beforeUnmount() {
    this._preloadLinks.forEach((link) => link.remove());
    this._preloadLinks = [];
    this._scrollRevealCleanup?.();
    if (this._onScroll) window.removeEventListener('scroll', this._onScroll);
    if (this._onScrollRaf != null) cancelAnimationFrame(this._onScrollRaf);
    if (this._heroMouseRaf != null) cancelAnimationFrame(this._heroMouseRaf);
    if (this._stripTiltRaf != null) cancelAnimationFrame(this._stripTiltRaf);
    this._typeParallaxIo?.disconnect();
    this._ro?.disconnect();
    window.removeEventListener('keydown', this._onKey);
    document.body.style.overflow = '';
    if (this._stripDragBlockClear != null) clearTimeout(this._stripDragBlockClear);
    this.endStripDrag(true);
  },
  methods: {
    injectImagePreloads() {
      const add = (href) => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = href;
        document.head.appendChild(link);
        this._preloadLinks.push(link);
      };
      add('/images/gallery/gallery-hero.jpg');
      for (let i = 0; i < STRIP_EAGER_COUNT; i++) {
        add(STRIP[i].src);
      }
    },
    stripFetchPriority(idx) {
      if (idx === 0) return 'high';
      if (idx < this.stripEagerCount) return 'low';
      return undefined;
    },
    scheduleScrollParallax() {
      if (this.reducedMotion) return;
      if (this._scrollTicking) return;
      this._scrollTicking = true;
      this._onScrollRaf = requestAnimationFrame(() => {
        this._onScrollRaf = null;
        this._scrollTicking = false;
        this.updateTypeParallax();
      });
    },
    onHeroMouseMove(e) {
      if (this.reducedMotion) return;
      const el = this.$refs.heroRef;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      this._pendingHero = { nx, ny };
      if (this._heroMouseRaf != null) return;
      this._heroMouseRaf = requestAnimationFrame(() => {
        this._heroMouseRaf = null;
        const p = this._pendingHero;
        const hero = this.$refs.heroRef;
        if (!p || !hero) return;
        hero.style.setProperty('--g-nx', p.nx.toFixed(4));
        hero.style.setProperty('--g-ny', p.ny.toFixed(4));
      });
    },
    onHeroMouseLeave() {
      if (this._heroMouseRaf != null) {
        cancelAnimationFrame(this._heroMouseRaf);
        this._heroMouseRaf = null;
      }
      this._pendingHero = null;
      const hero = this.$refs.heroRef;
      if (hero) {
        hero.style.setProperty('--g-nx', '0');
        hero.style.setProperty('--g-ny', '0');
      }
    },
    updateTypeParallax() {
      const el = this.$refs.parallaxBlockRef;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > vh) return;
      const center = rect.top + rect.height / 2;
      const t = 1 - center / (vh + rect.height * 0.5);
      const clamped = clamp(t, 0, 1);
      this.typeShift = (clamped - 0.5) * 64;
    },
    onStripPointerDown(e) {
      if (e.pointerType === 'touch') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const el = this.$refs.stripScrollRef;
      if (!el) return;
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        return;
      }
      this.stripDragActive = true;
      this.stripDragMoved = false;
      this._stripDragPointerId = e.pointerId;
      this._stripDragStartX = e.clientX;
      this._stripDragStartScroll = el.scrollLeft;
      el.classList.add('g-strip--dragging');
    },
    onStripPointerMove(e) {
      if (!this.stripDragActive || e.pointerId !== this._stripDragPointerId) return;
      const el = this.$refs.stripScrollRef;
      if (!el) return;
      const dx = e.clientX - this._stripDragStartX;
      if (Math.abs(dx) > 3) this.stripDragMoved = true;
      el.scrollLeft = this._stripDragStartScroll - dx;
    },
    onStripPointerUp(e) {
      if (!this.stripDragActive || e.pointerId !== this._stripDragPointerId) return;
      this.endStripDrag(false);
    },
    endStripDrag(fromUnmount) {
      if (!this.stripDragActive && !fromUnmount) return;
      const el = this.$refs.stripScrollRef;
      const pid = this._stripDragPointerId;
      const hadMove = this.stripDragMoved;
      this.stripDragActive = false;
      this.stripDragMoved = false;
      this._stripDragPointerId = null;
      if (el) {
        el.classList.remove('g-strip--dragging');
        if (pid != null) {
          try {
            el.releasePointerCapture(pid);
          } catch {
            /* already released */
          }
        }
      }
      if (hadMove && !fromUnmount) {
        this.stripDragBlockClick = true;
        if (this._stripDragBlockClear != null) clearTimeout(this._stripDragBlockClear);
        this._stripDragBlockClear = setTimeout(() => {
          this.stripDragBlockClick = false;
          this._stripDragBlockClear = null;
        }, 400);
      }
    },
    onStripFigureClick(e, src) {
      if (this.stripDragBlockClick) {
        this.stripDragBlockClick = false;
        if (this._stripDragBlockClear != null) {
          clearTimeout(this._stripDragBlockClear);
          this._stripDragBlockClear = null;
        }
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      this.openLightbox(src);
    },
    onStripMove(e) {
      if (this.stripDragActive) return;
      if (this.reducedMotion) return;
      const tilt = e.currentTarget.querySelector?.('.g-strip__tilt');
      if (!tilt) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const rx = y * -11;
      const ry = x * 13;
      this._stripTiltPending = { tilt, rx, ry };
      if (this._stripTiltRaf != null) return;
      this._stripTiltRaf = requestAnimationFrame(() => {
        this._stripTiltRaf = null;
        const p = this._stripTiltPending;
        if (!p?.tilt) return;
        p.tilt.style.setProperty('--strip-rx', `${p.rx}deg`);
        p.tilt.style.setProperty('--strip-ry', `${p.ry}deg`);
      });
    },
    onStripLeave(e) {
      const tilt = e.currentTarget.querySelector?.('.g-strip__tilt');
      if (!tilt) return;
      tilt.style.setProperty('--strip-rx', '0deg');
      tilt.style.setProperty('--strip-ry', '0deg');
    },
    openLightbox(src) {
      this.lightboxSrc = src;
      document.body.style.overflow = 'hidden';
    },
    closeLightbox() {
      this.lightboxSrc = null;
      document.body.style.overflow = '';
    },
  },
};
</script>

<style scoped>
.gallery-page {
  min-height: 100%;
  background: #030304;
  color: rgba(255, 255, 255, 0.92);
}

.gallery-page__inner {
  width: 100%;
  max-width: 1120px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
}

/* —— Hero —— */
.g-hero {
  --g-nx: 0;
  --g-ny: 0;
  position: relative;
  min-height: min(64vh, 580px);
  display: flex;
  align-items: center;
  padding: calc(env(safe-area-inset-top, 0px) + 5.5rem) 0 1rem;
  overflow: hidden;
}

.g-hero__bg {
  position: absolute;
  inset: -10% -6% -14%;
  pointer-events: none;
}

.g-hero__bg-depth {
  position: absolute;
  inset: 0;
  background-image: url('/images/gallery/gallery-hero.jpg');
  background-size: cover;
  background-position: 50% 42%;
  opacity: 0.35;
  filter: blur(1px) brightness(0.55) saturate(1.05);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
  transform: translate3d(calc(var(--g-nx) * 14.4px), calc(var(--g-ny) * 9.88px), 0) scale(1.14);
}

.g-hero__bg-img {
  position: absolute;
  inset: 0;
  background-image: url('/images/gallery/gallery-hero.jpg');
  background-size: cover;
  background-position: 50% 42%;
  filter: brightness(0.44) saturate(0.88);
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
  transform: translate3d(calc(var(--g-nx) * -32px), calc(var(--g-ny) * -26px), 0) scale(1.09);
}

.g-hero__bg-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at 50% 40%, transparent 0%, rgba(3, 3, 4, 0.5) 55%, #030304 100%),
    linear-gradient(180deg, rgba(3, 3, 4, 0.2) 0%, #030304 92%);
}

.g-hero__grid {
  position: absolute;
  inset: 0;
  opacity: 0.06;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 65% at 50% 45%, black 20%, transparent 75%);
  pointer-events: none;
}

.g-hero__inner {
  position: relative;
  z-index: 1;
  text-align: center;
}

.g-eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.88);
  margin: 0 0 1.25rem;
}

.g-hero__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(2.35rem, 7vw, 4rem);
  line-height: 1.02;
  letter-spacing: -0.045em;
  margin: 0 0 1.25rem;
  color: #fff;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
  transform: translate3d(calc(var(--g-nx) * -1.92px), calc(var(--g-ny) * -1.3px), 0);
}

.g-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2.1vw, 1.125rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  max-width: 38rem;
  margin: 0 auto;
}

.g-hero__hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.5rem;
  opacity: 0.55;
}

.g-hero__hint-line {
  width: 1px;
  height: 2.25rem;
  background: linear-gradient(180deg, rgba(26, 188, 156, 0.5), transparent);
}

.g-hero__hint-text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

/* —— Pillars —— */
.g-band {
  padding: 0.75rem 0 4rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.g-band__inner {
  padding-top: 0;
}

.g-band__kicker {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin: 0 0 2rem;
}

.g-pillars {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2rem;
}

@media (min-width: 840px) {
  .g-pillars {
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5rem;
  }
}

.g-pillar {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.g-pillar__idx {
  font-family: 'Raleway', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(26, 188, 156, 0.55);
  letter-spacing: 0.08em;
  padding-top: 0.2rem;
  flex-shrink: 0;
}

.g-pillar__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin: 0 0 0.5rem;
  color: rgba(255, 255, 255, 0.95);
}

.g-pillar__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

/* —— Editorial band (pillars → Focus) —— */
.g-editorial {
  position: relative;
  min-height: min(58vh, 700px);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.g-editorial__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.g-editorial__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 42%;
  transform: scale(1.02);
}

.g-editorial__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    185deg,
    rgba(3, 3, 4, 0.15) 0%,
    rgba(3, 3, 4, 0.35) 38%,
    rgba(3, 3, 4, 0.72) 72%,
    #030304 100%
  );
}

.g-editorial__content {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 5rem 1.25rem 2.75rem;
}

.g-editorial__rule {
  display: block;
  width: 2.75rem;
  height: 2px;
  background: linear-gradient(90deg, rgba(26, 188, 156, 0.95), rgba(26, 188, 156, 0.2));
  margin: 0 0 1.35rem;
  border-radius: 1px;
}

.g-editorial__label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.92);
  margin: 0 0 0.85rem;
}

.g-editorial__title {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 7vw, 3.75rem);
  line-height: 1.02;
  letter-spacing: -0.045em;
  color: #fff;
  margin: 0 0 1.1rem;
  max-width: 12ch;
  text-wrap: balance;
}

.g-editorial__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2vw, 1.125rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.76);
  margin: 0;
  max-width: 30rem;
}

@media (max-width: 560px) {
  .g-editorial {
    min-height: min(68vh, 560px);
  }

  .g-editorial__content {
    padding-top: 6rem;
  }
}

/* —— Type —— */
.g-type {
  position: relative;
  padding: 2rem 0 2.5rem;
  overflow: hidden;
  --g-type-shift: 0px;
}

.g-type__inner {
  display: flex;
  justify-content: center;
}

.g-type__word {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: clamp(3.5rem, 18vw, 11rem);
  line-height: 1;
  letter-spacing: -0.06em;
  color: rgba(72, 74, 86, 0.55);
  user-select: none;
  transform: translateY(var(--g-type-shift));
  transition: transform 0.12s linear;
  will-change: transform;
}

/* —— Strip —— */
.g-strip-wrap {
  padding: 1rem 0 4.5rem;
}

.g-strip-head {
  margin-bottom: 1.75rem;
}

.g-strip__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  margin: 0 0 0.5rem;
}

.g-strip__sub {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
}

.g-strip {
  display: flex;
  gap: 0.85rem;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 1.25rem 1.25rem 1.75rem;
  margin: 0 -1.25rem;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: 1.25rem;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(26, 188, 156, 0.35) transparent;
  outline: none;
  cursor: grab;
  touch-action: pan-x;
}

.g-strip.g-strip--dragging {
  cursor: grabbing;
  user-select: none;
}

.g-strip.g-strip--dragging .g-strip__img {
  pointer-events: none;
}

.g-strip:focus-visible {
  box-shadow: inset 0 0 0 1px rgba(26, 188, 156, 0.45);
  border-radius: 12px;
}

.g-strip__figure {
  flex: 0 0 min(68vw, 260px);
  scroll-snap-align: center;
  margin: 0;
  perspective: 900px;
  cursor: zoom-in;
}

@media (min-width: 900px) {
  .g-strip__figure {
    flex: 0 0 240px;
  }
}

.g-strip__tilt {
  --strip-rx: 0deg;
  --strip-ry: 0deg;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #0a0a0f;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
  transition: box-shadow 0.2s ease;
  will-change: transform;
  transform: perspective(920px) rotateX(var(--strip-rx)) rotateY(var(--strip-ry));
}

.g-strip__figure:hover .g-strip__tilt {
  box-shadow: 0 28px 56px rgba(0, 0, 0, 0.55);
}

.g-strip__img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  vertical-align: middle;
}

.g-strip__cap {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.42);
  margin: 0.65rem 0 0;
  letter-spacing: 0.04em;
}

/* —— Closer —— */
.g-closer {
  padding: 4rem 0 calc(5rem + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: radial-gradient(ellipse 120% 80% at 50% 100%, rgba(255, 255, 255, 0.03), transparent 55%);
}

.g-closer__inner {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.g-closer__line {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.0625rem, 2.1vw, 1.1875rem);
  line-height: 1.62;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.78);
  max-width: 36rem;
  margin: 0 auto 2rem;
  text-wrap: balance;
}

.g-closer__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.875rem;
  justify-content: center;
  align-items: center;
}

.g-btn {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  padding: 0.7rem 1.5rem;
  border-radius: 999px;
  text-decoration: none;
  border: 1px solid transparent;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.g-btn--signup {
  background: #ffffff;
  color: #0a0a0c;
  border-color: rgba(255, 255, 255, 0.95);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.06) inset;
}

.g-btn--signup:hover {
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
  transform: translateY(-1px);
}

.g-btn--signup:active {
  transform: translateY(0);
}

.g-btn--ghost {
  border-color: rgba(255, 255, 255, 0.22);
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.03);
}

.g-btn--ghost:hover {
  border-color: rgba(255, 255, 255, 0.38);
  background: rgba(255, 255, 255, 0.07);
}

/* —— Lightbox —— */
.g-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(2, 2, 4, 0.92);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  animation: g-fade-in 0.2s ease;
}

@keyframes g-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.g-lightbox__img {
  max-width: min(96vw, 1100px);
  max-height: min(88vh, 900px);
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.6);
}

.g-lightbox__close {
  position: fixed;
  top: 1.25rem;
  right: 1.25rem;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.2s ease;
}

.g-lightbox__close:hover {
  background: rgba(255, 255, 255, 0.16);
}

@media (prefers-reduced-motion: reduce) {
  .g-hero__bg-img,
  .g-hero__bg-depth,
  .g-hero__title {
    transform: none !important;
  }

  .g-type__word {
    transform: none !important;
  }

  .g-btn--signup:hover {
    transform: none;
  }
}
</style>
