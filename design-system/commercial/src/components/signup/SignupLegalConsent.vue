<template>
  <div class="signup-legal-consent">
    <Checkbox
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
    >
      <span class="signup-legal-consent__text">
        I agree to the
        <a
          href="/legal/terms"
          target="_blank"
          rel="noopener noreferrer"
          class="signup-legal-consent__link"
          @click.stop
        >Terms of Service</a>,
        <a
          href="/legal/refund-policy"
          target="_blank"
          rel="noopener noreferrer"
          class="signup-legal-consent__link"
          @click.stop
        >Refund policy</a>,
        and
        <a
          href="/legal/privacy"
          target="_blank"
          rel="noopener noreferrer"
          class="signup-legal-consent__link"
          @click.stop
        >Privacy notice</a>.
      </span>
    </Checkbox>
  </div>
</template>

<script>
import Checkbox from '../ui/Checkbox.vue';

export default {
  name: 'SignupLegalConsent',
  components: { Checkbox },
  props: {
    modelValue: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue'],
};
</script>

<style scoped>
.signup-legal-consent {
  text-align: left;
}

.signup-legal-consent :deep(.checkbox-wrapper) {
  align-items: flex-start;
}

.signup-legal-consent :deep(.checkbox-label) {
  line-height: 1.5;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.82);
}

.signup-legal-consent__text {
  display: inline;
}

.signup-legal-consent__link {
  color: rgba(255, 255, 255, 0.95);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.signup-legal-consent__link:hover {
  color: #fff;
}
</style>
