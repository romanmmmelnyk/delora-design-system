<template>
  <div class="sp-picker" ref="rootRef">
    <button
      type="button"
      class="sp-picker__trigger"
      :class="{ 'sp-picker__trigger--open': isOpen }"
      :id="inputId"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="sp-picker__value">
        <SocialPlatformGlyph :platform="modelValue" />
        <span class="sp-picker__label">{{ selectedLabel }}</span>
      </span>
      <svg
        class="sp-picker__chevron"
        :class="{ 'sp-picker__chevron--up': isOpen }"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>

    <transition name="sp-picker-dd">
      <div v-if="isOpen" class="sp-picker__dropdown" @click.stop>
        <div class="sp-picker__list" role="listbox">
          <button
            v-for="opt in platforms"
            :key="opt.value"
            type="button"
            class="sp-picker__option"
            :class="{ 'sp-picker__option--active': modelValue === opt.value }"
            role="option"
            :aria-selected="modelValue === opt.value"
            @click="select(opt.value)"
          >
            <SocialPlatformGlyph :platform="opt.value" />
            <span class="sp-picker__option-label">{{ opt.label }}</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { SOCIAL_PLATFORMS } from '../../data/socialPlatforms.js';
import SocialPlatformGlyph from './SocialPlatformGlyph.vue';

export default {
  name: 'SocialPlatformPicker',
  components: {
    SocialPlatformGlyph,
  },
  props: {
    modelValue: {
      type: String,
      required: true,
    },
    inputId: {
      type: String,
      default: 'social-platform',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isOpen: false,
      platforms: SOCIAL_PLATFORMS,
    };
  },
  computed: {
    selectedLabel() {
      const o = this.platforms.find((p) => p.value === this.modelValue);
      return o ? o.label : this.modelValue;
    },
  },
  mounted() {
    document.addEventListener('click', this.onDocClick);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.onDocClick);
  },
  methods: {
    toggle() {
      if (this.disabled) return;
      this.isOpen = !this.isOpen;
    },
    close() {
      this.isOpen = false;
    },
    select(value) {
      this.$emit('update:modelValue', value);
      this.close();
    },
    onDocClick(e) {
      if (this.$refs.rootRef && !this.$refs.rootRef.contains(e.target)) {
        this.close();
      }
    },
  },
};
</script>

<style scoped>
.sp-picker {
  position: relative;
  width: 100%;
}

.sp-picker__trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.sp-picker__trigger:hover:not(:disabled) {
  border-color: rgba(255, 255, 255, 0.45);
  background: rgba(255, 255, 255, 0.08);
}

.sp-picker__trigger--open {
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.12);
}

.sp-picker__trigger:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.sp-picker__value {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
  text-align: left;
}

.sp-picker__label {
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sp-picker__chevron {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.65);
  transition: transform 0.25s ease;
}

.sp-picker__chevron--up {
  transform: rotate(180deg);
}

.sp-picker__dropdown {
  position: absolute;
  top: calc(100% + 0.45rem);
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 0.5rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(18, 18, 20, 0.98);
  backdrop-filter: blur(12px);
  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.04) inset;
  max-height: min(18.5rem, 52vh);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sp-picker__list {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.15rem;
}

.sp-picker__list::-webkit-scrollbar {
  width: 6px;
}

.sp-picker__list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
}

.sp-picker__list::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.18);
  border-radius: 3px;
}

.sp-picker__option {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  width: 100%;
  padding: 0.55rem 0.65rem;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.15s ease,
    border-color 0.15s ease;
}

.sp-picker__option:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.12);
}

.sp-picker__option--active {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.22);
}

.sp-picker__option-label {
  flex: 1;
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.sp-picker-dd-enter-active {
  transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
}

.sp-picker-dd-leave-active {
  transition: all 0.16s cubic-bezier(0.4, 0, 1, 1);
}

.sp-picker-dd-enter-from,
.sp-picker-dd-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}
</style>
