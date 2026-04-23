<template>
  <div class="page page--sub-renewal">
    <section class="sr-hero" aria-labelledby="sr-hero-heading">
      <div class="sr-hero__ambient" aria-hidden="true" />

      <div class="sr-hero__inner">
        <router-link to="/" class="sr-hero__back">← Home</router-link>

        <div class="sr-hero__grid">
          <div class="sr-hero__copy">
            <p class="sr-hero__eyebrow">Billing</p>
            <h1 id="sr-hero-heading" class="sr-hero__title">Subscription &amp; renewal</h1>
            <p class="sr-hero__lead">
              Pick <strong>monthly</strong> or <strong>annual</strong> billing when you join — payment runs securely
              through Stripe. Your subscription keeps your Delora workspace active on the rhythm you choose, so your site,
              portfolio, and bookings stay connected to one clear plan.
            </p>
            <div class="sr-hero__actions">
              <router-link to="/signup" class="sr-hero__btn sr-hero__btn--primary">Choose a plan</router-link>
              <router-link to="/product/compare-plans" class="sr-hero__btn sr-hero__btn--ghost">Compare Lite &amp; Pro</router-link>
            </div>
          </div>

          <div
            ref="heroStage"
            class="sr-hero__stage"
            :class="{ 'sr-hero__stage--manual': heroManualControl }"
            aria-hidden="true"
          >
            <div class="sr-hero__glow" />
            <div ref="heroStack" class="sr-hero__stack">
              <div
                v-for="(m, i) in heroModelLayers"
                :key="m.src"
                class="sr-layer"
                :class="`sr-layer--${['back', 'mid', 'front'][i]}`"
              >
                <img
                  class="sr-layer__img"
                  :src="m.src"
                  alt=""
                  width="720"
                  height="900"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="sr-pillars" aria-labelledby="sr-pillars-heading" data-scroll-reveal>
      <div class="sr-pillars__inner">
        <h2 id="sr-pillars-heading" class="sr-pillars__title">Billing, made straightforward</h2>
        <p class="sr-pillars__lede">
          What you choose at
          <router-link to="/signup" class="sr-text-link">checkout</router-link> and on our
          <router-link to="/product/compare-plans" class="sr-text-link">plan comparison</router-link> is the same story
          you’ll see here: one cadence, clear renewals, and room to grow when you’re ready.
        </p>
        <div class="sr-pillars__grid">
          <article v-for="card in pillarCards" :key="card.title" class="sr-pillar">
            <div class="sr-pillar__icon" aria-hidden="true">{{ card.icon }}</div>
            <h3 class="sr-pillar__title">{{ card.title }}</h3>
            <p class="sr-pillar__text">{{ card.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="sr-trial" aria-labelledby="sr-trial-heading" data-scroll-reveal>
      <div class="sr-trial__inner">
        <div class="sr-trial__copy">
          <h2 id="sr-trial-heading" class="sr-trial__title">What you unlock with Lite &amp; Pro</h2>
          <p class="sr-trial__text">
            <strong>Lite</strong> is built for a polished everyday presence — your site, portfolio, and bookings in one
            place, with room to explore Delora on a rhythm that fits how you work.
          </p>
          <p class="sr-trial__text">
            <strong>Annual</strong> billing wraps a full year of access in a single, simple payment — fewer interruptions,
            predictable budgeting, and every feature in your tier ready for the season ahead.
          </p>
          <p class="sr-trial__text">
            <strong>Pro</strong> turns on the full toolkit from checkout: premium templates, analytics, and generous
            limits so you can run campaigns, collaborations, and growth moments without holding back.
          </p>
        </div>
        <div class="sr-trial__visual">
          <img
            class="sr-trial__img"
            src="/images/hero-what-we-offer.jpg"
            alt=""
            width="960"
            height="640"
            loading="lazy"
            decoding="async"
          />
          <div class="sr-trial__shine" aria-hidden="true" />
        </div>
      </div>
    </section>

    <section class="sr-bento" aria-labelledby="sr-bento-heading" data-scroll-reveal>
      <div class="sr-bento__inner">
        <h2 id="sr-bento-heading" class="sr-bento__title">What your plan powers</h2>
        <p class="sr-bento__lede">
          Membership backs the full stack behind your name — reliable hosting, continuous product updates, and the
          features that shape your portfolio, public site, and bookings. Lite and Pro simply scale how much room you
          have to create.
        </p>
        <div class="sr-bento__grid">
          <figure class="sr-bento__cell sr-bento__cell--wide">
            <img
              src="/assets/images/ui/models-portfolio-large.png"
              alt="Portfolio grid and model profile layout in Delora"
              width="1200"
              height="640"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Your portfolio and gallery stay polished and publish-ready — the backbone of how clients see you.</figcaption>
          </figure>
          <figure class="sr-bento__cell">
            <img
              src="/assets/images/ui/design-desktop-1.png"
              alt="Website editor and desktop preview"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Lite keeps your site and editor in one calm workflow — everything you need for a professional daily presence.</figcaption>
          </figure>
          <figure class="sr-bento__cell">
            <img
              src="/assets/images/ui/dashboard.png"
              alt="Analytics dashboard with metrics and activity"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Pro adds premium templates, analytics, and generous headroom for campaigns that move at full speed.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sr-outro" aria-labelledby="sr-outro-heading" data-scroll-reveal>
      <div class="sr-outro__inner">
        <h2 id="sr-outro-heading" class="sr-outro__title">Clarity you can count on</h2>
        <ul class="sr-outro__list">
          <li>
            <strong>Seamless renewals</strong> — At the start of each billing period, Stripe charges the card or wallet
            you saved, so your workspace continues uninterrupted on the monthly or annual rhythm you selected.
          </li>
          <li>
            <strong>Room to evolve</strong> — When your career accelerates or you want a lighter footprint, move between
            tiers anytime. Compare everything side by side on our
            <router-link to="/product/compare-plans" class="sr-text-link">plan comparison</router-link> page.
          </li>
          <li>
            <strong>Your account, your call</strong> — Billing lives in your Delora dashboard: review renewal, adjust
            your plan, or update how you pay whenever it suits you.
          </li>
          <li>
            <strong>Ways to pay</strong> — We process cards and digital wallets through Stripe; explore the networks and
            methods available to you on our
            <router-link to="/payment-methods" class="sr-text-link">payment methods</router-link> page.
          </li>
        </ul>
        <div class="sr-outro__cta">
          <router-link to="/signup" class="sr-outro__btn">Start checkout</router-link>
          <router-link to="/support" class="sr-outro__btn sr-outro__btn--ghost">Billing help</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../utils/scrollReveal.js';
import { getLenis } from '../lenisScroll.js';

export default {
  name: 'SubscriptionRenewalView',
  data() {
    return {
      heroManualControl: false,
      heroModelLayers: [
        { src: '/images/gallery/hero/model1.jpg' },
        { src: '/images/gallery/hero/model2.jpg' },
        { src: '/images/gallery/hero/model3.jpg' },
      ],
      pillarCards: [
        {
          icon: '◐',
          title: 'A cadence that fits',
          text: 'Choose monthly or annual at checkout. Annual wraps the year in one payment; monthly keeps a steady rhythm aligned to your renewal date.',
        },
        {
          icon: '↻',
          title: 'Continuity built in',
          text: 'Each period flows into the next on schedule — your plan stays active, your tools stay on, and Stripe handles the charge you already approved.',
        },
        {
          icon: '⇄',
          title: 'Grow or refine',
          text: 'Step up when you want more firepower, or streamline when you want focus — compare Lite and Pro, then move when the moment feels right.',
        },
      ],
      _scrollRevealCleanup: null,
      _heroTiltCleanup: null,
    };
  },
  mounted() {
    this.$nextTick(() => {
      this._scrollToTop();
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      this._bindHeroMotion();
      requestAnimationFrame(() => {
        this._scrollToTop();
      });
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
    this._heroMotionCleanup?.();
  },
  methods: {
    _scrollToTop() {
      if (typeof window === 'undefined') return;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    },
    _bindHeroMotion() {
      const stage = this.$refs.heroStage;
      const stack = this.$refs.heroStack;
      if (!stage || !stack || typeof window === 'undefined') return;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stack.style.setProperty('--sr-yaw', '0deg');
      stack.style.setProperty('--sr-tilt-x', '0deg');
      stack.style.setProperty('--sr-tilt-y', '0deg');

      let autoplay = !reduceMotion;
      let yaw = 0;
      /** @type {number | null} */
      let rafId = null;
      /** @type {number | null} */
      let tiltLerpId = null;

      const parseDegVar = (prop) => {
        const raw = stack.style.getPropertyValue(prop);
        const n = parseFloat(raw);
        return Number.isFinite(n) ? n : 0;
      };

      const cancelTiltLerp = () => {
        if (tiltLerpId != null) {
          cancelAnimationFrame(tiltLerpId);
          tiltLerpId = null;
        }
      };

      const stopAutoplay = () => {
        if (!autoplay) return;
        autoplay = false;
        this.heroManualControl = true;
        if (rafId != null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        stack.style.setProperty('--sr-yaw', `${yaw}deg`);
      };

      const tick = () => {
        if (!autoplay) {
          rafId = null;
          return;
        }
        yaw = (yaw + 0.11) % 360;
        stack.style.setProperty('--sr-yaw', `${yaw}deg`);
        rafId = requestAnimationFrame(tick);
      };

      if (autoplay) {
        rafId = requestAnimationFrame(tick);
      }

      const onPointerMove = (e) => {
        cancelTiltLerp();
        stopAutoplay();
        const r = stage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        stack.style.setProperty('--sr-tilt-x', `${(-y * 10).toFixed(2)}deg`);
        stack.style.setProperty('--sr-tilt-y', `${(x * 14).toFixed(2)}deg`);
      };

      const onPointerLeave = () => {
        const startX = parseDegVar('--sr-tilt-x');
        const startY = parseDegVar('--sr-tilt-y');
        if (Math.abs(startX) < 0.02 && Math.abs(startY) < 0.02) return;

        cancelTiltLerp();
        const t0 = performance.now();
        const durationMs = 480;
        const easeOutCubic = (u) => 1 - (1 - u) ** 3;

        const step = (now) => {
          const u = Math.min(1, (now - t0) / durationMs);
          const e = easeOutCubic(u);
          const nx = startX * (1 - e);
          const ny = startY * (1 - e);
          stack.style.setProperty('--sr-tilt-x', `${nx.toFixed(3)}deg`);
          stack.style.setProperty('--sr-tilt-y', `${ny.toFixed(3)}deg`);
          if (u < 1) {
            tiltLerpId = requestAnimationFrame(step);
          } else {
            tiltLerpId = null;
          }
        };
        tiltLerpId = requestAnimationFrame(step);
      };

      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('pointerleave', onPointerLeave);

      this._heroMotionCleanup = () => {
        if (rafId != null) cancelAnimationFrame(rafId);
        cancelTiltLerp();
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerleave', onPointerLeave);
      };
    },
  },
};
</script>

<style scoped>
.page--sub-renewal {
  min-height: 100%;
  background: #000000;
  color: rgba(255, 255, 255, 0.88);
}

.sr-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + 5.25rem) clamp(1.25rem, 4vw, 2rem) clamp(2.5rem, 6vw, 3.5rem);
  overflow: hidden;
}

.sr-hero__ambient {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 50% at 70% -10%, rgba(94, 234, 212, 0.09), transparent 55%),
    radial-gradient(ellipse 60% 40% at 20% 90%, rgba(99, 102, 241, 0.08), transparent 50%),
    #030304;
}

.sr-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 1120px;
  margin: 0 auto;
}

.sr-hero__back {
  display: inline-block;
  margin-bottom: 1.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.2s ease;
}

.sr-hero__back:hover {
  color: rgba(255, 255, 255, 0.88);
}

.sr-hero__back:focus-visible {
  outline: 2px solid rgba(94, 234, 212, 0.6);
  outline-offset: 4px;
  border-radius: 4px;
}

.sr-hero__grid {
  display: grid;
  gap: clamp(2rem, 5vw, 3rem);
  align-items: center;
}

@media (min-width: 900px) {
  .sr-hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(280px, 440px);
    gap: clamp(1.5rem, 4vw, 3.5rem);
  }
}

.sr-hero__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.sr-hero__title {
  margin: 0 0 1rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.85rem, 4.5vw, 2.35rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: #fff;
}

.sr-hero__lead {
  margin: 0 0 1.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.9375rem, 1.6vw, 1.05rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.55);
  max-width: 36rem;
}

.sr-hero__lead strong {
  color: rgba(255, 255, 255, 0.82);
  font-weight: 600;
}

.sr-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.sr-hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.35rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.sr-hero__btn--primary {
  color: #0a0a0a;
  background: #fff;
  border: none;
}

.sr-hero__btn--primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 36px rgba(255, 255, 255, 0.12);
}

.sr-hero__btn--ghost {
  color: rgba(255, 255, 255, 0.85);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.sr-hero__btn--ghost:hover {
  background: rgba(255, 255, 255, 0.1);
}

.sr-hero__btn:focus-visible {
  outline: 2px solid rgba(94, 234, 212, 0.65);
  outline-offset: 3px;
}

/* —— 3D stack —— */
.sr-hero__stage {
  position: relative;
  width: 100%;
  max-width: 440px;
  margin-left: auto;
  margin-right: auto;
  perspective: 1600px;
  perspective-origin: 50% 45%;
  min-height: 280px;
  touch-action: pan-y;
}

.sr-hero__stage--manual {
  cursor: grab;
}

.sr-hero__stage--manual:active {
  cursor: grabbing;
}

@media (min-width: 900px) {
  .sr-hero__stage {
    margin-right: 0;
    margin-left: auto;
  }
}

.sr-hero__glow {
  position: absolute;
  left: 50%;
  bottom: 8%;
  width: 85%;
  height: 42%;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, rgba(94, 234, 212, 0.22), transparent 70%);
  filter: blur(28px);
  pointer-events: none;
  z-index: 0;
}

.sr-hero__stack {
  --sr-yaw: 0deg;
  --sr-tilt-x: 0deg;
  --sr-tilt-y: 0deg;
  position: relative;
  z-index: 1;
  width: 100%;
  height: 280px;
  transform-style: preserve-3d;
  will-change: transform;
  transform: rotateX(calc(-11deg + var(--sr-tilt-x))) rotateY(calc(18deg + var(--sr-yaw) + var(--sr-tilt-y)));
  transition: none;
}

.sr-layer {
  position: absolute;
  border-radius: 14px;
  overflow: hidden;
  background: rgba(12, 12, 14, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 24px 50px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.04) inset;
  transform-style: preserve-3d;
}

.sr-layer__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.sr-layer--back {
  width: 88%;
  height: 200px;
  left: 0;
  top: 48px;
  transform: translateZ(-100px) translateX(-12px) rotateZ(-2deg);
  opacity: 0.95;
}

.sr-layer--mid {
  width: 72%;
  height: 220px;
  right: 4%;
  top: 24px;
  transform: translateZ(0px) translateX(8px);
}

.sr-layer--front {
  width: 58%;
  height: 200px;
  left: 8%;
  top: 0;
  transform: translateZ(90px) translateX(4px) rotateZ(2deg);
}

@media (max-width: 640px) {
  .sr-hero__stack {
    height: 260px;
  }

  .sr-layer--back {
    height: 170px;
    top: 56px;
  }

  .sr-layer--mid {
    height: 190px;
  }

  .sr-layer--front {
    height: 175px;
  }
}

/* —— Pillars —— */
.sr-pillars {
  padding: clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(180deg, #050506 0%, #000 100%);
}

.sr-pillars__inner {
  max-width: 960px;
  margin: 0 auto;
}

.sr-pillars__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.45rem, 3vw, 1.85rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
  margin: 0 0 0.5rem;
  text-align: center;
}

.sr-pillars__lede {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.48);
  margin: 0 auto 2rem;
  max-width: 40rem;
  text-align: center;
}

.sr-pillars__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 720px) {
  .sr-pillars__grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.15rem;
  }
}

.sr-pillar {
  padding: 1.35rem 1.25rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
}

.sr-pillar__icon {
  font-size: 1.35rem;
  line-height: 1;
  margin-bottom: 0.75rem;
  color: #5eead4;
  opacity: 0.95;
}

.sr-pillar__title {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
  margin: 0 0 0.5rem;
}

.sr-pillar__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}

.sr-text-link {
  color: #7dd3fc;
  text-decoration: none;
  border-bottom: 1px solid rgba(125, 211, 252, 0.35);
  transition: color 0.15s ease, border-color 0.15s ease;
}

.sr-text-link:hover {
  color: #bae6fd;
  border-bottom-color: rgba(186, 230, 253, 0.55);
}

/* —— Trial strip —— */
.sr-trial {
  padding: clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #000;
}

.sr-trial__inner {
  max-width: 1000px;
  margin: 0 auto;
  display: grid;
  gap: 1.75rem;
  align-items: center;
}

@media (min-width: 800px) {
  .sr-trial__inner {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }
}

.sr-trial__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 2.8vw, 1.65rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.75rem;
}

.sr-trial__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.58);
  margin: 0 0 1rem;
}

.sr-trial__text:last-child {
  margin-bottom: 0;
}

.sr-trial__text strong {
  color: rgba(255, 255, 255, 0.88);
}

.sr-trial__visual {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.5);
  aspect-ratio: 4 / 3;
}

.sr-trial__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.sr-trial__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(94, 234, 212, 0.12), transparent 45%, rgba(99, 102, 241, 0.1));
  pointer-events: none;
}

/* —— Bento —— */
.sr-bento {
  padding: clamp(2rem, 5vw, 3.25rem) clamp(1.25rem, 4vw, 2rem) calc(env(safe-area-inset-bottom, 0px) + 2.5rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: linear-gradient(180deg, #07070c 0%, #000 55%);
}

.sr-bento__inner {
  max-width: 1040px;
  margin: 0 auto;
}

.sr-bento__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 2.8vw, 1.65rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.5rem;
  text-align: center;
}

.sr-bento__lede {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.48);
  margin: 0 auto 1.75rem;
  max-width: 38rem;
  text-align: center;
}

.sr-bento__grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

@media (min-width: 720px) {
  .sr-bento__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: auto auto;
  }

  .sr-bento__cell--wide {
    grid-column: 1 / -1;
  }
}

.sr-bento__cell {
  margin: 0;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.4);
  transform: translateZ(0);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.sr-bento__cell:hover {
  transform: translateY(-3px);
  box-shadow: 0 28px 56px rgba(0, 0, 0, 0.5);
}

.sr-bento__cell img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}

.sr-bento__cell--wide img {
  height: min(42vw, 320px);
}

@media (min-width: 720px) {
  .sr-bento__cell:not(.sr-bento__cell--wide) img {
    height: 200px;
  }
}

.sr-bento__cell figcaption {
  padding: 0.85rem 1rem 1.1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.5);
}

/* —— Outro —— */
.sr-outro {
  padding: clamp(2rem, 5vw, 2.75rem) clamp(1.25rem, 4vw, 2rem) calc(env(safe-area-inset-bottom, 0px) + 3.5rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #000;
}

.sr-outro__inner {
  max-width: 40rem;
  margin: 0 auto;
  text-align: center;
}

.sr-outro__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.2rem, 2.5vw, 1.45rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 1rem;
}

.sr-outro__list {
  text-align: left;
  margin: 0 0 1.75rem;
  padding-left: 1.2rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.62);
}

.sr-outro__list li + li {
  margin-top: 0.65rem;
}

.sr-outro__list strong {
  color: rgba(255, 255, 255, 0.9);
}

.sr-outro__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
}

.sr-outro__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.85rem;
  padding: 0 1.5rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;
  color: #0a0a0a;
  background: #fff;
  border: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.sr-outro__btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 12px 36px rgba(255, 255, 255, 0.12);
}

.sr-outro__btn--ghost {
  color: rgba(255, 255, 255, 0.88);
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.sr-outro__btn--ghost:hover {
  background: rgba(255, 255, 255, 0.06);
  box-shadow: none;
}

@media (prefers-reduced-motion: reduce) {
  .sr-hero__back,
  .sr-hero__btn,
  .sr-bento__cell,
  .sr-outro__btn {
    transition: none;
  }

  .sr-bento__cell:hover {
    transform: none;
  }
}
</style>
