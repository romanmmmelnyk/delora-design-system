<template>
  <button
    type="button"
    :class="['legal-theme-toggle', `legal-theme-toggle--${theme}`]"
    :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
    :aria-pressed="theme === 'light'"
    @click="$emit('toggle')"
  >
    <span class="legal-theme-toggle__icon" aria-hidden="true">
      <svg
        v-if="theme === 'dark'"
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </span>
    <span class="legal-theme-toggle__label">{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
  </button>
</template>

<script>
export default {
  name: 'LegalPageThemeToggle',
  props: {
    theme: {
      type: String,
      required: true,
      validator: (v) => v === 'dark' || v === 'light',
    },
  },
  emits: ['toggle'],
};
</script>

<style scoped>
.legal-theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  padding: 0.38rem 0.8rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    color 0.18s ease,
    box-shadow 0.18s ease;
}

.legal-theme-toggle--dark {
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.88);
}

.legal-theme-toggle--dark:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.28);
}

.legal-theme-toggle--light {
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: rgba(255, 255, 255, 0.85);
  color: rgba(0, 0, 0, 0.72);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.legal-theme-toggle--light:hover {
  background: #fff;
  border-color: rgba(0, 0, 0, 0.18);
}

.legal-theme-toggle:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.legal-theme-toggle__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.95;
}

.legal-theme-toggle__icon svg {
  display: block;
}

.legal-theme-toggle__label {
  line-height: 1;
}
</style>
