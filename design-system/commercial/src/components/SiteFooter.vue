<template>
  <footer class="site-footer" aria-label="Site footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <router-link to="/" class="logo-container site-footer__logo-link" aria-label="Delora home">
          <img src="/logos/logo.svg" alt="" class="logo-icon" width="30" height="40" />
          <span class="logo-text">
            <span class="logo-wordmark">Delora</span>
          </span>
        </router-link>
      </div>

      <nav class="site-footer__nav" aria-label="Footer">
        <div class="site-footer__col">
          <h3 class="site-footer__heading">Product</h3>
          <ul class="site-footer__list">
            <li>
              <router-link to="/product/model-card" class="site-footer__link">Your portfolio</router-link>
            </li>
            <li>
              <router-link to="/product/measurements" class="site-footer__link">Measurements</router-link>
            </li>
            <li>
              <router-link to="/gallery" class="site-footer__link">Explore Gallery</router-link>
            </li>
            <li>
              <router-link to="/product/website" class="site-footer__link">Explore Website</router-link>
            </li>
            <li>
              <router-link to="/product/booking" class="site-footer__link">Explore Booking</router-link>
            </li>
            <li>
              <router-link to="/product/generate-portfolio" class="site-footer__link">PDF Portfolio</router-link>
            </li>
          </ul>
        </div>

        <div class="site-footer__col">
          <h3 class="site-footer__heading">Plans</h3>
          <ul class="site-footer__list">
            <li>
              <router-link to="/product/plan-lite" class="site-footer__link">Lite</router-link>
            </li>
            <li>
              <router-link to="/product/plan-pro" class="site-footer__link">Pro</router-link>
            </li>
            <li>
              <router-link to="/product/compare-plans" class="site-footer__link">Compare plans</router-link>
            </li>
            <li>
              <router-link to="/pricing" class="site-footer__link">Pricing</router-link>
            </li>
            <li>
              <router-link to="/payment-methods" class="site-footer__link">Payment methods</router-link>
            </li>
            <li>
              <router-link to="/subscription-renewal" class="site-footer__link">Subscription &amp; renewal</router-link>
            </li>
          </ul>
        </div>

        <div class="site-footer__col">
          <h3 class="site-footer__heading">Support &amp; partners</h3>
          <ul class="site-footer__list">
            <li>
              <router-link to="/support" class="site-footer__link">Support</router-link>
            </li>
            <li>
              <router-link to="/partners" class="site-footer__link">Partners</router-link>
            </li>
            <li>
              <router-link to="/agents" class="site-footer__link">Agents</router-link>
            </li>
            <li>
              <router-link to="/support?reason=impersonation" class="site-footer__link">Report impersonation</router-link>
            </li>
          </ul>
        </div>

        <div class="site-footer__col">
          <h3 class="site-footer__heading">Explore</h3>
          <ul class="site-footer__list">
            <li>
              <router-link to="/" class="site-footer__link">Home</router-link>
            </li>
            <li>
              <router-link to="/what-we-offer" class="site-footer__link">What we offer</router-link>
            </li>
            <li>
              <router-link to="/models" class="site-footer__link">Models</router-link>
            </li>
          </ul>
        </div>
      </nav>

      <div class="site-footer__bottom">
        <div class="site-footer__bottom-row">
          <nav class="site-footer__legal-nav" aria-label="Legal">
            <router-link to="/legal/privacy" class="site-footer__legal-link">Privacy notice</router-link>
            <span class="site-footer__sep" aria-hidden="true">·</span>
            <router-link to="/legal/refund-policy" class="site-footer__legal-link">Refund policy</router-link>
            <span class="site-footer__sep" aria-hidden="true">·</span>
            <router-link to="/legal/terms" class="site-footer__legal-link">Terms of service</router-link>
            <span class="site-footer__sep" aria-hidden="true">·</span>
            <router-link to="/legal/cookies-policy" class="site-footer__legal-link">Cookies policy</router-link>
            <span class="site-footer__sep" aria-hidden="true">·</span>
            <router-link to="/legal/acceptable-use-policy" class="site-footer__legal-link">Acceptable use policy</router-link>
            <span class="site-footer__sep" aria-hidden="true">·</span>
            <router-link to="/security/responsible-disclosure" class="site-footer__legal-link"
              >Responsible disclosure</router-link
            >
          </nav>
          <p class="site-footer__legal">
            Copyright ™ {{ year }} Delora. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'SiteFooter',
  computed: {
    year() {
      return new Date().getFullYear();
    },
  },
};
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  margin-top: 0;
  padding: clamp(2.75rem, 7vw, 4rem) clamp(1.25rem, 4vw, 1.75rem) clamp(1.75rem, 4vw, 2.25rem);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background: #000000;
}

.site-footer__inner {
  max-width: 1200px;
  margin: 0 auto;
}

.site-footer__brand {
  margin-bottom: clamp(1.75rem, 4vw, 2.35rem);
}

.site-footer__logo-link {
  text-decoration: none;
  color: inherit;
  width: fit-content;
  transition: opacity 0.2s ease;
}

.site-footer__logo-link:hover {
  opacity: 0.88;
}

.site-footer__logo-link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 4px;
  border-radius: 8px;
}

.site-footer__nav {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(1.75rem, 4vw, 2.5rem);
  padding-bottom: clamp(2rem, 5vw, 2.75rem);
}

.site-footer__col {
  min-width: 0;
}

.site-footer__heading {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.48);
}

.site-footer__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-footer__list li {
  margin-bottom: 0.55rem;
}

.site-footer__list li:last-child {
  margin-bottom: 0;
}

.site-footer__link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 400;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-footer__link:hover {
  color: #ffffff;
}

.site-footer__link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 3px;
  border-radius: 4px;
}

.site-footer__bottom {
  padding-top: clamp(1.25rem, 3vw, 1.5rem);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.site-footer__bottom-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1rem;
  width: 100%;
}

.site-footer__legal-nav {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.5rem;
}

.site-footer__sep {
  color: rgba(255, 255, 255, 0.28);
  font-weight: 500;
  user-select: none;
}

.site-footer__legal-link {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.52);
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-footer__legal-link:hover {
  color: rgba(255, 255, 255, 0.85);
}

.site-footer__legal-link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 3px;
  border-radius: 4px;
}

.site-footer__legal {
  margin: 0;
  margin-left: auto;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.38);
  text-align: right;
  flex-shrink: 0;
}

@media (max-width: 720px) {
  .site-footer__legal {
    flex-basis: 100%;
    margin-left: 0;
  }
}

@media (max-width: 768px) {
  .site-footer__nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.75rem 1.25rem;
  }
}

@media (max-width: 480px) {
  .site-footer__nav {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-footer__link,
  .site-footer__legal-link {
    transition: none;
  }
}
</style>
