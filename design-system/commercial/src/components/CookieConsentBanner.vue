<template>
  <Transition name="cookie-banner">
    <div
      v-if="visible"
      class="ccb"
      role="region"
      aria-label="Cookie consent"
    >
      <div class="ccb__panel">
        <div class="ccb__icon-wrap" aria-hidden="true">
          <svg
            class="ccb__icon"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
            <path d="M8.5 8.5v.01" />
            <path d="M16 15.5v.01" />
            <path d="M12 12v.01" />
            <path d="M11 17v.01" />
            <path d="M7 14v.01" />
          </svg>
        </div>
        <p class="ccb__text">
          We use cookies to run the site and improve your experience. See our
          <router-link to="/legal/cookies-policy" class="ccb__link">
            Cookies policy
          </router-link>
          .
        </p>
        <div class="ccb__actions">
          <button type="button" class="ccb__btn ccb__btn--ghost" @click="reject">
            Essential only
          </button>
          <button type="button" class="ccb__btn ccb__btn--primary" @click="accept">
            Accept
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script>
import { readCookieConsent, writeCookieConsent } from '../utils/cookieConsentStorage.js';

export default {
  name: 'CookieConsentBanner',
  data() {
    return {
      visible: false,
    };
  },
  mounted() {
    if (readCookieConsent()) return;
    requestAnimationFrame(() => {
      this.visible = true;
    });
  },
  methods: {
    accept() {
      writeCookieConsent('accepted');
      this.visible = false;
    },
    reject() {
      writeCookieConsent('rejected');
      this.visible = false;
    },
  },
};
</script>

<style scoped>
.ccb {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10060;
  display: flex;
  justify-content: center;
  padding: 0 1rem calc(env(safe-area-inset-bottom, 0px) + 1rem);
  pointer-events: none;
}

.ccb__panel {
  pointer-events: auto;
  max-width: 42rem;
  width: 100%;
  padding: 1rem 1.15rem;
  border-radius: 14px;
  background: rgba(12, 12, 12, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.35) inset,
    0 18px 50px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1rem 1.25rem;
}

.ccb__icon-wrap {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-top: 0.05rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.92);
}

.ccb__icon {
  display: block;
  width: 1.5rem;
  height: 1.5rem;
}

.ccb__text {
  flex: 1 1 12rem;
  min-width: 0;
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.88);
}

.ccb__link {
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.18s ease;
}

.ccb__link:hover,
.ccb__link:focus-visible {
  opacity: 0.85;
}

.ccb__link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 2px;
  border-radius: 2px;
}

.ccb__actions {
  flex: 0 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}

.ccb__btn {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  border-radius: 999px;
  padding: 0.55rem 1.1rem;
  cursor: pointer;
  border: none;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;
}

.ccb__btn:active {
  transform: scale(0.98);
}

.ccb__btn--ghost {
  background: transparent;
  color: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.28);
}

.ccb__btn--ghost:hover,
.ccb__btn--ghost:focus-visible {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.4);
}

.ccb__btn--ghost:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}

.ccb__btn--primary {
  background: #ffffff;
  color: #0a0a0a;
}

.ccb__btn--primary:hover,
.ccb__btn--primary:focus-visible {
  background: rgba(255, 255, 255, 0.92);
}

.ccb__btn--primary:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.5);
  outline-offset: 2px;
}

.cookie-banner-enter-active {
  transition:
    opacity 0.42s cubic-bezier(0.32, 0.72, 0, 1),
    transform 0.48s cubic-bezier(0.32, 0.72, 0, 1);
}

.cookie-banner-enter-from {
  opacity: 0;
  transform: translateY(18px);
}

.cookie-banner-enter-to {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .cookie-banner-enter-active {
    transition-duration: 0.01ms;
  }

  .cookie-banner-enter-from {
    transform: none;
  }
}
</style>
