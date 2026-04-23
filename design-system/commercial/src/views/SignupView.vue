<template>
  <div class="signup-view">
    <div class="signup-container">
      <SignupProgress :current-step="currentStep" :steps="steps" />

      <div class="step-content">
        <AuthMethodStep
          v-if="currentStep === 0"
          @select-method="handleAuthMethod"
          @go-to-login="handleGoToLogin"
          @google-error="handleGoogleError"
        />

        <EmailSignupForm
          v-if="currentStep === 1"
          ref="emailForm"
          @submit="handleEmailSignup"
          @email-exists="handleEmailExists"
        />

        <PhoneValidationStep
          v-if="currentStep === 2"
          ref="phoneForm"
          :resetting="resetting"
          :server-error="error"
          @submit="handlePhoneVerification"
          @skip="handlePhoneSkip"
          @start-over="handleStartOver"
          @clear-phone-error="clearPhoneError"
        />

        <ProfileStep
          v-if="currentStep === 3"
          ref="profileForm"
          @submit="handleProfileComplete"
        />

        <PlanStep v-if="currentStep === 4" />
      </div>

      <div
        v-if="error && currentStep !== 2"
        class="global-error"
        :class="{ 'email-exists': errorCode === 'EMAIL_EXISTS' }"
      >
        <span>{{ error }}</span>
        <a v-if="errorCode === 'EMAIL_EXISTS'" href="#" class="sign-in-link" @click.prevent="handleGoToLogin">
          Sign in instead
        </a>
      </div>

      <div v-if="currentStep > 0" class="signup-start-over">
        <button
          type="button"
          class="start-over-btn"
          :disabled="resetting"
          @click="handleStartOver"
        >
          {{ resetting ? 'Resetting…' : 'Wrong account? Start over' }}
        </button>
        <p class="start-over-hint">
          Clears this signup and returns you to choose email or Google again.
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import SignupProgress from '../components/signup/SignupProgress.vue';
import AuthMethodStep from '../components/signup/AuthMethodStep.vue';
import EmailSignupForm from '../components/signup/EmailSignupForm.vue';
import PhoneValidationStep from '../components/signup/PhoneValidationStep.vue';
import ProfileStep from '../components/signup/ProfileStep.vue';
import PlanStep from '../components/signup/PlanStep.vue';
import apiClient from '../api/client';
import { buildManagementLoginUrl } from '../utils/managementLoginUrl.js';

export default {
  name: 'SignupView',
  components: {
    SignupProgress,
    AuthMethodStep,
    EmailSignupForm,
    PhoneValidationStep,
    ProfileStep,
    PlanStep,
  },
  data() {
    return {
      currentStep: 0,
      error: null,
      errorCode: null,
      processingSignup: false,
      processingPhone: false,
      processingProfile: false,
      resetting: false,
      steps: ['Authentication', 'Account', 'Phone', 'Profile', 'Plan'],
    };
  },
  async mounted() {
    this.hydrateErrorFromQuery();
    await this.tryResumeRegistration();
  },
  methods: {
    hydrateErrorFromQuery() {
      const errorMessage =
        typeof this.$route.query.message === 'string'
          ? this.$route.query.message
          : typeof this.$route.query.error === 'string'
            ? this.$route.query.error.replace(/_/g, ' ')
            : null;
      this.errorCode =
        typeof this.$route.query.error === 'string'
          ? this.$route.query.error
          : null;
      if (errorMessage) {
        this.error = errorMessage;
      }
    },

    async tryResumeRegistration() {
      try {
        const { data } = await apiClient.registrationStatus();
        // Only resume an in-progress draft. Do not skip to Plan after checkout/cookies:
        // After payment, Stripe redirects to dashboard /signup/success (POST /applications/complete-signup-checkout; reg session cookie may be absent cross-origin).
        if (
          data &&
          data.status === 'DRAFT' &&
          typeof data.currentStep === 'number'
        ) {
          const uiStep = Math.min(data.currentStep + 1, 4);
          if (uiStep >= 2) {
            this.currentStep = uiStep;
          }
        }
      } catch {
        /* no reg cookie or session inactive */
      }
    },

    handleAuthMethod(method) {
      if (method === 'email') {
        this.currentStep = 1;
      }
    },

    handleGoogleError(error) {
      this.error = error || 'Google authentication failed. Please try again.';
      this.errorCode = null;
    },

    async handleEmailSignup(data) {
      if (this.processingSignup) return;
      if (
        !data ||
        !data.email ||
        !data.password ||
        !data.firstName ||
        !data.lastName ||
        data.acceptedLegalTerms !== true
      ) {
        return;
      }

      this.processingSignup = true;
      this.error = null;
      this.errorCode = null;

      try {
        await apiClient.registrationStart({
          authMethod: 'email',
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
          acceptedLegalTerms: data.acceptedLegalTerms === true,
        });
        this.currentStep = 2;
      } catch (err) {
        this.error = err.message || 'Failed to create account. Please try again.';
        this.errorCode = err.errorCode || null;
        if (this.$refs.emailForm) {
          this.$refs.emailForm.loading = false;
        }
      } finally {
        this.processingSignup = false;
      }
    },

    async handlePhoneVerification(data) {
      if (this.processingPhone) return;
      if (!data || !data.phoneNumber) return;

      this.processingPhone = true;
      this.error = null;

      try {
        await apiClient.registrationStep2({
          phoneNumber: data.phoneNumber,
          countryCode: data.countryCode,
        });
        this.currentStep = 3;
      } catch (err) {
        this.error =
          err.userMessage ||
          err.message ||
          'We could not save your phone number. Check the number and try again.';
        if (this.$refs.phoneForm) {
          this.$refs.phoneForm.loading = false;
        }
      } finally {
        this.processingPhone = false;
      }
    },

    async handlePhoneSkip() {
      try {
        await apiClient.registrationStep2({});
      } catch {
        /* optional */
      }
      this.currentStep = 3;
    },

    async handleProfileComplete(data) {
      if (this.processingProfile) return;

      this.processingProfile = true;
      this.error = null;

      try {
        await apiClient.registrationStep3(data);
        this.currentStep = 4;
      } catch (err) {
        this.error = err.message || 'Failed to save profile. Please try again.';
        if (this.$refs.profileForm) {
          this.$refs.profileForm.loading = false;
        }
      } finally {
        this.processingProfile = false;
      }
    },

    handleEmailExists({ message, errorCode }) {
      this.error = message || 'This email is already registered.';
      this.errorCode = errorCode || 'EMAIL_EXISTS';
    },

    handleGoToLogin() {
      try {
        window.location.href = buildManagementLoginUrl();
      } catch (e) {
        console.error(e);
      }
    },

    clearPhoneError() {
      this.error = null;
    },

    async handleStartOver() {
      if (this.resetting) return;
      this.resetting = true;
      this.error = null;
      this.errorCode = null;
      try {
        await apiClient.registrationAbandon();
      } catch {
        /* still reset UI; user may retry or clear cookies if cookie could not clear */
      }
      this.currentStep = 0;
      try {
        await this.$router.replace({ path: '/signup', query: {} });
      } catch {
        /* no-op */
      }
      this.resetting = false;
    },
  },
};
</script>

<style scoped>
.signup-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #000000;
}

.signup-container {
  width: 100%;
  max-width: 1200px;
  animation: signup-container-enter 0.95s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes signup-container-enter {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .signup-container {
    animation: none;
  }
}

.signup-start-over {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2rem;
  text-align: center;
}

.start-over-btn {
  padding: 0.5rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;
  background: transparent;
  color: rgba(255, 255, 255, 0.9);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.start-over-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.55);
}

.start-over-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.start-over-hint {
  margin: 0;
  max-width: 28rem;
  font-size: 0.75rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.45);
}

.step-content {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.global-error {
  margin-top: 2rem;
  padding: 1.25rem;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.5);
  border-radius: 12px;
  color: #fca5a5;
  text-align: center;
}

.global-error span {
  display: block;
  margin-bottom: 0.5rem;
}

.global-error.email-exists {
  background: rgba(251, 191, 36, 0.15);
  border-color: rgba(251, 191, 36, 0.5);
  color: #fde68a;
}

.sign-in-link {
  display: inline-block;
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  font-weight: 600;
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.sign-in-link:hover {
  color: rgba(255, 255, 255, 0.9);
}

@media (max-width: 767px) {
  .signup-view {
    padding: 1.25rem 0.625rem;
    padding-left: max(0.625rem, env(safe-area-inset-left));
    padding-right: max(0.625rem, env(safe-area-inset-right));
  }
}
</style>
