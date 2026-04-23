<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Getting started with Delora"
    lead="Create an account, choose a plan, and open your workspace — your model card, portfolio, public site, and booking tools live together in one product."
  >
    <section class="sup-art-block" aria-labelledby="gs-what-heading">
      <h2 id="gs-what-heading" class="sup-art-block__title">What you are signing up for</h2>
      <p class="sup-art-block__text">
        Delora is built for people who need a professional presence online: a structured model card, gallery and
        portfolio flows, an optional public website, and booking so clients can reach you without losing the thread.
        Everything is tied to a single subscription — there is no separate “hosting” product to configure.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="gs-steps-heading">
      <h2 id="gs-steps-heading" class="sup-art-block__title">From marketing site to your workspace</h2>
      <ol class="sup-art-list sup-art-list--ordered">
        <li>
          <strong>Pick a plan.</strong> Use
          <router-link to="/signup" class="sup-art-inline">Sign up</router-link>
          to choose <strong>Lite</strong> or <strong>Pro</strong> and whether you want to be billed
          <strong>monthly</strong> or <strong>annually</strong>. Our
          <router-link to="/product/compare-plans" class="sup-art-inline">plan comparison</router-link>
          explains what each tier unlocks.
        </li>
        <li>
          <strong>Complete checkout.</strong> Payments are processed by
          <a href="https://stripe.com" class="sup-art-inline" target="_blank" rel="noopener noreferrer">Stripe</a>.
          You will see the card or wallet options available in your region at checkout — see also
          <router-link to="/payment-methods" class="sup-art-inline">Payment methods</router-link>.
        </li>
        <li>
          <strong>Open the dashboard.</strong> After a successful subscription, sign in to the Delora dashboard to
          finish profile details, upload work to your gallery, connect your public site, and turn on booking when you
          are ready.
          <template v-if="dashboardHome">
            <a :href="dashboardHome" class="sup-art-inline">Open your dashboard</a>
          </template>
          <template v-else>
            Use the link from your welcome email — the dashboard URL is configured per environment.
          </template>
        </li>
      </ol>
    </section>

    <section class="sup-art-block" aria-labelledby="gs-first-heading">
      <h2 id="gs-first-heading" class="sup-art-block__title">What to set up first</h2>
      <ul class="sup-art-list">
        <li>
          <strong>Profile &amp; model card</strong> — bio, measurements, and socials feed your public page and PDFs.
        </li>
        <li>
          <strong>Gallery</strong> — organise sets, export a portfolio PDF, and (on Pro) use Gallery AI within your plan
          limits.
        </li>
        <li>
          <strong>Website</strong> — pick a template, publish to your Delora subdomain, and iterate when you are ready.
        </li>
        <li>
          <strong>Booking</strong> — set availability and how enquiries reach you so clients use one consistent flow.
        </li>
      </ul>
      <p class="sup-art-block__text">
        Product walkthroughs live under
        <router-link to="/product" class="sup-art-inline">Product</router-link>
        — for example
        <router-link to="/product/model-card" class="sup-art-inline">Model Card</router-link>,
        <router-link to="/product/website" class="sup-art-inline">Website</router-link>, and
        <router-link to="/product/booking" class="sup-art-inline">Booking</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="gs-help-heading">
      <h2 id="gs-help-heading" class="sup-art-block__title">If something blocks you</h2>
      <p class="sup-art-block__text">
        Use
        <router-link to="/support" class="sup-art-inline">Support</router-link>
        and pick the topic that fits — billing, account access, bugs, trust &amp; safety, or something else. We route
        each message to the right team and reply by email.
      </p>
      <p class="sup-art-footnote">
        Subscription status and payment recovery are handled in the dashboard Billing area; see
        <router-link to="/support/plans-subscriptions" class="sup-art-inline">Plans &amp; subscriptions</router-link>
        and
        <router-link to="/support/payments-invoices" class="sup-art-inline">Payments &amp; invoices</router-link>.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';
import { dashboardUrl } from '../../utils/dashboardUrls.js';

export default {
  name: 'SupportGettingStartedView',
  components: { SupportArticleLayout },
  computed: {
    dashboardHome() {
      return dashboardUrl('/');
    },
  },
};
</script>

<style>
.sup-art-list--ordered {
  list-style: decimal;
  padding-left: 1.25rem;
}

.sup-art .sup-art-list--ordered li::marker {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
}
</style>
