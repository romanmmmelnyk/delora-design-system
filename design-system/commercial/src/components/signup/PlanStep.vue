<template>
  <div class="plan-step">
    <header class="plan-step__header">
      <h2 class="plan-step__title">Choose your plan</h2>
      <p class="plan-step__lede">
        <template v-if="billingPeriod === 'monthly'">
          Lite starts with one week on us. Pro unlocks everything today.
        </template>
        <template v-else>
          Annual billing — full access immediately. No trial period.
        </template>
      </p>
    </header>

    <div class="billing-segment" role="group" aria-label="Billing period">
      <button
        type="button"
        class="billing-segment__btn"
        :class="{ 'billing-segment__btn--active': billingPeriod === 'monthly' }"
        @click="billingPeriod = 'monthly'"
      >
        Monthly
      </button>
      <button
        type="button"
        class="billing-segment__btn"
        :class="{ 'billing-segment__btn--active': billingPeriod === 'annual' }"
        @click="billingPeriod = 'annual'"
      >
        <span>Annual</span>
        <span v-if="annualSaveLabel" class="billing-segment__save">{{ annualSaveLabel }}</span>
      </button>
    </div>

    <div v-if="loading" class="plan-step__state">Loading plans…</div>
    <div v-else-if="geoBlocked" class="plan-step__blocked">
      <p class="plan-step__blocked-text">{{ geoBlockMessage }}</p>
    </div>
    <div v-else-if="error" class="plan-step__error">{{ error }}</div>

    <div v-else class="plan-grid">
      <article
        v-for="plan in sortedPlans"
        :key="plan.code"
        class="plan-card"
        :class="{
          'plan-card--selected': selectedPlan === plan.code,
          'plan-card--pro': isProPlan(plan),
          'plan-card--pulse': selectionFlashCode === plan.code,
        }"
        role="button"
        tabindex="0"
        :aria-pressed="selectedPlan === plan.code"
        @click="selectPlanCard(plan)"
        @keydown.enter.prevent="selectPlanCard(plan)"
        @keydown.space.prevent="selectPlanCard(plan)"
      >
        <div v-if="selectedPlan === plan.code" class="plan-card__picked" aria-hidden="true">
          <svg class="plan-card__picked-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" />
            <path d="M8 12l2.5 2.5L16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          Your plan
        </div>
        <div v-if="isProPlan(plan)" class="plan-card__ribbon">Recommended</div>

        <div class="plan-card__top">
          <h3 class="plan-card__name">{{ plan.name }}</h3>
          <p class="plan-card__tagline">{{ planTagline(plan) }}</p>
        </div>

        <ul class="plan-card__benefits" :aria-label="`${plan.name} includes`">
          <li v-for="(line, i) in planBenefits(plan)" :key="i" class="plan-card__benefit">
            <span class="plan-card__check" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span>{{ line }}</span>
          </li>
        </ul>

        <div class="plan-card__divider" />

        <div class="plan-card__price-block">
          <!-- Lite + monthly: £0 first week, then monthly -->
          <template v-if="isLitePlan(plan) && billingPeriod === 'monthly'">
            <div class="price-hero">
              <span class="price-hero__sym">{{ currencySymbol }}</span>
              <span class="price-hero__num">0</span>
              <span class="price-hero__unit">/ first week</span>
            </div>
            <p class="price-line">
              Then <strong>{{ currencySymbol }}{{ formatMinor(monthlyMinor(plan)) }}</strong>/month after your trial
            </p>
            <p class="price-micro">
              {{ currencySymbol }}{{ formatMinor(monthlyMinor(plan)) }} charged in 7 days, then billed monthly. Cancel before if you change your mind.
            </p>
          </template>

          <!-- Annual: effective monthly + yearly total -->
          <template v-else-if="billingPeriod === 'annual'">
            <div class="price-hero">
              <span class="price-hero__sym">{{ currencySymbol }}</span>
              <span class="price-hero__num">{{ monthlyFromAnnual(plan) }}</span>
              <span class="price-hero__unit">/month</span>
            </div>
            <p class="price-line">
              Billed annually · <strong>{{ currencySymbol }}{{ formatMinor(annualMinor(plan)) }}</strong>/year
            </p>
            <p class="price-micro">
              <template v-if="isLitePlan(plan)">No free week on annual — you’re live from checkout.</template>
              <template v-else>Charged today. Cancel renewal anytime.</template>
            </p>
          </template>

          <!-- Pro monthly (and fallback monthly) -->
          <template v-else>
            <div class="price-hero">
              <span class="price-hero__sym">{{ currencySymbol }}</span>
              <span class="price-hero__num">{{ formatMinor(monthlyMinor(plan)) }}</span>
              <span class="price-hero__unit">/month</span>
            </div>
            <p class="price-line">Billed monthly</p>
            <p class="price-micro">
              <template v-if="isProPlan(plan)">Payment starts today — no trial.</template>
              <template v-else>{{ currencySymbol }}{{ formatMinor(monthlyMinor(plan)) }}/month from day one.</template>
            </p>
          </template>
        </div>

        <button
          type="button"
          class="plan-card__cta"
          :class="{ 'plan-card__cta--selected': selectedPlan === plan.code }"
          :disabled="processing"
          @click.stop="selectPlanCard(plan)"
        >
          <template v-if="processing && selectedPlan === plan.code">Redirecting…</template>
          <span v-else-if="selectedPlan === plan.code" class="plan-card__cta-selected-inner">
            <svg class="plan-card__cta-tick" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M20 6L9 17l-5-5"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Selected
          </span>
          <template v-else>Select</template>
        </button>
      </article>
    </div>

    <div class="plan-step__terms">
      <Checkbox v-model="agreedToTerms">
        <span class="plan-step__terms-text">
          I agree to the subscription terms and conditions
        </span>
      </Checkbox>
    </div>

    <button
      type="button"
      class="plan-step__continue"
      :disabled="!selectedPlan || !agreedToTerms || processing"
      @click="handleContinue"
    >
      {{ processing ? 'Redirecting…' : 'Continue to checkout' }}
    </button>
  </div>
</template>

<script>
import apiClient from '../../api/client';
import Checkbox from '../ui/Checkbox.vue';

export default {
  name: 'PlanStep',
  components: { Checkbox },
  data() {
    return {
      plans: [],
      selectedPlan: null,
      billingPeriod: 'annual',
      loading: true,
      processing: false,
      error: null,
      agreedToTerms: false,
      geoBlocked: false,
      geoBlockMessage: '',
      selectionFlashCode: null,
      selectionFlashTimer: null,
    };
  },
  beforeDestroy() {
    if (this.selectionFlashTimer != null) {
      clearTimeout(this.selectionFlashTimer);
    }
  },
  computed: {
    sortedPlans() {
      const order = { LITE: 0, PRO: 1 };
      return [...this.plans].sort(
        (a, b) => (order[a.code] ?? 99) - (order[b.code] ?? 99),
      );
    },
    currencySymbol() {
      const p = this.plans[0];
      if (!p || !p.currency) return '£';
      return String(p.currency).toLowerCase() === 'eur' ? '€' : '£';
    },
    annualSaveLabel() {
      const lite = this.plans.find((p) => p.code === 'LITE');
      if (!lite || !this.monthlyMinor(lite)) return '';
      const pct = this.savePercent(lite);
      return pct > 0 ? `Save ${pct}%` : '';
    },
  },
  async mounted() {
    await this.fetchPlans();
  },
  methods: {
    async fetchPlans() {
      try {
        const { data } = await apiClient.getRegistrationPricing();
        if (data && data.allowed === false) {
          this.geoBlocked = true;
          this.geoBlockMessage =
            data.message ||
            "Sorry, we don't operate in your country.";
          this.plans = [];
          return;
        }
        this.plans = Array.isArray(data?.plans) ? data.plans : [];
      } catch (err) {
        this.error = err.message || 'Failed to load plans';
        this.plans = [];
      } finally {
        this.loading = false;
      }
    },
    formatMinor(minor) {
      if (minor == null || Number.isNaN(minor)) return '0.00';
      return (Number(minor) / 100).toFixed(2);
    },
    monthlyMinor(plan) {
      if (!plan) return 0;
      return plan.monthlyPriceMinor ?? plan.monthlyPricePence ?? 0;
    },
    annualMinor(plan) {
      if (!plan) return 0;
      return plan.annualPriceMinor ?? plan.annualPricePence ?? 0;
    },
    monthlyFromAnnual(plan) {
      if (!this.annualMinor(plan)) return '0.00';
      return (this.annualMinor(plan) / 12 / 100).toFixed(2);
    },
    savePercent(plan) {
      if (!this.monthlyMinor(plan)) return 0;
      const monthlyTotal = (this.monthlyMinor(plan) / 100) * 12;
      const annual = this.annualMinor(plan) / 100;
      if (monthlyTotal <= 0) return 0;
      return Math.round((1 - annual / monthlyTotal) * 100);
    },
    isLitePlan(plan) {
      return String(plan.code).toUpperCase() === 'LITE';
    },
    isProPlan(plan) {
      return String(plan.code).toUpperCase() === 'PRO';
    },
    planTagline(plan) {
      if (this.isProPlan(plan)) return 'For models who want the full platform';
      return 'Start professional, upgrade when you need more';
    },
    planBenefits(plan) {
      if (Array.isArray(plan.benefits) && plan.benefits.length > 0) {
        return plan.benefits;
      }
      if (this.isProPlan(plan)) {
        return [
          'Everything in Lite',
          'Higher limits & advanced gallery tools',
          'Stronger profile & booking experience',
          'Best value when you’re all-in on your career',
        ];
      }
      return [
        'Your model website & profile',
        'Bookings & calendar essentials',
        'Core gallery & portfolio tools',
      ];
    },
    selectPlanCard(plan) {
      this.selectedPlan = plan.code;
      if (this.selectionFlashTimer != null) {
        clearTimeout(this.selectionFlashTimer);
        this.selectionFlashTimer = null;
      }
      this.selectionFlashCode = plan.code;
      this.selectionFlashTimer = window.setTimeout(() => {
        this.selectionFlashCode = null;
        this.selectionFlashTimer = null;
      }, 720);
    },
    handleContinue() {
      if (this.selectedPlan && this.agreedToTerms) {
        this.selectPlan(this.selectedPlan, this.billingPeriod);
      }
    },
    async selectPlan(plan, billingPeriod) {
      if (this.processing) return;
      this.processing = true;
      this.error = null;

      try {
        const { data } = await apiClient.registrationCheckout(plan, billingPeriod);
        if (data?.url) {
          window.location.href = data.url;
        } else {
          throw new Error('No checkout URL received');
        }
      } catch (err) {
        this.error = err.message || 'Failed to start checkout';
      } finally {
        this.processing = false;
      }
    },
  },
};
</script>

<style scoped>
.plan-step {
  max-width: 920px;
  margin: 0 auto;
  padding: 0 0.5rem 2rem;
}

@media (max-width: 767px) {
  .plan-step {
    padding-left: 0;
    padding-right: 0;
  }

  .plan-card {
    padding: 1.35rem 1rem 1.25rem;
  }

  .plan-card--selected {
    transform: none;
  }
}

.plan-step__header {
  text-align: center;
  margin-bottom: 1.75rem;
}

.plan-step__title {
  margin: 0 0 0.65rem;
  font-size: clamp(1.75rem, 4vw, 2.125rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: #ffffff;
}

.plan-step__lede {
  margin: 0 auto;
  max-width: 26rem;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.52);
  font-weight: 400;
}

/* Segmented billing control */
.billing-segment {
  display: flex;
  max-width: 22rem;
  margin: 0 auto 2rem;
  padding: 4px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  gap: 4px;
}

.billing-segment__btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  min-height: 3rem;
  padding: 0.5rem 0.75rem;
  border: none;
  border-radius: 9px;
  background: transparent;
  color: rgba(255, 255, 255, 0.55);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.billing-segment__btn:not(.billing-segment__btn--active):hover {
  color: rgba(255, 255, 255, 0.85);
}

.billing-segment__btn--active {
  background: #ffffff;
  color: #000000;
  font-weight: 600;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
}

.billing-segment__save {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #34c759;
}

.billing-segment__btn--active .billing-segment__save {
  color: #248a3d;
}

.plan-step__state {
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
  padding: 3rem 1rem;
  font-size: 0.9375rem;
}

.plan-step__error {
  padding: 1rem 1.125rem;
  margin-bottom: 1.5rem;
  border-radius: 12px;
  border: 1px solid rgba(248, 113, 113, 0.45);
  background: rgba(248, 113, 113, 0.1);
  color: #fecaca;
  text-align: center;
  font-size: 0.875rem;
}

.plan-step__blocked {
  padding: 2rem 1.25rem;
  margin-bottom: 1.5rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.05);
  text-align: center;
}

.plan-step__blocked-text {
  margin: 0;
  max-width: 28rem;
  margin-left: auto;
  margin-right: auto;
  font-size: 1rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.88);
}

.plan-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .plan-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
    align-items: stretch;
  }
}

.plan-card {
  --plan-ease: cubic-bezier(0.25, 0.1, 0.25, 1);
  --plan-dur: 0.38s;

  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.375rem 1.375rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.04);
  /* One stable shadow — animating shadow layers reads as a “flash” */
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
  cursor: pointer;
  text-align: left;
  transition:
    border-color var(--plan-dur) var(--plan-ease),
    background-color var(--plan-dur) var(--plan-ease),
    box-shadow var(--plan-dur) var(--plan-ease),
    transform 0.2s var(--plan-ease);
  outline: none;
}

@keyframes plan-card-select-ring {
  0% {
    box-shadow:
      0 0 0 2px #ffffff,
      0 14px 44px rgba(0, 0, 0, 0.32),
      0 0 48px rgba(255, 255, 255, 0.1),
      0 0 0 0 rgba(255, 255, 255, 0.4);
  }
  50% {
    box-shadow:
      0 0 0 2px #ffffff,
      0 14px 44px rgba(0, 0, 0, 0.32),
      0 0 48px rgba(255, 255, 255, 0.1),
      0 0 0 14px rgba(255, 255, 255, 0);
  }
  100% {
    box-shadow:
      0 0 0 2px #ffffff,
      0 14px 44px rgba(0, 0, 0, 0.32),
      0 0 48px rgba(255, 255, 255, 0.1);
  }
}

@keyframes plan-picked-badge-in {
  from {
    opacity: 0;
    transform: translateY(-0.35rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.plan-card--pulse {
  animation: plan-card-select-ring 0.72s ease-out;
}

.plan-card__picked {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.65rem;
  border-radius: 100px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #000000;
  background: #ffffff;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.28);
  animation: plan-picked-badge-in 0.35s ease;
}

.plan-card__picked-icon {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
}

.plan-card:hover {
  border-color: rgba(255, 255, 255, 0.38);
  background-color: rgba(255, 255, 255, 0.06);
}

.plan-card:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.55);
  outline-offset: 3px;
}

.plan-card--pro {
  border-color: rgba(255, 255, 255, 0.35);
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0.03) 100%
  );
}

.plan-card--pro:hover {
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.1) 0%,
    rgba(255, 255, 255, 0.045) 100%
  );
}

.plan-card--selected {
  border-color: #ffffff;
  background-color: rgba(255, 255, 255, 0.1);
  box-shadow:
    0 0 0 2px #ffffff,
    0 14px 44px rgba(0, 0, 0, 0.32),
    0 0 48px rgba(255, 255, 255, 0.1);
  transform: scale(1.01);
}

.plan-card--pro.plan-card--selected {
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.14) 0%,
    rgba(255, 255, 255, 0.07) 100%
  );
}

.plan-card--selected .plan-card__top {
  padding-top: 1.75rem;
}

.plan-card--selected:hover {
  border-color: #ffffff;
  background-color: rgba(255, 255, 255, 0.11);
}

.plan-card--pro.plan-card--selected:hover {
  background: linear-gradient(
    165deg,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(255, 255, 255, 0.075) 100%
  );
}

.plan-card__ribbon {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 0.2rem 0.55rem;
  border-radius: 100px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #000000;
  background: #ffffff;
}

.plan-card__top {
  margin-bottom: 1.125rem;
  padding-right: 4.5rem;
}

.plan-card--pro .plan-card__top {
  padding-right: 5.5rem;
}

.plan-card__name {
  margin: 0 0 0.35rem;
  font-size: 1.375rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.plan-card__tagline {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.48);
}

.plan-card__benefits {
  list-style: none;
  margin: 0 0 1.125rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.plan-card__benefit {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.82);
}

.plan-card__check {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  margin-top: 0.05rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.plan-card--pro .plan-card__check {
  background: rgba(255, 255, 255, 0.15);
}

.plan-card__divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin-bottom: 1.125rem;
}

.plan-card__price-block {
  flex: 1;
  margin-bottom: 1.25rem;
}

.price-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.15rem 0.35rem;
  margin-bottom: 0.5rem;
}

.price-hero__sym {
  font-size: 1.25rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
}

.price-hero__num {
  font-size: clamp(2.25rem, 5vw, 2.75rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  color: #ffffff;
  line-height: 1;
}

.price-hero__unit {
  font-size: 0.9375rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
}

.price-line {
  margin: 0 0 0.5rem;
  font-size: 0.875rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.62);
}

.price-line strong {
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.price-micro {
  margin: 0;
  font-size: 0.75rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.42);
}

.plan-card__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: auto;
  padding: 0.8125rem 1rem;
  border-radius: 11px;
  border: 1px solid #ffffff;
  background: #ffffff;
  color: #000000;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.4s cubic-bezier(0.25, 0.1, 0.25, 1),
    color 0.35s cubic-bezier(0.25, 0.1, 0.25, 1),
    border-color 0.35s cubic-bezier(0.25, 0.1, 0.25, 1),
    opacity 0.25s ease,
    box-shadow 0.2s ease;
}

.plan-card__cta:hover:not(:disabled) {
  background-color: rgba(255, 255, 255, 0.92);
}

.plan-card__cta:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.plan-card__cta-selected-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
}

.plan-card__cta-tick {
  flex-shrink: 0;
}

.plan-card__cta--selected {
  background-color: #0a0a0a;
  color: #ffffff;
  border: 2px solid #ffffff;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
}

.plan-card__cta--selected:hover:not(:disabled) {
  background-color: #141414;
  border-color: #ffffff;
}

@media (prefers-reduced-motion: reduce) {
  .plan-card {
    transition-duration: 0.01ms;
  }

  .plan-card__cta {
    transition-duration: 0.01ms;
  }

  .plan-card--pulse {
    animation: none;
  }

  .plan-card__picked {
    animation: none;
  }

  .plan-card--selected {
    transform: none;
  }
}

.plan-step__terms {
  display: flex;
  justify-content: center;
  margin-bottom: 1.25rem;
  padding: 0 0.25rem;
}

.plan-step__terms :deep(.checkbox-wrapper) {
  max-width: 22rem;
  align-items: flex-start;
}

.plan-step__terms :deep(.checkbox-label) {
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.875rem;
  line-height: 1.45;
}

.plan-step__terms-text {
  display: inline;
}

.plan-step__continue {
  display: block;
  width: 100%;
  max-width: 22rem;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  border: 1px solid #ffffff;
  background: #ffffff;
  color: #000000;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    opacity 0.2s ease;
}

.plan-step__continue:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.92);
}

.plan-step__continue:disabled {
  cursor: not-allowed;
  opacity: 1;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.35);
  border-color: rgba(255, 255, 255, 0.15);
}
</style>
