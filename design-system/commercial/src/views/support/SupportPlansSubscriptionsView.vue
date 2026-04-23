<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Plans & subscriptions"
    lead="Delora offers Lite and Pro. Your subscription keeps your workspace active; plan limits and features follow the same rules the app enforces in production."
  >
    <section class="sup-art-block" aria-labelledby="ps-tiers-heading">
      <h2 id="ps-tiers-heading" class="sup-art-block__title">Lite, Pro, and “no active plan”</h2>
      <p class="sup-art-block__text">
        Commercial plans are <strong>Lite</strong> and <strong>Pro</strong>. If you do not have an active paid
        subscription (or a time-bound access grant from our team), your account behaves as
        <strong>Free</strong> for product limits — that is not a trial tier you pick at checkout; it means the product
        tier that controls features is not currently entitled.
      </p>
      <p class="sup-art-block__text">
        At a glance (subject to the exact entitlements shown in your account):
      </p>
      <ul class="sup-art-list">
        <li>
          <strong>Lite</strong> — public website with regular templates, gallery and collections, polaroids and
          time-off tools, and monthly quotas for storage and Gallery AI. Portfolio PDFs may include a watermark.
        </li>
        <li>
          <strong>Pro</strong> — adds premium templates, website analytics, agent management, higher storage, more
          Gallery AI per month (or effectively unlimited collections where the plan allows), and watermark-free
          portfolio PDFs where enabled.
        </li>
      </ul>
      <p class="sup-art-block__text">
        For a marketing-side feature matrix, see
        <router-link to="/product/compare-plans" class="sup-art-inline">Compare plans</router-link>
        and
        <router-link to="/product/plan-lite" class="sup-art-inline">Lite</router-link> /
        <router-link to="/product/plan-pro" class="sup-art-inline">Pro</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ps-billing-heading">
      <h2 id="ps-billing-heading" class="sup-art-block__title">Billing period &amp; price</h2>
      <p class="sup-art-block__text">
        You choose <strong>monthly</strong> or <strong>annual</strong> billing when you subscribe. Public list prices
        can vary by region (for example UK vs EU) — the amounts you see at checkout are the ones that apply to you.
      </p>
      <p class="sup-art-block__text">
        More on renewals and how Stripe fits in:
        <router-link to="/subscription-renewal" class="sup-art-inline">Subscription &amp; renewal</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ps-change-heading">
      <h2 id="ps-change-heading" class="sup-art-block__title">Upgrades, downgrades, and cancellation</h2>
      <ul class="sup-art-list">
        <li>
          <strong>Upgrade (for example Lite to Pro)</strong> — run from your account’s Billing flow. Stripe may
          invoice a <strong>prorated</strong> difference for the rest of the current period; you confirm before any
          charge.
        </li>
        <li>
          <strong>Turn off auto-renew</strong> — you typically keep paid access until the end of the period you already
          paid for, then the subscription ends.
        </li>
        <li>
          <strong>End immediately</strong> — stops paid access straight away; use only if you understand you will lose
          product access tied to that subscription.
        </li>
        <li>
          <strong>Resume auto-renew</strong> — if you previously turned renewal off but the subscription is still
          active, you can turn automatic billing back on from Billing where the product exposes it.
        </li>
      </ul>
      <p v-if="dashboardBilling" class="sup-art-block__text">
        Manage subscription details in the product:
        <a :href="dashboardBilling" class="sup-art-inline">Billing in your dashboard</a>.
      </p>
      <p v-else class="sup-art-block__text">
        Manage subscription details from the <strong>Billing</strong> section after you sign in to the Delora
        dashboard (URL depends on your environment).
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ps-help-heading">
      <h2 id="ps-help-heading" class="sup-art-block__title">Questions or wrong plan on the invoice?</h2>
      <p class="sup-art-block__text">
        Contact
        <router-link to="/support?reason=billing_payments" class="sup-art-inline">Support → Billing &amp; payments</router-link>
        with your account email, approximate charge date, and what you expected. We match payments using Stripe data on
        our side.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';
import { dashboardUrl } from '../../utils/dashboardUrls.js';

export default {
  name: 'SupportPlansSubscriptionsView',
  components: { SupportArticleLayout },
  computed: {
    dashboardBilling() {
      return dashboardUrl('/billing');
    },
  },
};
</script>
