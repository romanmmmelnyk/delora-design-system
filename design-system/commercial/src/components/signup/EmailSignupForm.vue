<template>
  <div class="email-signup-form">
    <h2>Create Your Account</h2>
    <p class="subtitle">Enter your details to get started</p>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="form-group">
        <label for="firstName">First Name *</label>
        <input
          id="firstName"
          v-model="formData.firstName"
          type="text"
          :class="{ 'error': touchedFields.firstName && fieldErrors.firstName }"
          placeholder="John"
          @input="handleFieldInput('firstName', $event)"
          @blur="handleFieldBlur('firstName', $event)"
        />
        <span v-if="touchedFields.firstName && fieldErrors.firstName" class="field-error">
          {{ fieldErrors.firstName }}
        </span>
      </div>

      <div class="form-group">
        <label for="lastName">Last Name *</label>
        <input
          id="lastName"
          v-model="formData.lastName"
          type="text"
          :class="{ 'error': touchedFields.lastName && fieldErrors.lastName }"
          placeholder="Doe"
          @input="handleFieldInput('lastName', $event)"
          @blur="handleFieldBlur('lastName', $event)"
        />
        <span v-if="touchedFields.lastName && fieldErrors.lastName" class="field-error">
          {{ fieldErrors.lastName }}
        </span>
      </div>

      <div class="form-group">
        <label for="email">Email *</label>
        <div class="email-input-wrapper">
          <input
            id="email"
            v-model="formData.email"
            type="email"
            :class="{ 'error': touchedFields.email && fieldErrors.email, 'verified': emailVerified }"
            placeholder="john@example.com"
            :disabled="emailVerified"
            @input="handleFieldInput('email', $event)"
            @blur="handleFieldBlur('email', $event)"
          />
          <button
            v-if="!emailVerified"
            type="button"
            @click="sendVerificationCode"
            :disabled="sendCodeButtonDisabled"
            class="send-code-button"
          >
            {{ sendCodeButtonLabel }}
          </button>
          <span v-if="emailVerified" class="verified-badge">✓ Done</span>
        </div>
        <span v-if="touchedFields.email && fieldErrors.email" class="field-error">
          {{ fieldErrors.email }}
        </span>
        <div v-if="codeSent && !emailVerified" class="verification-code-group">
          <label for="verificationCode">Verification Code</label>
          <p class="verification-code-expiry">This code will expire in 15 minutes.</p>
          <div class="code-input-wrapper">
            <div class="code-input-shell">
              <input
                id="verificationCode"
                v-model="verificationCode"
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                placeholder="Enter code"
                maxlength="6"
                class="code-input code-input--accent"
                @input="handleCodeInput"
              />
            </div>
            <button
              type="button"
              @click="verifyEmailCode"
              :disabled="verifyingCode || !verificationCode || verificationCode.length < 6"
              class="verify-button"
            >
              {{ verifyingCode ? 'Verifying...' : 'Verify' }}
            </button>
          </div>
          <span v-if="verificationError" class="field-error">
            {{ verificationError }}
          </span>
        </div>
      </div>

      <div class="form-group">
        <label for="password">Password *</label>
        <input
          id="password"
          v-model="formData.password"
          type="password"
          :class="{ 'error': touchedFields.password && fieldErrors.password }"
          placeholder="••••••••"
          @input="handleFieldInput('password', $event)"
          @blur="handleFieldBlur('password', $event)"
        />
        <small>Must be at least 8 characters, include 1 number and 1 uppercase letter</small>
        <span v-if="touchedFields.password && fieldErrors.password" class="field-error">
          {{ fieldErrors.password }}
        </span>
      </div>

      <div class="form-group">
        <label for="confirmPassword">Confirm Password *</label>
        <input
          id="confirmPassword"
          v-model="formData.confirmPassword"
          type="password"
          :class="{ 'error': touchedFields.confirmPassword && fieldErrors.confirmPassword }"
          placeholder="••••••••"
          @input="handleFieldInput('confirmPassword', $event)"
          @blur="handleFieldBlur('confirmPassword', $event)"
        />
        <span v-if="touchedFields.confirmPassword && fieldErrors.confirmPassword" class="field-error">
          {{ fieldErrors.confirmPassword }}
        </span>
      </div>

      <div v-if="error" class="error-message">
        {{ error }}
      </div>

      <SignupLegalConsent v-model="consentAccepted" />

      <button
        type="submit"
        :disabled="loading || !emailVerified || !consentAccepted"
        class="submit-button"
      >
        {{ loading ? 'Creating Account...' : 'Continue' }}
      </button>
    </form>
  </div>
</template>

<script>
import { validateField, validateForm, isFormValid } from '../../utils/validation.js';
import apiClient from '../../api/client.js';
import SignupLegalConsent from './SignupLegalConsent.vue';

export default {
  name: 'EmailSignupForm',
  components: { SignupLegalConsent },
  data() {
    return {
      formData: {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      loading: false,
      error: null,
      fieldErrors: {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
      },
      touchedFields: {
        firstName: false,
        lastName: false,
        email: false,
        password: false,
        confirmPassword: false,
      },
      // Email verification state
      codeSent: false,
      emailVerified: false,
      verificationCode: '',
      sendingCode: false,
      verifyingCode: false,
      verificationError: null,
      resendSecondsLeft: 0,
      resendTimerId: null,
      consentAccepted: false,
    };
  },
  computed: {
    isEmailValid() {
      if (!this.formData.email || !this.formData.email.trim()) {
        return false;
      }
      // Check if there's a validation error
      const emailError = validateField('email', this.formData.email, this.formData);
      return !emailError;
    },
    sendCodeButtonDisabled() {
      return (
        this.sendingCode ||
        !this.isEmailValid ||
        (this.codeSent && this.resendSecondsLeft > 0)
      );
    },
    sendCodeButtonLabel() {
      if (this.sendingCode) {
        return 'Sending...';
      }
      if (this.codeSent && this.resendSecondsLeft > 0) {
        const m = Math.floor(this.resendSecondsLeft / 60);
        const s = this.resendSecondsLeft % 60;
        return `Resend in ${m}:${s.toString().padStart(2, '0')}`;
      }
      if (this.codeSent) {
        return 'Resend';
      }
      return 'Send Code';
    },
  },
  watch: {
    'formData.email'() {
      // Reset verification state when email changes
      if (this.emailVerified || this.codeSent) {
        this.clearResendCooldown();
        this.emailVerified = false;
        this.codeSent = false;
        this.verificationCode = '';
        this.verificationError = null;
      }
    },
  },
  beforeUnmount() {
    this.clearResendCooldown();
  },
  methods: {
    /**
     * Handle field input event - validate on input
     * @param {string} fieldName - Name of the field
     * @param {Event} event - Input event
     */
    handleFieldInput(fieldName, event) {
      // Update formData first (v-model handles this, but ensure it's synced)
      this.formData[fieldName] = event.target.value;
      
      // Mark field as touched
      this.touchedFields[fieldName] = true;

      // Validate the field using shared validation utility
      const error = validateField(fieldName, this.formData[fieldName], this.formData);

      // Update error state (Vue 3 - direct assignment)
      this.fieldErrors[fieldName] = error;

      // If password changed, re-validate confirmPassword if it's been touched
      if (fieldName === 'password' && this.touchedFields.confirmPassword) {
        const confirmError = validateField('confirmPassword', this.formData.confirmPassword, this.formData);
        this.fieldErrors.confirmPassword = confirmError;
      }
    },

    /**
     * Handle field blur event - validate on blur
     * @param {string} fieldName - Name of the field
     * @param {Event} event - Blur event
     */
    handleFieldBlur(fieldName, event) {
      // Mark field as touched
      this.touchedFields[fieldName] = true;

      // Validate the field using shared validation utility
      const error = validateField(fieldName, this.formData[fieldName], this.formData);

      // Update error state (Vue 3 - direct assignment)
      this.fieldErrors[fieldName] = error;
    },

    /**
     * Validate entire form
     * @returns {boolean} True if form is valid
     */
    validateForm() {
      // Mark all fields as touched
      Object.keys(this.touchedFields).forEach((field) => {
        this.touchedFields[field] = true;
      });

      // Validate all fields
      const errors = validateForm(this.formData);
      
      // Update field errors (Vue 3 - direct assignment)
      Object.keys(this.fieldErrors).forEach((field) => {
        this.fieldErrors[field] = errors[field] || '';
      });

      return isFormValid(this.formData);
    },

    clearResendCooldown() {
      if (this.resendTimerId != null) {
        clearInterval(this.resendTimerId);
        this.resendTimerId = null;
      }
      this.resendSecondsLeft = 0;
    },

    startResendCooldown() {
      this.clearResendCooldown();
      this.resendSecondsLeft = 120;
      this.resendTimerId = setInterval(() => {
        this.resendSecondsLeft -= 1;
        if (this.resendSecondsLeft <= 0) {
          this.clearResendCooldown();
        }
      }, 1000);
    },

    async sendVerificationCode() {
      // Validate email first
      const emailError = validateField('email', this.formData.email, this.formData);
      if (emailError) {
        this.touchedFields.email = true;
        this.fieldErrors.email = emailError;
        return;
      }

      this.sendingCode = true;
      this.verificationError = null;

      try {
        await apiClient.sendEmailVerificationCode(this.formData.email.trim());
        this.codeSent = true;
        this.verificationCode = '';
        this.startResendCooldown();
      } catch (err) {
        if (err.errorCode === 'EMAIL_EXISTS' || err.errorCode === 'EMAIL_BLACKLISTED') {
          this.$emit('email-exists', { message: err.message, errorCode: err.errorCode });
        } else {
          this.verificationError = err.message || 'Failed to send verification code. Please try again.';
        }
      } finally {
        this.sendingCode = false;
      }
    },

    async verifyEmailCode() {
      if (!this.verificationCode || this.verificationCode.length < 6) {
        return;
      }

      this.verifyingCode = true;
      this.verificationError = null;

      try {
        await apiClient.verifyEmailCode(this.formData.email.trim(), this.verificationCode);
        this.clearResendCooldown();
        this.emailVerified = true;
        this.verificationError = null;
      } catch (err) {
        this.verificationError = err.message || 'Invalid verification code. Please try again.';
        this.verificationCode = '';
      } finally {
        this.verifyingCode = false;
      }
    },

    handleCodeInput(event) {
      // Only allow numbers
      this.verificationCode = event.target.value.replace(/\D/g, '');
      this.verificationError = null;
    },

    async handleSubmit(event) {
      // Prevent default form submission
      event.preventDefault();

      // Check if email is verified
      if (!this.emailVerified) {
        this.error = 'Please verify your email address before continuing.';
        return;
      }

      if (!this.consentAccepted) {
        this.error =
          'Please agree to the Terms of Service, Refund policy, and Privacy policy to continue.';
        return;
      }

      // Clear previous errors
      this.error = null;

      // Validate form
      if (!this.validateForm()) {
        // Focus on first field with error
        const firstErrorField = Object.keys(this.fieldErrors).find(
          (key) => this.fieldErrors[key]
        );
        if (firstErrorField) {
          const input = document.getElementById(firstErrorField);
          if (input) {
            input.focus();
          }
        }
        return;
      }

      // Prevent duplicate submissions
      if (this.loading) {
        return;
      }

      this.loading = true;

      // Emit submit event - parent will handle API call and step advancement
      this.$emit('submit', {
        email: this.formData.email.trim(),
        password: this.formData.password,
        firstName: this.formData.firstName.trim(),
        lastName: this.formData.lastName.trim(),
        acceptedLegalTerms: true,
      });
      
      // Keep loading state - parent will reset it on error or success
      // If parent doesn't advance step, we'll need to reset loading manually
      // This will be handled by a watcher or the parent can emit an event back
    },
  },
};
</script>

<style scoped>
.email-signup-form {
  max-width: 400px;
  margin: 0 auto;
  animation: email-signup-form-enter 0.95s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes email-signup-form-enter {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

input.error {
  border-color: rgba(239, 68, 68, 0.8);
  background: rgba(239, 68, 68, 0.1);
}

input.error:focus {
  border-color: rgba(239, 68, 68, 1);
  background: rgba(239, 68, 68, 0.15);
}

input.verified {
  border-color: rgba(34, 197, 94, 0.8);
  background: rgba(34, 197, 94, 0.1);
}

input.verified:focus {
  border-color: rgba(34, 197, 94, 1);
  background: rgba(34, 197, 94, 0.15);
}

input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.email-input-wrapper {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  flex-wrap: wrap;
}

.email-input-wrapper input {
  flex: 1;
  min-width: 0;
}

.send-code-button {
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.send-code-button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
}

.send-code-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.verified-badge {
  padding: 0.75rem 1rem;
  border: 1px solid rgba(34, 197, 94, 0.5);
  border-radius: 8px;
  background: rgba(34, 197, 94, 0.2);
  color: #86efac;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 0.875rem;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.verification-code-group {
  --v-accent: #ffffff;
  --v-accent-dark: #636366;

  margin-top: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  width: 100%;
  box-sizing: border-box;
}

.verification-code-expiry {
  margin: 0.25rem 0 0;
  font-size: 0.8125rem;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.55);
  font-weight: 400;
}

.code-input-wrapper {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  margin-top: 0.75rem;
  flex-wrap: wrap;
}

.code-input-shell {
  flex: 1;
  min-width: 0;
  max-width: 100%;
  border-radius: 12px;
  padding: 2px;
  background: linear-gradient(
    110deg,
    var(--v-accent-dark) 0%,
    var(--v-accent) 22%,
    #c7c7cc 50%,
    var(--v-accent) 78%,
    var(--v-accent-dark) 100%
  );
  background-size: 240% 100%;
  animation: verification-shimmer 4.5s ease-in-out infinite;
  box-shadow: 0 0 24px rgba(255, 255, 255, 0.06);
}

@keyframes verification-shimmer {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .code-input-shell {
    animation: none;
    background: linear-gradient(135deg, var(--v-accent-dark), var(--v-accent));
    background-size: 100% 100%;
  }
}

.code-input.code-input--accent {
  flex: 1;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  font-size: 1.25rem;
  letter-spacing: 0.5rem;
  font-weight: 600;
  max-width: 100%;
  margin: 0;
  border: none;
  border-radius: 10px;
  background: rgba(8, 8, 8, 0.92);
  color: var(--v-accent);
  caret-color: var(--v-accent);
  transition: background 0.25s ease, box-shadow 0.25s ease;
}

.code-input.code-input--accent:focus {
  outline: none;
  border: none;
  background: rgba(14, 14, 14, 0.96);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}

.code-input.code-input--accent::placeholder {
  font-size: 0.875rem;
  font-weight: 400;
  letter-spacing: 0.1rem;
  color: rgba(255, 255, 255, 0.45);
}

.verify-button {
  padding: 0.75rem 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.verify-button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
}

.verify-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.field-error {
  color: #fca5a5;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

small {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.75rem;
}

.error-message {
  padding: 0.75rem;
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.5);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 0.875rem;
}

.submit-button {
  padding: 1rem 2rem;
  border: 1px solid #ffffff;
  border-radius: 8px;
  background: #ffffff;
  color: #000000;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-button:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.9);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Responsive styles */
@media (max-width: 480px) {
  .email-signup-form {
    max-width: 100%;
    padding: 0 1rem;
  }

  .email-input-wrapper {
    flex-direction: column;
  }

  .email-input-wrapper input {
    width: 100%;
  }

  .send-code-button {
    width: 100%;
  }

  .code-input-wrapper {
    flex-direction: column;
  }

  .code-input-shell {
    width: 100%;
  }

  .code-input.code-input--accent {
    width: 100%;
    font-size: 1.125rem;
    letter-spacing: 0.25rem;
  }

  .verify-button {
    width: 100%;
  }

  .verification-code-group {
    padding: 0.75rem;
  }
}

@media (max-width: 360px) {
  .code-input.code-input--accent {
    font-size: 1rem;
    letter-spacing: 0.2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .email-signup-form {
    animation: none;
  }
}
</style>


