<template>
  <div class="phone-validation-step">
    <h2>Phone Number (Optional)</h2>
    <p class="subtitle">Add your phone number for account recovery</p>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="form-group">
        <label for="countryCode">Country Code</label>
        <CustomCountryCodePicker
          :model-value="formData.countryCode"
          @update:model-value="onCountryCodeChange"
        />
      </div>

      <div class="form-group">
        <label for="phoneNumber">Phone Number</label>
        <input
          id="phoneNumber"
          v-model="formData.phoneNumber"
          type="tel"
          placeholder="1234567890"
          autocomplete="tel-national"
          @input="onPhoneInput"
        />
      </div>

      <div v-if="displayError" class="error-message" role="alert">
        {{ displayError }}
      </div>

      <div class="button-group">
        <button
          type="button"
          class="back-button"
          :disabled="resetting"
          @click="handleBack"
        >
          {{ resetting ? 'Resetting…' : 'Back' }}
        </button>
        <button
          type="submit"
          :disabled="loading"
          class="continue-button"
          :class="{ 'continue-button--primary': hasPhoneInput || loading }"
        >
          <span class="continue-button__inner">
            <transition name="action-label" mode="out-in">
              <span
                :key="loading ? 'v' : hasPhoneInput ? 'c' : 's'"
                class="continue-button__label"
              >
                {{ loading ? 'Verifying...' : hasPhoneInput ? 'Continue' : 'Skip' }}
              </span>
            </transition>
          </span>
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import CustomCountryCodePicker from './CustomCountryCodePicker.vue';
import { validateSignupPhone } from '../../utils/phoneSignupValidation.js';

export default {
  name: 'PhoneValidationStep',
  components: {
    CustomCountryCodePicker,
  },
  props: {
    resetting: {
      type: Boolean,
      default: false,
    },
    /** API / session errors from SignupView (shown together with client validation) */
    serverError: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      formData: {
        countryCode: '+44',
        phoneNumber: '',
      },
      loading: false,
      localError: null,
    };
  },
  computed: {
    hasPhoneInput() {
      return Boolean(this.formData.phoneNumber.trim());
    },
    displayError() {
      return this.localError || this.serverError || null;
    },
  },
  methods: {
    onPhoneInput() {
      this.clearErrors();
    },
    onCountryCodeChange(value) {
      this.formData.countryCode = value;
      this.clearErrors();
    },
    clearErrors() {
      this.localError = null;
      this.$emit('clear-phone-error');
    },
    async handleSubmit() {
      // Prevent duplicate submissions
      if (this.loading) {
        return;
      }

      if (!this.formData.phoneNumber.trim()) {
        this.$emit('skip');
        return;
      }

      const check = validateSignupPhone(
        this.formData.countryCode,
        this.formData.phoneNumber,
      );
      if (!check.ok) {
        this.localError = check.message;
        return;
      }

      this.clearErrors();
      this.loading = true;

      // Emit submit event - parent will handle API call and step advancement
      this.$emit('submit', {
        phoneNumber: this.formData.phoneNumber.trim(),
        countryCode: this.formData.countryCode,
      });

      // Keep loading state - parent will reset it on error or success
    },
    handleBack() {
      this.$emit('start-over');
    },
  },
};
</script>

<style scoped>
.phone-validation-step {
  max-width: 400px;
  margin: 0 auto;
}

h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  text-align: center;
}

.subtitle {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  text-align: center;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 500;
  font-size: 0.875rem;
}

input {
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.error-message {
  padding: 0.75rem;
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.5);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 0.875rem;
}

.button-group {
  display: flex;
  gap: 1rem;
}

.back-button,
.continue-button {
  flex: 1;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
}

.continue-button {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  transition:
    background 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    border-color 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.35s ease,
    box-shadow 0.5s cubic-bezier(0.34, 1.2, 0.64, 1),
    transform 0.45s cubic-bezier(0.34, 1.35, 0.64, 1);
}

.back-button {
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: #ffffff;
  transition: background 0.3s ease, border-color 0.3s ease, opacity 0.3s ease;
}

.back-button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.back-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.continue-button:not(.continue-button--primary) {
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: #ffffff;
}

.continue-button:not(.continue-button--primary):hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.continue-button--primary {
  border: 1px solid #ffffff;
  background: #ffffff;
  color: #000000;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.15),
    0 6px 28px rgba(255, 255, 255, 0.22),
    0 2px 8px rgba(0, 0, 0, 0.2);
  animation: continue-activate 0.65s cubic-bezier(0.34, 1.25, 0.64, 1) forwards;
}

.continue-button--primary::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(
    105deg,
    transparent 35%,
    rgba(255, 255, 255, 0.45) 50%,
    transparent 65%
  );
  transform: translateX(-120%);
  animation: continue-shine 0.75s ease 0.12s forwards;
  pointer-events: none;
}

.continue-button--primary:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.92);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.2),
    0 8px 32px rgba(255, 255, 255, 0.18),
    0 2px 10px rgba(0, 0, 0, 0.18);
}

.continue-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.continue-button:disabled::after {
  opacity: 0;
  animation: none;
}

.continue-button__inner {
  position: relative;
  z-index: 1;
  display: inline-flex;
  min-height: 1.25em;
  align-items: center;
  justify-content: center;
}

.continue-button__label {
  display: inline-block;
}

.action-label-enter-active,
.action-label-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-label-enter-from {
  opacity: 0;
  transform: translateY(0.35em);
}

.action-label-leave-to {
  opacity: 0;
  transform: translateY(-0.3em);
}

@keyframes continue-activate {
  0% {
    transform: scale(0.94);
    box-shadow: 0 0 0 rgba(255, 255, 255, 0);
  }
  55% {
    transform: scale(1.03);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.25),
      0 10px 40px rgba(255, 255, 255, 0.35),
      0 4px 14px rgba(0, 0, 0, 0.15);
  }
  100% {
    transform: scale(1);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.15),
      0 6px 28px rgba(255, 255, 255, 0.22),
      0 2px 8px rgba(0, 0, 0, 0.2);
  }
}

@keyframes continue-shine {
  to {
    transform: translateX(120%);
  }
}
</style>


