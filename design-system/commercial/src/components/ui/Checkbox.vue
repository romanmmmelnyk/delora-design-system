<template>
  <label class="checkbox-wrapper" :class="{ disabled: disabled }" @click.stop>
    <input
      type="checkbox"
      :checked="modelValue"
      class="checkbox-input"
      :disabled="disabled"
      @change="handleChange"
      @click.stop
    />
    <span class="checkbox-custom" :class="{ checked: modelValue, disabled: disabled }">
      <svg
        v-if="modelValue"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="checkbox-icon"
      >
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
    <span v-if="$slots.default" class="checkbox-label">
      <slot></slot>
    </span>
  </label>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const handleChange = (event) => {
  event.preventDefault();
  event.stopPropagation();
  emit('update:modelValue', event.target.checked);
};
</script>

<style scoped>
@import './commercial-ui-tokens.css';

.checkbox-wrapper {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
  transition: opacity 0.2s ease;
}

.checkbox-wrapper.disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.checkbox-custom {
  position: relative;
  width: 22px;
  height: 22px;
  min-width: 22px;
  min-height: 22px;
  margin-top: 0.1rem;
  border: 1.5px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-background);
  transition:
    border-color 0.2s ease,
    background 0.2s ease,
    box-shadow 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.checkbox-wrapper:hover:not(.disabled) .checkbox-custom:not(.checked) {
  border-color: rgba(255, 255, 255, 0.35);
  background: var(--color-background-mute);
}

.checkbox-custom.checked {
  background: var(--color-accent);
  border-color: var(--color-accent);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.12),
    0 2px 8px rgba(0, 0, 0, 0.25);
}

.checkbox-wrapper:hover:not(.disabled) .checkbox-custom.checked {
  background: var(--color-accent-hover);
  border-color: var(--color-accent-hover);
}

.checkbox-custom.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.checkbox-icon {
  color: var(--color-bg-primary);
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  animation: checkmark 0.22s ease forwards;
}

@keyframes checkmark {
  to {
    stroke-dashoffset: 0;
  }
}

.checkbox-label {
  color: var(--color-text);
  font-size: 0.9375rem;
  line-height: 1.45;
  user-select: none;
}
</style>
