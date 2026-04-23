<template>
  <div class="page page--location">
    <section class="loc-hero" aria-labelledby="loc-hero-heading" data-scroll-reveal>
      <div class="loc-hero__inner">
        <header class="loc-hero__head">
          <p class="loc-hero__eyebrow">Model Card</p>
          <h1 id="loc-hero-heading" class="loc-hero__title">Location</h1>
          <p class="loc-hero__lead">
            City and country on your profile — so bookers see where you are based, with visibility you control. No
            live tracking; just the professional line that belongs on a Model Card.
          </p>
        </header>

        <div class="loc-hero__map" role="img" aria-label="Stylized dark map with a single location marker">
          <div class="loc-map-frame">
            <svg
              class="loc-map-svg"
              viewBox="0 0 640 400"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="loc-map-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#141820" />
                  <stop offset="50%" stop-color="#0c0f14" />
                  <stop offset="100%" stop-color="#080a0d" />
                </linearGradient>
                <radialGradient id="loc-map-glow" cx="50%" cy="42%" r="55%">
                  <stop offset="0%" stop-color="rgba(26, 188, 156, 0.09)" />
                  <stop offset="55%" stop-color="rgba(26, 188, 156, 0.02)" />
                  <stop offset="100%" stop-color="rgba(26, 188, 156, 0)" />
                </radialGradient>
                <linearGradient id="loc-pin-body" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#2dd4bf" />
                  <stop offset="100%" stop-color="#14b8a6" />
                </linearGradient>
                <filter id="loc-pin-shadow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000" flood-opacity="0.45" />
                </filter>
              </defs>

              <rect width="640" height="400" rx="18" fill="url(#loc-map-bg)" />
              <rect width="640" height="400" rx="18" fill="url(#loc-map-glow)" />

              <!-- Subtle latitude / structure lines (not a full grid) -->
              <g
                class="loc-map-grid"
                fill="none"
                stroke="rgba(255, 255, 255, 0.055)"
                stroke-width="1"
                stroke-linecap="round"
              >
                <path d="M0 72 C 160 64 480 80 640 72" />
                <path d="M0 132 C 200 118 440 145 640 128" />
                <path d="M0 198 C 180 188 460 210 640 198" />
                <path d="M0 268 C 220 258 420 278 640 262" />
                <path d="M0 338 C 190 328 450 348 640 332" />
              </g>

              <!-- Light “water” band -->
              <path
                fill="rgba(30, 58, 95, 0.12)"
                d="M0 312 C 120 300 520 318 640 296 L 640 400 L 0 400 Z"
              />

              <!-- Roads: thin strokes converging near centre -->
              <g fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path
                  d="M-20 260 Q 180 240 320 205 Q 460 175 660 140"
                  stroke="rgba(255, 255, 255, 0.14)"
                  stroke-width="2.25"
                />
                <path
                  d="M120 420 Q 240 300 320 205 Q 400 120 520 -20"
                  stroke="rgba(255, 255, 255, 0.1)"
                  stroke-width="1.5"
                />
                <path
                  d="M0 180 Q 200 195 320 205 Q 480 218 640 200"
                  stroke="rgba(255, 255, 255, 0.07)"
                  stroke-width="1"
                />
              </g>

              <!-- Soft highlight where streets meet -->
              <circle cx="320" cy="205" r="38" fill="rgba(26, 188, 156, 0.06)" />

              <!-- Pin (aligned to intersection at 320,205) -->
              <g transform="translate(188, 5)" filter="url(#loc-pin-shadow)">
                <g class="loc-pin">
                  <circle cx="132" cy="198" r="22" fill="rgba(26, 188, 156, 0.14)" class="loc-pin__ring" />
                  <path
                    fill="url(#loc-pin-body)"
                    d="M132 158c-12 0-22 10-22 22 0 16 22 42 22 42s22-26 22-42c0-12-10-22-22-22zm0 30a8 8 0 110-.1v.1z"
                  />
                  <circle cx="132" cy="188" r="5" fill="#042f2e" />
                </g>
              </g>

              <!-- Inner frame -->
              <rect
                x="1"
                y="1"
                width="638"
                height="398"
                rx="17"
                fill="none"
                stroke="rgba(255, 255, 255, 0.06)"
                stroke-width="1"
              />
            </svg>

            <div class="loc-map-caption">
              <span class="loc-map-caption__label">Model Card line</span>
              <span class="loc-map-caption__line">Paris, France</span>
            </div>
          </div>
        </div>

        <ul class="loc-hero__bullets" aria-label="Highlights">
          <li>
            <span class="loc-hero__bullet-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            Same fields as onboarding: city and country, plain text
          </li>
          <li>
            <span class="loc-hero__bullet-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            Visibility rules apply — you decide what appears publicly
          </li>
        </ul>
      </div>
    </section>

    <section class="loc-strip" aria-label="At a glance" data-scroll-reveal>
      <div class="loc-strip__inner">
        <div class="loc-strip__item">
          <span class="loc-strip__num">01</span>
          <span class="loc-strip__label">Base</span>
          <span class="loc-strip__hint">City &amp; country line</span>
        </div>
        <div class="loc-strip__item">
          <span class="loc-strip__num">02</span>
          <span class="loc-strip__label">Context</span>
          <span class="loc-strip__hint">Travel notes when offered</span>
        </div>
        <div class="loc-strip__item">
          <span class="loc-strip__num">03</span>
          <span class="loc-strip__label">No GPS</span>
          <span class="loc-strip__hint">Professional label, not tracking</span>
        </div>
      </div>
    </section>

    <section class="loc-outro" aria-labelledby="loc-outro-heading" data-scroll-reveal>
      <div class="loc-outro__inner">
        <h2 id="loc-outro-heading" class="loc-outro__title">Where it shows up</h2>
        <p class="loc-outro__text">
          Your location line sits with name and bio on the Model Card and can surface on your published site — the
          same string bookers already expect under your headline, not a separate map product.
        </p>
      </div>
    </section>
  </div>
</template>

<script>
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'LocationView',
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
.page--location {
  min-height: 100%;
  background: #030304;
}

.loc-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + 6.75rem) 1.25rem 2.5rem;
  overflow: hidden;
}

.loc-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at 50% -15%, rgba(26, 188, 156, 0.14), transparent 55%),
    radial-gradient(ellipse 60% 45% at 90% 60%, rgba(99, 102, 241, 0.08), transparent 45%),
    linear-gradient(180deg, #0c0c12 0%, #030304 50%);
  pointer-events: none;
}

.loc-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.3;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  mask-image: linear-gradient(180deg, #000 35%, transparent 95%);
}

.loc-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.loc-hero__head {
  max-width: 40rem;
  margin-bottom: 2rem;
}

.loc-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.85);
  margin: 0 0 1rem;
}

.loc-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.35rem, 6.5vw, 3.35rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: #ffffff;
  margin: 0 0 1rem;
}

.loc-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2vw, 1.0625rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  margin: 0;
}

.loc-hero__map {
  width: 100%;
  max-width: 640px;
  margin-bottom: 2rem;
}

.loc-map-frame {
  position: relative;
  border-radius: 20px;
  padding: 1px;
  background: linear-gradient(
    160deg,
    rgba(255, 255, 255, 0.12) 0%,
    rgba(26, 188, 156, 0.2) 42%,
    rgba(255, 255, 255, 0.06) 100%
  );
  box-shadow:
    0 28px 64px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.loc-map-svg {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 19px;
  background: #0a0c10;
}

.loc-map-grid {
  opacity: 0.85;
}

.loc-pin__ring {
  transform-origin: 132px 198px;
  animation: loc-ring 3.2s ease-in-out infinite;
}

@keyframes loc-ring {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(0.92);
  }
  50% {
    opacity: 0.2;
    transform: scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loc-pin__ring {
    animation: none;
    opacity: 0.35;
    transform: none;
  }
}

.loc-map-caption {
  position: absolute;
  left: 50%;
  bottom: 1.1rem;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  padding: 0.5rem 1rem 0.55rem;
  border-radius: 12px;
  background: rgba(8, 10, 14, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font-family: 'DM Sans', sans-serif;
  pointer-events: none;
}

.loc-map-caption__label {
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.loc-map-caption__line {
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
}

.loc-hero__bullets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  max-width: 28rem;
  text-align: left;
}

.loc-hero__bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.45;
}

.loc-hero__bullet-icon {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: rgba(26, 188, 156, 0.9);
}

/* Strip — same rhythm as Measurements / Socials */
.loc-strip {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.02);
}

.loc-strip__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.35rem 1.25rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.loc-strip__item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-family: 'DM Sans', sans-serif;
}

.loc-strip__num {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(26, 188, 156, 0.75);
}

.loc-strip__label {
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.loc-strip__hint {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.45);
}

.loc-outro {
  padding: 2.75rem 1.25rem 4rem;
}

.loc-outro__inner {
  max-width: 560px;
  margin: 0 auto;
  text-align: center;
}

.loc-outro__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 3vw, 1.6rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.75rem;
  letter-spacing: -0.02em;
}

.loc-outro__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

@media (max-width: 640px) {
  .loc-strip__inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .loc-strip__item {
    align-items: center;
  }
}
</style>
