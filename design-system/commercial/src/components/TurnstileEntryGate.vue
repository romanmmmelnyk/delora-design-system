<template>
  <div class="teg" role="dialog" aria-modal="true" aria-labelledby="teg-heading">
    <div class="teg__panel" :aria-busy="widgetLoading ? 'true' : 'false'">
      <p id="teg-heading" class="teg__title">Verify to continue</p>
      <div class="teg__widget-host">
        <div ref="mountEl" class="teg__widget" />
        <div v-show="widgetLoading" class="teg__loader" aria-live="polite">
          <span class="teg__spinner" aria-hidden="true" />
          <span class="teg__loader-label">Loading…</span>
        </div>
      </div>
      <p v-if="errorMsg" class="teg__err" role="alert">{{ errorMsg }}</p>
      <button v-if="errorMsg" type="button" class="teg__retry" @click="retry">Try again</button>
    </div>
  </div>
</template>

<script>
const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

export default {
  name: 'TurnstileEntryGate',
  props: {
    siteKey: {
      type: String,
      required: true,
    },
    /** sessionStorage key when verification succeeds (per-app). */
    storageKey: {
      type: String,
      default: 'delora_entry_gate_v1',
    },
  },
  emits: ['passed'],
  data() {
    return {
      errorMsg: '',
      widgetId: null,
      /** True only while the Turnstile script is loading or the widget is being mounted — not while Cloudflare runs the challenge. */
      widgetLoading: true,
    };
  },
  mounted() {
    void this.init();
  },
  beforeUnmount() {
    this.destroyWidget();
  },
  methods: {
    loadScript() {
      if (typeof document === 'undefined') return Promise.reject(new Error('No document'));
      if (typeof window !== 'undefined' && window.turnstile) return Promise.resolve();
      return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = TURNSTILE_SCRIPT;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Could not load verification script'));
        document.head.appendChild(s);
      });
    },
    destroyWidget() {
      if (typeof window !== 'undefined' && window.turnstile && this.widgetId != null) {
        try {
          window.turnstile.remove(this.widgetId);
        } catch {
          /* ignore */
        }
      }
      this.widgetId = null;
    },
    async init() {
      this.errorMsg = '';
      this.widgetLoading = true;
      this.destroyWidget();
      const el = this.$refs.mountEl;
      if (!this.siteKey || !el) {
        this.widgetLoading = false;
        this.errorMsg = 'Verification is not configured.';
        return;
      }
      try {
        await this.loadScript();
      } catch (e) {
        this.widgetLoading = false;
        this.errorMsg = e instanceof Error ? e.message : 'Could not load verification.';
        return;
      }
      if (!window.turnstile || !this.$refs.mountEl) {
        this.widgetLoading = false;
        return;
      }

      const host = this.$refs.mountEl;
      try {
        this.widgetId = window.turnstile.render(host, {
          sitekey: this.siteKey,
          theme: 'dark',
          size: 'normal',
          appearance: 'interaction-only',
          callback: () => {
            try {
              if (typeof sessionStorage !== 'undefined') {
                sessionStorage.setItem(this.storageKey, '1');
              }
            } catch {
              /* ignore quota / private mode */
            }
            this.$emit('passed');
          },
          'error-callback': () => {
            this.widgetLoading = false;
            this.errorMsg = 'Verification could not start. Please try again.';
          },
          'unsupported-callback': () => {
            this.widgetLoading = false;
            this.errorMsg = 'Verification is not supported in this browser.';
          },
          'expired-callback': () => {
            this.errorMsg = 'Verification expired. Please try again.';
            this.destroyWidget();
            void this.$nextTick(() => void this.init());
          },
        });
      } catch {
        this.widgetLoading = false;
        this.errorMsg = 'Verification could not start. Please try again.';
        return;
      }
      await this.$nextTick();
      this.widgetLoading = false;
    },
    retry() {
      void this.init();
    },
  },
};
</script>

<style scoped>
.teg {
  position: fixed;
  inset: 0;
  z-index: 200000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(80, 90, 140, 0.35), #030304);
}

.teg__panel {
  width: 100%;
  max-width: 26rem;
  padding: 1.25rem 1.25rem 1.35rem;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(12, 12, 14, 0.96);
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.55);
  text-align: center;
}

.teg__title {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  letter-spacing: -0.02em;
}

.teg__widget-host {
  min-height: 0;
  /* Center the widget; do NOT use flex on the mount node — Turnstile injects layout that breaks as flex items. */
  display: flex;
  justify-content: center;
}

.teg__loader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.65rem;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.5);
  pointer-events: none;
}

.teg__loader-label {
  font-family: 'DM Sans', sans-serif;
}

.teg__spinner {
  box-sizing: border-box;
  flex-shrink: 0;
  width: 1.125rem;
  height: 1.125rem;
  border: 2px solid rgba(255, 255, 255, 0.12);
  border-top-color: rgba(255, 255, 255, 0.75);
  border-radius: 50%;
  animation: teg-spin 0.75s linear infinite;
}

@keyframes teg-spin {
  to {
    transform: rotate(360deg);
  }
}

.teg__widget {
  display: block;
  min-height: 72px;
}

/* Turnstile injects an iframe; default iframe border reads as a harsh light outline on dark UI. */
.teg__widget :deep(iframe) {
  display: block;
  border: 0;
  margin: 0 auto;
}

.teg__err {
  margin: 0.85rem 0 0;
  font-size: 0.8125rem;
  color: #f87171;
}

.teg__retry {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #0a0a0b;
  background: #fff;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.teg__retry:hover {
  opacity: 0.92;
}
</style>
