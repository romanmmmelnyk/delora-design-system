<template>
  <div class="pm-page">
    <div class="pm-page__ambient" aria-hidden="true" />

    <div class="pm-page__shell">
      <header class="pm-page__header">
        <router-link to="/" class="pm-page__back">← Home</router-link>
        <p class="pm-page__eyebrow">Billing</p>
        <h1 class="pm-page__title">Payment methods</h1>
        <p class="pm-page__lead">
          Delora processes subscriptions and one-time payments through
          <a href="https://stripe.com" class="pm-page__inline-link" target="_blank" rel="noopener noreferrer">Stripe</a>.
          Below is what Stripe can support globally; the exact options at checkout depend on your region, currency, and
          what we have enabled in our Stripe account.
        </p>
      </header>

      <div class="pm-page__grid" role="list">
        <article v-for="block in blocks" :key="block.title" class="pm-card" role="listitem">
          <h2 class="pm-card__title">{{ block.title }}</h2>
          <ul class="pm-card__list">
            <li v-for="item in block.items" :key="item">{{ item }}</li>
          </ul>
          <p v-if="block.note" class="pm-card__note">{{ block.note }}</p>
        </article>
      </div>

      <p class="pm-page__footnote">
        Availability of each method depends on Stripe’s coverage for your country, your bank or card issuer, and merchant
        settings. For the full, up-to-date list, see Stripe’s
        <a
          href="https://stripe.com/docs/payments/payment-methods/overview"
          class="pm-page__inline-link"
          target="_blank"
          rel="noopener noreferrer"
        >payment methods documentation</a>. Questions?
        <router-link to="/support" class="pm-page__inline-link">Contact support</router-link>.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PaymentMethodsView',
  data() {
    return {
      blocks: [
        {
          title: 'Cards',
          items: [
            'Visa, Mastercard, American Express',
            'Discover and Diners Club (where supported)',
            'JCB, UnionPay, and other regional card networks (country-dependent)',
          ],
          note: 'Card payments are the default for most online businesses on Stripe.',
        },
        {
          title: 'Digital wallets',
          items: [
            'Apple Pay',
            'Google Pay',
            'Link (Stripe’s saved-details checkout)',
            'Other wallets where Stripe and the customer’s device or bank support them',
          ],
          note: 'Wallets use the customer’s stored card or balance and can speed up mobile checkout.',
        },
        {
          title: 'Bank debits & transfers',
          items: [
            'ACH Direct Debit (United States)',
            'SEPA Direct Debit (Euro area)',
            'Bacs Direct Debit (United Kingdom)',
            'PADs and other bank debit schemes in supported countries',
          ],
          note: 'Bank methods often require mandate setup and can take longer to settle than cards.',
        },
        {
          title: 'Local & instant methods',
          items: [
            'iDEAL (Netherlands), Bancontact (Belgium), BLIK (Poland), and similar bank redirect methods',
            'Faster Payments, wire transfers, and other region-specific rails where Stripe offers them',
          ],
          note: 'What you see at checkout is driven by currency, country, and Stripe’s product availability.',
        },
        {
          title: 'Buy now, pay later',
          items: [
            'Klarna, Afterpay / Clearpay, Affirm, and other BNPL options in eligible regions',
          ],
          note: 'BNPL must be turned on by the business and is not available everywhere.',
        },
      ],
    };
  },
};
</script>

<style scoped>
.pm-page {
  position: relative;
  min-height: calc(100vh - 0px);
  padding: clamp(5.5rem, 12vw, 7rem) clamp(1.25rem, 4vw, 2rem) clamp(3rem, 8vw, 5rem);
  box-sizing: border-box;
}

.pm-page__ambient {
  pointer-events: none;
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 45% at 50% -15%, rgba(120, 120, 140, 0.12), transparent 55%),
    #030304;
  z-index: 0;
}

.pm-page__shell {
  position: relative;
  z-index: 1;
  max-width: 42rem;
  margin: 0 auto;
}

.pm-page__header {
  margin-bottom: clamp(2rem, 5vw, 2.75rem);
}

.pm-page__back {
  display: inline-block;
  margin-bottom: 1.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.2s ease;
}

.pm-page__back:hover {
  color: rgba(255, 255, 255, 0.85);
}

.pm-page__back:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 4px;
  border-radius: 4px;
}

.pm-page__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.pm-page__title {
  margin: 0 0 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.65rem, 4.5vw, 2rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #fff;
}

.pm-page__lead {
  margin: 0;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.pm-page__grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.pm-card {
  padding: 1.25rem 1.35rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.pm-card__title {
  margin: 0 0 0.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
}

.pm-card__list {
  margin: 0;
  padding-left: 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.72);
}

.pm-card__list li + li {
  margin-top: 0.4rem;
}

.pm-card__note {
  margin: 0.85rem 0 0;
  padding-top: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.38);
}

.pm-page__footnote {
  margin: clamp(2rem, 5vw, 2.75rem) 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.32);
}

.pm-page__inline-link {
  color: rgba(255, 255, 255, 0.55);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s ease;
}

.pm-page__inline-link:hover {
  color: rgba(255, 255, 255, 0.85);
}

@media (prefers-reduced-motion: reduce) {
  .pm-page__back,
  .pm-page__inline-link {
    transition: none;
  }
}
</style>
