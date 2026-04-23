<template>
  <div class="auth-method-step">
    <h2>Create Your Account</h2>
    <p class="subtitle">Choose how you'd like to sign up</p>

    <SignupLegalConsent v-model="consentAccepted" class="auth-method-step__legal" />

    <div class="auth-methods">
      <button
        type="button"
        :disabled="!consentAccepted"
        class="auth-button email"
        @click="$emit('select-method', 'email')"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
        <span>Continue with Email</span>
      </button>

      <button
        type="button"
        :disabled="!consentAccepted"
        class="auth-button google"
        @click="handleGoogleAuth"
      >
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span>Continue with Google</span>
      </button>
    </div>

    <p class="login-link">
      Already have an account? <a href="#" @click.prevent="$emit('go-to-login')">Log in</a>
    </p>
  </div>
</template>

<script>
import SignupLegalConsent from './SignupLegalConsent.vue';

export default {
  name: 'AuthMethodStep',
  components: { SignupLegalConsent },
  data() {
    return {
      consentAccepted: false,
    };
  },
  methods: {
    handleGoogleAuth() {
      if (!this.consentAccepted) return;
      try {
        const apiUrl = new URL(import.meta.env.VITE_API_URL);
        apiUrl.pathname = `${apiUrl.pathname.replace(/\/$/, '')}/auth/google`;
        apiUrl.searchParams.set('flow', 'commercial');
        apiUrl.searchParams.set('origin', window.location.origin);
        apiUrl.searchParams.set('acceptLegal', '1');
        window.location.href = apiUrl.toString();
      } catch (error) {
        console.error('Google OAuth redirect error:', error);
        this.$emit('google-error', 'Failed to start Google OAuth');
      }
    },
  },
};
</script>

<style scoped>
.auth-method-step {
  max-width: 400px;
  margin: 0 auto;
  text-align: center;
}

h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
}

.auth-method-step__legal {
  margin-bottom: 1.25rem;
}

.auth-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.auth-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.auth-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  border: 1px solid #ffffff;
  border-radius: 8px;
  background: transparent;
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.auth-button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.auth-button svg {
  width: 24px;
  height: 24px;
}

.login-link {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.875rem;
}

.login-link a {
  color: #ffffff;
  text-decoration: underline;
  cursor: pointer;
}
</style>
