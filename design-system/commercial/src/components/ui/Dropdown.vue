<template>
  <div class="dropdown-container" ref="dropdownRef">
    <button
      class="dropdown-trigger"
      :class="{ 'dropdown-open': isOpen }"
      type="button"
      @click="toggleDropdown"
    >
      <span class="dropdown-value">{{ displayValue }}</span>
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="dropdown-icon"
        :class="{ rotated: isOpen }"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <Transition name="dropdown">
      <div
        v-if="isOpen"
        class="dropdown-menu"
        :style="menuZStyle"
        @click.stop
      >
        <button
          v-for="option in options"
          :key="String(getOptionValue(option))"
          type="button"
          class="dropdown-option"
          :class="{ active: isSelected(option) }"
          @click="selectOption(option)"
        >
          {{ getOptionLabel(option) }}
        </button>
      </div>
    </Transition>

    <div
      v-if="isOpen"
      class="dropdown-overlay"
      :style="overlayZStyle"
      @click="closeDropdown"
    ></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  modelValue: {
    type: [String, Number],
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
  placeholder: String,
  nestedInOverlay: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const overlayZStyle = computed(() => ({
  zIndex: props.nestedInOverlay ? 1140 : 998,
}));

const menuZStyle = computed(() => ({
  zIndex: props.nestedInOverlay ? 1151 : 999,
}));

const dropdownRef = ref(null);
const isOpen = ref(false);

const getOptionValue = (option) => {
  if (typeof option === 'object' && option !== null) {
    return option.value;
  }
  return option;
};

const getOptionLabel = (option) => {
  if (typeof option === 'object' && option !== null) {
    return option.label;
  }
  return String(option);
};

const displayValue = computed(() => {
  const option = props.options.find((opt) => getOptionValue(opt) === props.modelValue);
  if (option) return getOptionLabel(option);
  if (props.modelValue === undefined || props.modelValue === null) {
    return props.placeholder || 'Select...';
  }
  return String(props.modelValue);
});

const isSelected = (option) => getOptionValue(option) === props.modelValue;

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const closeDropdown = () => {
  isOpen.value = false;
};

const selectOption = (option) => {
  emit('update:modelValue', getOptionValue(option));
  closeDropdown();
};

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    closeDropdown();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
@import './commercial-ui-tokens.css';

.dropdown-container {
  position: relative;
  width: 100%;
}

.dropdown-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.375rem 0.5rem;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  color: var(--color-text);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
  gap: 0.5rem;
}

.dropdown-trigger:hover {
  border-color: var(--color-accent);
  background: var(--color-background-mute);
}

.dropdown-trigger.dropdown-open {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-alpha);
}

.dropdown-value {
  flex: 1;
  text-align: left;
}

.dropdown-icon {
  color: var(--color-text-muted);
  transition: transform 0.3s ease;
  flex-shrink: 0;
}

.dropdown-icon.rotated {
  transform: rotate(180deg);
}

.dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 998;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 0.25rem);
  left: 0;
  right: 0;
  background: var(--color-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-lg);
  z-index: 999;
  max-height: 200px;
  overflow-y: auto;
  padding: 0.25rem;
}

.dropdown-option {
  width: 100%;
  padding: 0.5rem 0.75rem;
  text-align: left;
  background: transparent;
  border: none;
  border-radius: var(--border-radius);
  color: var(--color-text);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dropdown-option:hover {
  background: var(--color-background-mute);
  color: var(--color-accent);
}

.dropdown-option.active {
  background: var(--color-accent-alpha);
  color: var(--color-accent);
  font-weight: 600;
}

.dropdown-enter-active {
  transition: all 0.3s ease-out;
}

.dropdown-leave-active {
  transition: all 0.2s ease-in;
}

.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.dropdown-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.dropdown-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.dropdown-menu::-webkit-scrollbar {
  width: 6px;
}

.dropdown-menu::-webkit-scrollbar-track {
  background: var(--color-background);
  border-radius: var(--border-radius);
}

.dropdown-menu::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: var(--border-radius);
}

.dropdown-menu::-webkit-scrollbar-thumb:hover {
  background: var(--color-accent);
}
</style>
