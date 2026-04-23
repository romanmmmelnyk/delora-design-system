<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Trust, safety &amp; impersonation"
    lead="We take misuse of identity, harassment, and harmful content seriously. Use the paths below so your report reaches the right team with the details we need to investigate."
  >
    <section class="sup-art-block" aria-labelledby="ts-imp-heading">
      <h2 id="ts-imp-heading" class="sup-art-block__title">Impersonation or misuse of Delora</h2>
      <p class="sup-art-block__text">
        Choose this when someone is <strong>pretending to be you or another real person</strong>, using stolen or
        misleading photos, or misrepresenting a connection to Delora (fake “official” profiles, phishing, or copied
        branding). Include <strong>links or handles</strong> and, where safe, screenshots — they speed up review.
      </p>
      <p class="sup-art-block__text">
        <router-link to="/support?reason=impersonation" class="sup-art-inline">Open Support with “Impersonation or misuse”</router-link>
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ts-safe-heading">
      <h2 id="ts-safe-heading" class="sup-art-block__title">Trust &amp; safety on the platform</h2>
      <p class="sup-art-block__text">
        For <strong>harassment</strong>, <strong>scams</strong>, <strong>unsafe or exploitative content</strong>,
        <strong>privacy violations or doxxing</strong>, or other harm that happened <strong>on or because of
        Delora</strong>, use the Trust &amp; safety topic. Give factual details: who, what, where (profile URL, booking
        thread, or page), and when — we prioritise urgent safety issues.
      </p>
      <p class="sup-art-block__text">
        <router-link to="/support?reason=trust_safety" class="sup-art-inline">Open Support with “Trust &amp; safety”</router-link>
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ts-not-heading">
      <h2 id="ts-not-heading" class="sup-art-block__title">What these forms are not for</h2>
      <ul class="sup-art-list">
        <li>
          <strong>General billing or password problems</strong> — use
          <router-link to="/support?reason=billing_payments" class="sup-art-inline">Billing &amp; payments</router-link>
          or
          <router-link to="/support?reason=account_access" class="sup-art-inline">Account access</router-link>.
        </li>
        <li>
          <strong>Security vulnerabilities</strong> in our software or infrastructure — see
          <router-link to="/security/responsible-disclosure" class="sup-art-inline">Responsible disclosure</router-link>
          and email the security address listed there (separate queue from public Support).
        </li>
        <li>
          <strong>Press, partnerships, or legal process</strong> — pick
          <router-link to="/support?reason=partnership" class="sup-art-inline">Partnership or press</router-link>
          or describe the request under
          <router-link to="/support?reason=other" class="sup-art-inline">Something else</router-link>
          if nothing fits.
        </li>
      </ul>
    </section>

    <section class="sup-art-block" aria-labelledby="ts-expect-heading">
      <h2 id="ts-expect-heading" class="sup-art-block__title">What to expect</h2>
      <p class="sup-art-block__text">
        We route messages by topic and review them in order of urgency. We may need follow-up questions. We cannot
        always share the outcome of an investigation, especially when it involves another party’s account — but we
        read every complete report.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportTrustSafetyImpersonationView',
  components: { SupportArticleLayout },
};
</script>
