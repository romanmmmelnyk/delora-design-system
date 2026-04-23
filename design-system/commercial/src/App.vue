<template>
  <TurnstileEntryGate
    v-if="entryGateEnabled && !entryGatePassed"
    :site-key="turnstileSiteKey"
    storage-key="delora_commercial_entry_gate_v1"
    @passed="onEntryGatePassed"
  />
  <div v-else class="app">
    <div
      v-show="pageLoading"
      class="route-progress"
      aria-hidden="true"
      role="presentation"
    >
      <div class="route-progress__bar" />
    </div>

    <header class="header" :class="{ 'header--mobile-nav-open': mobileNavOpen }">
      <div class="header-shell" :class="{ 'header-shell--mega': megaShellOpen }">
        <div class="header-inner">
          <div class="header-start">
            <router-link to="/" class="logo-container">
              <img src="/logos/logo.svg" alt="" class="logo-icon" width="30" height="40" />
              <span class="logo-text">
                <span class="logo-wordmark">Delora</span>
              </span>
            </router-link>

            <nav class="header-nav" aria-label="Main">
              <div
                v-for="item in megaNavItems"
                :key="item.id"
                class="header-nav-item"
                @mouseenter="openMega(item.id)"
                @mouseleave="scheduleCloseMega"
              >
                <component
                  :is="item.external ? 'a' : 'router-link'"
                  v-bind="item.linkProps"
                  class="header-nav-link"
                  :class="{ 'header-nav-link--mega-open': megaMenu === item.id && !megaIsClosing }"
                  @focus="openMega(item.id)"
                  @click="closeMegaNow"
                >
                  {{ item.label }}
                </component>
              </div>
            </nav>
          </div>

          <div class="header-end">
            <div class="header-actions">
              <a :href="loginUrl" class="header-login">Log in</a>
              <router-link to="/signup" class="header-signup">Sign up</router-link>
            </div>
            <div class="header-burger-wrap">
              <MobileBurgerButton
                :is-open="mobileNavOpen"
                :light-theme="megaShellOpen || legalDocHeaderLight"
                @toggle="toggleMobileNav"
              />
            </div>
          </div>
        </div>

        <div
          v-if="megaMenu"
          class="mega-menu-panel"
          :class="{ 'mega-menu-panel--closing': megaIsClosing }"
          @mouseenter="cancelCloseMega"
          @mouseleave="scheduleCloseMega"
        >
          <div class="mega-menu-panel__inner">
            <MegaMenuContent :menu="megaMenuContentId" />
          </div>
        </div>
      </div>
    </header>

    <Transition name="mobile-sheet">
      <div
        v-if="mobileNavOpen"
        class="mobile-nav-layer"
        aria-hidden="false"
      >
        <div
          class="mobile-nav-backdrop"
          aria-hidden="true"
          @click="mobileNavOpen = false"
        />
        <nav class="mobile-nav-full" aria-label="Mobile" @click.stop>
          <div class="mobile-nav-full__scroll" data-lenis-prevent>
            <div
              class="mobile-nav-tabs"
              role="tablist"
              aria-label="Main navigation"
            >
              <button
                v-for="item in megaNavItems"
                :key="item.id"
                type="button"
                role="tab"
                class="mobile-nav-tab"
                :class="{ 'mobile-nav-tab--active': mobileNavTab === item.id }"
                :aria-selected="mobileNavTab === item.id"
                @click="mobileNavTab = item.id"
              >
                {{ item.label }}
              </button>
            </div>

            <div class="mobile-nav-mega">
              <MegaMenuContent :menu="mobileNavTab" variant="dark" />
            </div>
          </div>

          <div class="mobile-nav-footer">
            <a
              :href="loginUrl"
              class="mobile-nav-footer-btn mobile-nav-footer-btn--login"
              @click="mobileNavOpen = false"
            >
              Log in
            </a>
            <router-link
              to="/signup"
              class="mobile-nav-footer-btn mobile-nav-footer-btn--signup"
              @click="mobileNavOpen = false"
            >
              Sign up
            </router-link>
          </div>
        </nav>
      </div>
    </Transition>

    <div class="app-body">
      <router-view />
    </div>

    <SiteFooter v-if="showSiteFooter" />
    <CookieConsentBanner />
  </div>
</template>

<script>
import {
  isLegalDocThemeRoute,
  LEGAL_PAGE_LIGHT_DOM_CLASS,
  readLegalPageTheme,
} from './utils/legalPageTheme.js';
import { buildManagementLoginUrl } from './utils/managementLoginUrl.js';
import { pageLoading } from './navigationState.js';
import MegaMenuContent from './components/MegaMenuContent.vue';
import MobileBurgerButton from './components/MobileBurgerButton.vue';
import SiteFooter from './components/SiteFooter.vue';
import TurnstileEntryGate from './components/TurnstileEntryGate.vue';
import CookieConsentBanner from './components/CookieConsentBanner.vue';

export default {
  name: 'App',
  components: {
    MegaMenuContent,
    MobileBurgerButton,
    SiteFooter,
    TurnstileEntryGate,
    CookieConsentBanner,
  },
  setup() {
    return { pageLoading };
  },
  data() {
    return {
      /** Set from sessionStorage on mount when entry gate is enabled. */
      entryGatePassed: false,
      mobileNavOpen: false,
      megaMenu: null,
      /** Keeps mega body until panel is fully closed. */
      megaMenuContentId: null,
      megaShellOpen: false,
      megaIsClosing: false,
      megaCloseTimer: null,
      closeAnimTimer: null,
      megaNavItems: [
        {
          id: 'product',
          label: 'Product',
          external: false,
          linkProps: { to: '/product' },
        },
        {
          id: 'pricing',
          label: 'Pricing',
          external: false,
          linkProps: { to: '/product/compare-plans' },
        },
        {
          id: 'support',
          label: 'Support',
          external: false,
          linkProps: { to: '/support' },
        },
        {
          id: 'partners',
          label: 'Partners',
          external: false,
          linkProps: { to: '/partners' },
        },
      ],
      /** Synced with mega menu sections: product | pricing | support | partners */
      mobileNavTab: 'product',
      /** Legal / responsible-disclosure pages in light reading theme — dark header text + burger lines. */
      legalDocHeaderLight: false,
    };
  },
  computed: {
    loginUrl() {
      return buildManagementLoginUrl();
    },
    showSiteFooter() {
      return this.$route.name !== 'NotFound';
    },
    /** Optional Cloudflare Turnstile full-app gate (see VITE_ENABLE_ENTRY_GATE). */
    entryGateEnabled() {
      const k = import.meta.env.VITE_TURNSTILE_SITE_KEY;
      const enable = import.meta.env.VITE_ENABLE_ENTRY_GATE === 'true';
      return enable && typeof k === 'string' && k.trim().length > 0;
    },
    turnstileSiteKey() {
      const k = import.meta.env.VITE_TURNSTILE_SITE_KEY;
      return typeof k === 'string' ? k.trim() : '';
    },
  },
  methods: {
    openMega(id) {
      if (this.megaCloseTimer) {
        clearTimeout(this.megaCloseTimer);
        this.megaCloseTimer = null;
      }
      if (this.closeAnimTimer) {
        clearTimeout(this.closeAnimTimer);
        this.closeAnimTimer = null;
      }
      this.megaIsClosing = false;
      this.megaMenuContentId = id;
      this.megaMenu = id;
      this.megaShellOpen = true;
    },
    scheduleCloseMega() {
      if (this.megaCloseTimer) clearTimeout(this.megaCloseTimer);
      this.megaCloseTimer = setTimeout(() => {
        this.megaCloseTimer = null;
        this.beginMegaClose();
      }, 160);
    },
    beginMegaClose() {
      if (!this.megaMenu || this.megaIsClosing) return;
      this.megaIsClosing = true;
      const ms = 560;
      this.closeAnimTimer = setTimeout(() => {
        this.closeAnimTimer = null;
        this.finishMegaClose();
      }, ms);
    },
    finishMegaClose() {
      if (this.closeAnimTimer) {
        clearTimeout(this.closeAnimTimer);
        this.closeAnimTimer = null;
      }
      this.megaMenu = null;
      this.megaMenuContentId = null;
      this.megaIsClosing = false;
      this.megaShellOpen = false;
    },
    cancelCloseMega() {
      if (this.megaCloseTimer) {
        clearTimeout(this.megaCloseTimer);
        this.megaCloseTimer = null;
      }
      if (this.closeAnimTimer) {
        clearTimeout(this.closeAnimTimer);
        this.closeAnimTimer = null;
      }
      this.megaIsClosing = false;
    },
    closeMegaNow() {
      this.cancelCloseMega();
      this.finishMegaClose();
    },
    onGlobalKeydown(e) {
      if (e.key !== 'Escape') return;
      if (this.mobileNavOpen) {
        this.mobileNavOpen = false;
        return;
      }
      if (this.megaMenu) {
        this.closeMegaNow();
      }
    },
    onMegaMenuCloseEvent() {
      this.closeMegaNow();
      this.mobileNavOpen = false;
    },
    toggleMobileNav() {
      if (this.megaMenu) {
        this.closeMegaNow();
      }
      this.mobileNavOpen = !this.mobileNavOpen;
    },
    onEntryGatePassed() {
      this.entryGatePassed = true;
    },
    onResize() {
      const w = window.innerWidth;
      if (w >= 1200) {
        if (this.mobileNavOpen) this.mobileNavOpen = false;
      } else if (this.megaMenu) {
        this.closeMegaNow();
      }
    },
    applyLegalDocRouteTheme(route) {
      if (typeof document === 'undefined') return;
      if (!isLegalDocThemeRoute(route)) {
        document.documentElement.classList.remove(LEGAL_PAGE_LIGHT_DOM_CLASS);
        this.legalDocHeaderLight = false;
        return;
      }
      const light = readLegalPageTheme() === 'light';
      document.documentElement.classList.toggle(LEGAL_PAGE_LIGHT_DOM_CLASS, light);
      this.legalDocHeaderLight = light;
    },
    onLegalDocThemeDomChanged(e) {
      const d = e && e.detail;
      this.legalDocHeaderLight = Boolean(d && d.light);
    },
  },
  mounted() {
    if (typeof sessionStorage !== 'undefined') {
      this.entryGatePassed = sessionStorage.getItem('delora_commercial_entry_gate_v1') === '1';
    }
    window.addEventListener('keydown', this.onGlobalKeydown);
    window.addEventListener('mega-menu-close', this.onMegaMenuCloseEvent);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('legal-doc-theme-changed', this.onLegalDocThemeDomChanged);
  },
  beforeUnmount() {
    document.body.style.overflow = '';
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mega-menu-close', this.onMegaMenuCloseEvent);
    window.removeEventListener('legal-doc-theme-changed', this.onLegalDocThemeDomChanged);
    window.removeEventListener('keydown', this.onGlobalKeydown);
    if (this.megaCloseTimer) clearTimeout(this.megaCloseTimer);
    if (this.closeAnimTimer) clearTimeout(this.closeAnimTimer);
  },
  watch: {
    mobileNavOpen(val) {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = val ? 'hidden' : '';
      if (val) this.mobileNavTab = 'product';
    },
    $route: {
      handler(to) {
        this.applyLegalDocRouteTheme(to);
      },
      immediate: true,
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Horizontal clip only at root — nested overflow-x on #app/.app caused double scrollbars in some engines. */
html {
  overflow-x: hidden;
}

body {
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  font-weight: 400;
  background-color: #000000;
  color: #ffffff;
  overflow-x: hidden;
}

#app {
  min-width: 0;
}

/* Headings: Raleway (bold) */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
}

/* Body text: DM Sans (regular) */
p, body, div, span {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
}

/* Small text: DM Sans (medium) */
small, .small-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
}

.route-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10050;
  height: 3px;
  pointer-events: none;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.06);
}

.route-progress__bar {
  height: 100%;
  width: 38%;
  border-radius: 0 2px 2px 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.05),
    rgba(255, 255, 255, 0.92),
    rgba(255, 255, 255, 0.05)
  );
  animation: route-progress-slide 1.05s ease-in-out infinite;
  will-change: transform;
}

@keyframes route-progress-slide {
  0% {
    transform: translateX(-120%);
  }
  100% {
    transform: translateX(320%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .route-progress__bar {
    animation: none;
    width: 100%;
    transform: none;
    opacity: 0.85;
  }
}

.app {
  min-height: 100vh;
  min-width: 0;
  background-color: #000000;
  display: flex;
  flex-direction: column;
}

.app-body {
  flex: 1 0 auto;
  min-width: 0;
}

.header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  width: 100%;
  background: transparent;
  transition: background-color 0.28s ease;
}

.header--mobile-nav-open {
  z-index: 320;
  background-color: #0c0c0c;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: none;
}

.header-shell {
  position: relative;
  width: 100%;
  transition:
    background-color 0.38s ease,
    box-shadow 0.38s ease,
    border-radius 0.38s ease;
}

.header-shell--mega {
  background-color: #ffffff;
  border-radius: 0 0 14px 14px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.12);
}

.header-shell--mega .logo-text .logo-wordmark {
  color: #111111;
}

.header-shell--mega .header-nav-link {
  color: #111111;
}

.header-shell--mega .header-nav-link:hover,
.header-shell--mega .header-nav-link.router-link-active {
  opacity: 1;
  color: #111111;
}

.header-shell--mega .header-nav-link--mega-open {
  background-color: rgba(0, 0, 0, 0.08);
}

.header-shell--mega .header-login {
  color: #111111;
}

.header-shell--mega .header-login:hover {
  background-color: rgba(0, 0, 0, 0.08);
}

.header-shell--mega .header-login:focus-visible {
  background-color: rgba(0, 0, 0, 0.08);
  outline: 2px solid rgba(0, 0, 0, 0.28);
}

.header-shell--mega .header-signup {
  color: #ffffff;
  background-color: #111111;
}

.header-shell--mega .header-signup:hover {
  background-color: rgba(17, 17, 17, 0.88);
}

.header-shell--mega .header-signup:active {
  background-color: rgba(17, 17, 17, 0.78);
}

.header-shell--mega .header-signup:focus-visible {
  outline: 2px solid rgba(17, 17, 17, 0.45);
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.72rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3.5rem;
}

.header-start {
  display: flex;
  align-items: center;
  gap: 2.5rem;
  min-width: 0;
}

.logo-container {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  text-decoration: none;
}

.header-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 2.85rem;
  min-width: 0;
}

.header-nav-item {
  display: flex;
  align-items: center;
}

.header-nav-link {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.1875rem;
  font-weight: 500;
  color: #ffffff;
  text-decoration: none;
  white-space: nowrap;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  transition:
    opacity 0.2s ease,
    background-color 0.18s ease,
    color 0.2s ease;
}

.header-nav-link:hover,
.header-nav-link.router-link-active {
  opacity: 0.92;
}

.header-nav-link--mega-open {
  opacity: 1;
  background-color: rgba(255, 255, 255, 0.22);
}

.mega-menu-panel {
  position: relative;
  z-index: 1;
  background: transparent;
  transform-origin: top center;
  max-height: 2200px;
  opacity: 1;
  overflow: hidden;
  transition:
    opacity 0.5s cubic-bezier(0.32, 0.72, 0, 1),
    max-height 0.52s cubic-bezier(0.32, 0.72, 0, 1),
    transform 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.mega-menu-panel--closing {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
  pointer-events: none;
}

.mega-menu-panel__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.75rem 1.75rem 2.25rem;
  transition: padding 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.mega-menu-panel--closing .mega-menu-panel__inner {
  padding-top: 0;
  padding-bottom: 0;
}

@media (prefers-reduced-motion: reduce) {
  .mega-menu-panel {
    transition-duration: 0.01ms;
  }

  .mega-menu-panel__inner {
    transition-duration: 0.01ms;
  }
}

.header-end {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

/* Hidden at ≥1200px (full nav + CTAs); shown in compact header. */
.header-burger-wrap {
  display: none;
  flex-shrink: 0;
  line-height: 0;
}

/* Compact header: logo + burger; nav & CTAs live in the sheet (< 1200px). */
@media (max-width: 1199px) {
  .header-burger-wrap {
    display: block;
  }

  .header-nav {
    display: none;
  }
}

.header-actions {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 1.35rem;
}

@media (max-width: 1199px) {
  .header-actions {
    display: none;
  }
}

.header-login {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.25rem;
  font-weight: 500;
  color: #ffffff;
  text-decoration: none;
  white-space: nowrap;
  display: inline-block;
  padding: 0.62rem 1.55rem;
  border-radius: 999px;
  background-color: transparent;
  transition:
    background-color 0.28s ease,
    color 0.2s ease;
}

.header-login:hover {
  background-color: rgba(0, 0, 0, 0.7);
}

.header-login:focus-visible {
  background-color: rgba(0, 0, 0, 0.7);
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}

.header-signup {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.25rem;
  font-weight: 400;
  color: #000000;
  background-color: rgba(255, 255, 255, 1);
  border: none;
  border-radius: 999px;
  padding: 0.62rem 1.55rem;
  text-decoration: none;
  display: inline-block;
  white-space: nowrap;
  transition:
    background-color 0.28s ease,
    color 0.2s ease;
}

.header-signup:hover {
  background-color: rgba(255, 255, 255, 0.82);
}

.header-signup:active {
  background-color: rgba(255, 255, 255, 0.72);
}

.header-signup:focus-visible {
  outline: 2px solid rgba(0, 0, 0, 0.22);
  outline-offset: 3px;
}

.logo-icon {
  height: 42px;
  width: auto;
  display: block;
}

.logo-text {
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 1.75rem;
  display: flex;
  align-items: center;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  letter-spacing: -0.03em;
}

.logo-text span {
  font-weight: 600;
}
.logo-text .logo-wordmark {
  color: #ffffff;
  font-weight: 600;
  transition: color 0.2s ease;
}

/* Legal / responsible-disclosure reading pages in light mode: dark header over bright content.
   Exclude mobile sheet and mega dropdown (those keep existing dark chrome). */
html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .logo-text .logo-wordmark {
  color: #111111;
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-nav-link {
  color: #111111;
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-nav-link:hover,
html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-nav-link.router-link-active {
  opacity: 1;
  color: #111111;
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-nav-link--mega-open {
  background-color: rgba(0, 0, 0, 0.08);
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-login {
  color: #111111;
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-login:hover,
html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-login:focus-visible {
  background-color: rgba(0, 0, 0, 0.08);
  outline-color: rgba(0, 0, 0, 0.28);
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-signup {
  color: #ffffff;
  background-color: #111111;
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-signup:hover {
  background-color: rgba(17, 17, 17, 0.88);
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-signup:active {
  background-color: rgba(17, 17, 17, 0.78);
}

html.legal-doc-theme-light .header:not(.header--mobile-nav-open) .header-shell:not(.header-shell--mega) .header-signup:focus-visible {
  outline-color: rgba(17, 17, 17, 0.45);
}

/* Reusable button base styling */
.button {
  display: inline-block;
  background: transparent;
  color: #ffffff;
  border: 1px solid #ffffff;
  border-radius: 8px;
  padding: 1.25rem 3rem;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1.25rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.button:hover {
  background: rgba(255, 255, 255, 0.1);
}

/* Full-screen mobile menu (Revolut-style layout, dark theme) */
.mobile-nav-layer {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  flex-direction: column;
  pointer-events: auto;
}

.mobile-nav-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: #0c0c0c;
}

.mobile-nav-full {
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: #0c0c0c;
}

.mobile-nav-full__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: calc(env(safe-area-inset-top, 0px) + 4.5rem) 1.25rem 1.5rem;
  max-width: 36rem;
  margin: 0 auto;
  width: 100%;
}

.mobile-nav-tabs {
  display: flex;
  flex-wrap: nowrap;
  gap: 0.5rem;
  padding: 1.25rem 0;
  margin: 0 0 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  touch-action: pan-x;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.mobile-nav-tabs::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
  background: transparent;
}

.mobile-nav-tab {
  flex: 0 0 auto;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: rgba(255, 255, 255, 0.55);
  background: transparent;
  border: none;
  border-radius: 999px;
  padding: 0.58rem 1rem;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.mobile-nav-tab:hover {
  color: rgba(255, 255, 255, 0.85);
}

.mobile-nav-tab--active {
  color: #fafafa;
  background: rgba(255, 255, 255, 0.12);
}

.mobile-nav-tab:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}

.mobile-nav-mega {
  min-width: 0;
}

.mobile-nav-footer {
  flex-shrink: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
  padding: 1rem 1.25rem calc(env(safe-area-inset-bottom, 0px) + 1rem);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background: #0a0a0a;
}

.mobile-nav-footer-btn {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-align: center;
  text-decoration: none;
  padding: 0.95rem 1rem;
  border-radius: 999px;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.15s ease;
}

.mobile-nav-footer-btn--login {
  color: #fafafa;
  background: transparent;
  border: 1.5px solid rgba(255, 255, 255, 0.38);
}

.mobile-nav-footer-btn--login:hover,
.mobile-nav-footer-btn--login:focus-visible {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.5);
}

.mobile-nav-footer-btn--signup {
  color: #0a0a0a;
  background: #ffffff;
  border: 1.5px solid #ffffff;
}

.mobile-nav-footer-btn--signup:hover,
.mobile-nav-footer-btn--signup:focus-visible {
  background: rgba(255, 255, 255, 0.92);
}

.mobile-nav-footer-btn:active {
  transform: scale(0.99);
}

.mobile-nav-footer-btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.4);
  outline-offset: 2px;
}

.mobile-sheet-enter-active,
.mobile-sheet-leave-active {
  transition: opacity 0.28s ease;
}

.mobile-sheet-enter-from,
.mobile-sheet-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .mobile-nav-tab,
  .mobile-nav-footer-btn {
    transition: none;
  }
}

/* Tighter header bar on small viewports (burger layout already active above). */
@media (max-width: 768px) {
  .header-start {
    gap: 1.65rem;
  }

  .header-inner {
    padding: 0.6rem 1.4rem;
    gap: 2.25rem;
  }

  .logo-icon {
    height: 36px;
  }

  .logo-text {
    font-size: 1.45rem;
  }
}

@media (max-width: 480px) {
  .header-inner {
    padding: 0.5rem 1.15rem;
    gap: 1.45rem;
  }

  .logo-icon {
    height: 34px;
  }

  .logo-text {
    font-size: 1.3rem;
  }

  .logo-container {
    gap: 0.65rem;
  }
}
</style>
