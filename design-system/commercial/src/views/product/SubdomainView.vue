<template>
  <div class="page page--subdomain">
    <section class="sub-hero" aria-labelledby="sub-hero-heading" data-scroll-reveal>
      <div class="sub-hero__inner">
        <header class="sub-hero__head">
          <p class="sub-hero__eyebrow">Website &amp; portfolio</p>
          <h1 id="sub-hero-heading" class="sub-hero__title">Your subdomain</h1>
          <p class="sub-hero__lead">
            Your public Delora site lives at its own address — usually <strong class="sub-hero__strong">your
            choice of name</strong> on our domain, so you can share one short link everywhere.
          </p>
        </header>

        <SubdomainSiteDemo class="sub-hero__demo" />

        <ul class="sub-hero__bullets" aria-label="Highlights">
          <li>
            <span class="sub-hero__bullet-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke-linecap="round" />
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke-linecap="round" />
              </svg>
            </span>
            HTTPS link you can drop in bios, emails, and decks
          </li>
          <li>
            <span class="sub-hero__bullet-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
            </span>
            Same site your gallery and Model Card can power — one place to publish
          </li>
        </ul>

        <aside class="sub-custom" aria-labelledby="sub-custom-heading">
          <div class="sub-custom__card">
            <div class="sub-custom__head">
              <h2 id="sub-custom-heading" class="sub-custom__title">Custom domain</h2>
              <span class="sub-custom__badge">Coming soon</span>
            </div>
            <p class="sub-custom__text">
              Point your own domain (or a subdomain you control) at the same published site — better for branding,
              agencies, and links you already share. DNS and verification will be guided in the dashboard.
            </p>
            <div class="sub-custom__example">
              <span class="sub-custom__example-label">Example</span>
              <code class="sub-custom__code">https://www.jennie-kim.com</code>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="sub-strip" aria-label="At a glance" data-scroll-reveal>
      <div class="sub-strip__inner">
        <div class="sub-strip__item">
          <span class="sub-strip__num">01</span>
          <span class="sub-strip__label">Pick a slug</span>
          <span class="sub-strip__hint">Often your name or brand</span>
        </div>
        <div class="sub-strip__item">
          <span class="sub-strip__num">02</span>
          <span class="sub-strip__label">We host it</span>
          <span class="sub-strip__hint">On Delora infrastructure</span>
        </div>
        <div class="sub-strip__item">
          <span class="sub-strip__num">03</span>
          <span class="sub-strip__label">Share it</span>
          <span class="sub-strip__hint">One URL for castings &amp; clients</span>
        </div>
      </div>
    </section>

    <section class="sub-outro" aria-labelledby="sub-outro-heading" data-scroll-reveal>
      <div class="sub-outro__inner">
        <h2 id="sub-outro-heading" class="sub-outro__title">Not a separate product</h2>
        <p class="sub-outro__text">
          The subdomain is simply where your published site is reachable — alongside templates, gallery, and
          analytics as we ship them. Exact hostname rules and upgrades will match what you see in the dashboard at
          publish time.
        </p>
      </div>
    </section>
  </div>
</template>

<script>
import SubdomainSiteDemo from '../../components/product/SubdomainSiteDemo.vue';
import { initScrollReveal } from '../../utils/scrollReveal.js';

export default {
  name: 'SubdomainView',
  components: {
    SubdomainSiteDemo,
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
.page--subdomain {
  min-height: 100%;
  background: #030304;
}

.sub-hero {
  position: relative;
  padding: calc(env(safe-area-inset-top, 0px) + 6.75rem) 1.25rem 2.5rem;
  overflow: hidden;
}

.sub-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 85% 65% at 50% -20%, rgba(26, 188, 156, 0.12), transparent 55%),
    radial-gradient(ellipse 50% 40% at 100% 40%, rgba(99, 102, 241, 0.07), transparent 45%),
    linear-gradient(180deg, #0c0c12 0%, #030304 55%);
  pointer-events: none;
}

.sub-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0.28;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  mask-image: linear-gradient(180deg, #000 40%, transparent 100%);
}

.sub-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 640px;
  margin: 0 auto;
}

.sub-hero__head {
  text-align: center;
  margin-bottom: 2rem;
}

.sub-hero__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(26, 188, 156, 0.85);
  margin: 0 0 1rem;
}

.sub-hero__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(2.35rem, 6.5vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  color: #ffffff;
  margin: 0 0 1rem;
}

.sub-hero__lead {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1rem, 2vw, 1.0625rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.72);
  margin: 0 auto;
  max-width: 36rem;
}

.sub-hero__strong {
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.sub-hero__demo {
  margin-bottom: 2rem;
}

.sub-custom {
  margin-top: 0.5rem;
}

.sub-custom__card {
  padding: 1.15rem 1.25rem 1.2rem;
  border-radius: 16px;
  text-align: left;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.sub-custom__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.65rem;
}

.sub-custom__title {
  font-family: 'Raleway', sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
  letter-spacing: -0.02em;
}

.sub-custom__badge {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.75);
  background: rgba(99, 102, 241, 0.2);
  border: 1px solid rgba(99, 102, 241, 0.35);
}

.sub-custom__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.62);
  margin: 0 0 1rem;
}

.sub-custom__example {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.sub-custom__example-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.4);
}

.sub-custom__code {
  font-family: ui-monospace, 'SF Mono', Menlo, Monaco, monospace;
  font-size: 0.8125rem;
  color: rgba(94, 234, 212, 0.95);
  word-break: break-all;
}

.sub-hero__bullets {
  list-style: none;
  margin: 0 auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  max-width: 28rem;
}

.sub-hero__bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.45;
}

.sub-hero__bullet-icon {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: rgba(26, 188, 156, 0.9);
}

.sub-strip {
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.02);
}

.sub-strip__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.35rem 1.25rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.sub-strip__item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-family: 'DM Sans', sans-serif;
}

.sub-strip__num {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(26, 188, 156, 0.75);
}

.sub-strip__label {
  font-size: 0.9375rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.sub-strip__hint {
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.45);
}

.sub-outro {
  padding: 2.75rem 1.25rem 4rem;
}

.sub-outro__inner {
  max-width: 520px;
  margin: 0 auto;
  text-align: center;
}

.sub-outro__title {
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 3vw, 1.55rem);
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.75rem;
  letter-spacing: -0.02em;
}

.sub-outro__text {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.62);
  margin: 0;
}

@media (max-width: 640px) {
  .sub-strip__inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .sub-strip__item {
    align-items: center;
  }
}
</style>
