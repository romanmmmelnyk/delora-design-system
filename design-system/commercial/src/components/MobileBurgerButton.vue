<template>
  <button
    type="button"
    class="mobile-burger"
    :class="{ 'is-open': isOpen, 'light-theme': lightTheme }"
    aria-label="Menu"
    :aria-expanded="isOpen"
    @click="$emit('toggle')"
  >
    <svg class="mobile-burger__circle-svg" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mobileBurgerCircleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: #06d1d4; stop-opacity: 1" />
          <stop offset="100%" style="stop-color: #3628a0; stop-opacity: 1" />
        </linearGradient>
      </defs>
      <circle
        cx="30"
        cy="30"
        r="28"
        stroke="url(#mobileBurgerCircleGrad)"
        stroke-width="2"
        fill="none"
        class="mobile-burger__circle-outline"
      />
    </svg>
    <div class="mobile-burger__lines" :class="{ 'is-open': isOpen }"></div>
  </button>
</template>

<script>
export default {
  name: 'MobileBurgerButton',
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    },
    lightTheme: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['toggle'],
};
</script>

<style scoped>
.mobile-burger {
  --burger-line: rgba(255, 255, 255, 0.92);
  position: relative;
  display: flex;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  padding: 12px;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  transition: background-color 0.2s ease;
}

.mobile-burger:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.mobile-burger.light-theme {
  --burger-line: rgba(17, 17, 17, 0.88);
}

.mobile-burger.light-theme:hover {
  background-color: rgba(0, 0, 0, 0.06);
}

.mobile-burger__circle-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.mobile-burger__circle-outline {
  stroke-dasharray: 176;
  stroke-dashoffset: 176;
  transition: stroke-dashoffset 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-burger:hover .mobile-burger__circle-outline {
  stroke-dashoffset: 0;
}

.mobile-burger.is-open .mobile-burger__circle-outline {
  stroke-dashoffset: 0;
}

.mobile-burger:not(.is-open):not(:hover) .mobile-burger__circle-outline {
  stroke-dashoffset: 176;
}

/* Two lines from ::before/::after so width is identical (left/right stretch, no flex quirks). */
.mobile-burger__lines {
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 28px;
  height: 16px; /* 2px line + 12px gap + 2px line */
}

.mobile-burger__lines::before,
.mobile-burger__lines::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--burger-line);
  border-radius: 0;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

.mobile-burger__lines::before {
  top: 0;
}

.mobile-burger__lines::after {
  bottom: 0;
}

.mobile-burger__lines.is-open::before {
  transform: translateY(7px) rotate(45deg);
}

.mobile-burger__lines.is-open::after {
  transform: translateY(-7px) rotate(-45deg);
}

@media (prefers-reduced-motion: reduce) {
  .mobile-burger__circle-outline {
    transition: none;
  }

  .mobile-burger:hover .mobile-burger__circle-outline {
    stroke-dashoffset: 0;
  }

  .mobile-burger__lines::before,
  .mobile-burger__lines::after {
    transition: none;
  }
}

@media (max-width: 480px) {
  .mobile-burger {
    width: 50px;
    height: 50px;
    padding: 10px;
  }

  .mobile-burger__lines {
    width: 24px;
    height: 13px; /* 1.5 + 10 + 1.5 */
  }

  .mobile-burger__lines::before,
  .mobile-burger__lines::after {
    height: 1.5px;
  }

  .mobile-burger__lines.is-open::before {
    transform: translateY(5.75px) rotate(45deg);
  }

  .mobile-burger__lines.is-open::after {
    transform: translateY(-5.75px) rotate(-45deg);
  }
}
</style>
