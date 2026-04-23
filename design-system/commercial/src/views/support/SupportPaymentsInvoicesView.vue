<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Payments & invoices"
    lead="Charges run through Stripe. You can review successful payments in the product, and invoices or receipts for tax and accounting live in the Stripe customer portal."
  >
    <section class="sup-art-block" aria-labelledby="pi-stripe-heading">
      <h2 id="pi-stripe-heading" class="sup-art-block__title">How Delora charges you</h2>
      <p class="sup-art-block__text">
        We do not store your full card number on Delora servers. Subscriptions and related charges are processed by
        <a href="https://stripe.com" class="sup-art-inline" target="_blank" rel="noopener noreferrer">Stripe</a>.
        Depending on your country, checkout may offer cards, digital wallets, or bank methods Stripe supports — see
        <router-link to="/payment-methods" class="sup-art-inline">Payment methods</router-link>.
      </p>
      <p class="sup-art-block__text">
        Your bank statement shows a descriptor from Stripe or Delora (wording depends on your bank and region). If you
        are unsure which charge is Delora, include the date and amount when you
        <router-link to="/support?reason=billing_payments" class="sup-art-inline">contact support</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pi-invoices-heading">
      <h2 id="pi-invoices-heading" class="sup-art-block__title">Receipts, invoices, and payment method</h2>
      <p class="sup-art-block__text">
        After you sign in, the <strong>Billing</strong> area shows your recent payment history in the product. For
        downloadable invoices, tax documents, and updating the card or bank mandate on file, open the
        <strong>Stripe billing portal</strong> from Billing — that is the same portal we link from dashboard help
        flows.
      </p>
      <p v-if="dashboardBilling" class="sup-art-block__text">
        Shortcut:
        <a :href="dashboardBilling" class="sup-art-inline">Dashboard → Billing</a>,
        then use the portal action your screen shows (for example “Open Stripe billing portal”).
      </p>
      <p class="sup-art-block__text">
        We never ask you to send complete card numbers by email or chat. If someone asks for that claiming to be Delora,
        it is a scam — use only the Stripe checkout or the official portal opened from your signed-in account.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pi-fail-heading">
      <h2 id="pi-fail-heading" class="sup-art-block__title">Failed or duplicate charges</h2>
      <p class="sup-art-block__text">
        If a renewal fails, Stripe usually retries automatically. While retries are still scheduled, your subscription
        may remain in a “past due” state with a short grace window so you can fix the payment method without losing
        access immediately. If all retries fail, access may drop to the unpaid tier until you add a valid payment
        method or subscribe again.
      </p>
      <p class="sup-art-block__text">
        If you see a <strong>duplicate</strong> charge, a <strong>wrong amount</strong>, or a <strong>currency</strong>
        you did not expect, open
        <router-link to="/support?reason=billing_payments" class="sup-art-inline">Support → Billing &amp; payments</router-link>
        with your account email, the charge date, and the amount — we reconcile against Stripe using that data.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pi-refund-heading">
      <h2 id="pi-refund-heading" class="sup-art-block__title">Refunds</h2>
      <p class="sup-art-block__text">
        Refunds are not issued automatically from a public form. Our team reviews requests against the current refund
        rules (including time windows that may allow a full or partial refund in some cases). Use the billing contact
        path from Support with your invoice or receipt details and a short explanation.
      </p>
      <p class="sup-art-block__text">
        Signed-in users can see how recent eligibility lines up with that policy from dashboard help on the Billing
        page when refund guidance is shown there.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pi-vat-heading">
      <h2 id="pi-vat-heading" class="sup-art-block__title">Taxes</h2>
      <p class="sup-art-block__text">
        Applicable taxes depend on your location and Stripe’s tax settings at the time of charge. Final tax lines appear
        on Stripe-generated invoices and receipts in the customer portal.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';
import { dashboardUrl } from '../../utils/dashboardUrls.js';

export default {
  name: 'SupportPaymentsInvoicesView',
  components: { SupportArticleLayout },
  computed: {
    dashboardBilling() {
      return dashboardUrl('/billing');
    },
  },
};
</script>
