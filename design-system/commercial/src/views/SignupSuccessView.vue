<template>
  <div class="signup-success-view">
    <div class="success-container" data-scroll-reveal>
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <h2>{{ paymentFlow ? 'Confirming payment…' : 'One moment…' }}</h2>
        <p v-if="paymentFlow">
          {{ finalizeAttempt > 0 ? `Still confirming… (attempt ${finalizeAttempt + 1})` : 'Please wait while we set up your account.' }}
        </p>
      </div>

      <div v-else-if="error" class="error-state">
        <div class="error-icon">⚠️</div>
        <h2>{{ paymentFlow ? 'Could not complete signup' : 'Something went wrong' }}</h2>
        <p>{{ error }}</p>
        <button v-if="paymentFlow" @click="retryVerification" class="retry-button">Try Again</button>
      </div>

      <div v-else-if="success" class="success-state">
        <div class="success-icon">✓</div>
        <h2>{{ paymentFlow ? 'You are in!' : 'You are all set!' }}</h2>
        <p class="success-message">
          {{ paymentFlow ? 'Your account is ready.' : 'Return to signup to choose a plan.' }}
        </p>

        <div class="next-steps">
          <p>You can open the dashboard with your new session.</p>
          <button @click="goToDashboard" class="login-button">
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import apiClient from '../api/client';
import { initScrollReveal } from '../utils/scrollReveal.js';

export default {
  name: 'SignupSuccessView',
  data() {
    return {
      loading: true,
      success: false,
      error: null,
      sessionId: null,
      paymentFlow: false,
      accessToken: null,
      refreshToken: null,
      retryable: false,
      finalizeAttempt: 0,
      maxFinalizeAutoRetries: 5,
    };
  },
  async mounted() {
    const urlParams = new URLSearchParams(window.location.search);
    this.sessionId = urlParams.get('session_id');

    if (!this.sessionId) {
      this.paymentFlow = false;
      this.loading = false;
      this.error =
        'Missing checkout session. If you completed payment, open this page from the link Stripe showed after checkout.';
    } else {
      this.paymentFlow = true;
      await this.verifyPayment();
    }
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
    });
  },
  beforeUnmount() {
    this._scrollRevealCleanup?.();
  },
  methods: {
    async verifyPayment() {
      this.loading = true;
      this.error = null;
      this.retryable = false;

      let attempt = 0;
      while (true) {
        try {
          this.finalizeAttempt = attempt;
          const { data } = await apiClient.registrationFinalizePaid(this.sessionId);
          if (data?.token) {
            this.accessToken = data.token;
            this.refreshToken = data.refreshToken;
            this.success = true;
            this.finalizeAttempt = 0;
            break;
          }
          this.error =
            'We could not finish creating your session. If you were charged, contact support with your receipt.';
          break;
        } catch (err) {
          const msg =
            err.userMessage ||
            err.message ||
            'Failed to complete signup. Please try again.';
          this.error = msg;
          this.retryable = err.retryable === true;
          console.error('Finalize error:', err);

          const canAutoRetry =
            err.retryable &&
            attempt < this.maxFinalizeAutoRetries &&
            this.sessionId;
          if (canAutoRetry) {
            attempt += 1;
            const delay = Math.min(500 * 1.45 ** (attempt - 1), 5000);
            await new Promise((r) => setTimeout(r, delay));
            continue;
          }
          break;
        }
      }
      this.loading = false;
    },
    retryVerification() {
      this.finalizeAttempt = 0;
      this.verifyPayment();
    },
    goToDashboard() {
      const host = import.meta.env.VITE_MANAGEMENT_SYSTEM_HOST;
      if (!host) {
        console.error('VITE_MANAGEMENT_SYSTEM_HOST environment variable is required');
        return;
      }
      const protocol = window.location.protocol;
      const base = host.startsWith('http://') || host.startsWith('https://') ? host : `${protocol}//${host}`;
      if (this.accessToken && this.refreshToken) {
        const q = new URLSearchParams({
          token: this.accessToken,
          refreshToken: this.refreshToken,
        });
        window.location.href = `${base.replace(/\/$/, '')}/auth/callback?${q.toString()}`;
      } else {
        window.location.href = `${base.replace(/\/$/, '')}/login`;
      }
    },
  },
};
</script>

<style scoped>
.signup-success-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: #000000;
}

.success-container {
  max-width: 500px;
  width: 100%;
  text-align: center;
}

.loading-state,
.error-state,
.success-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.success-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #4ade80;
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 700;
}

.error-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
}

h2 {
  font-size: 2rem;
  margin: 0;
  color: #ffffff;
}

.success-message {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.125rem;
}

.next-steps {
  margin-top: 2rem;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
}

.next-steps p {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1.5rem;
}

.login-button {
  width: 100%;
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

.login-button:hover {
  background: rgba(255, 255, 255, 0.9);
}

.retry-button {
  padding: 0.75rem 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.retry-button:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
}

.error-state p {
  color: #fca5a5;
  font-size: 1rem;
}
</style>
