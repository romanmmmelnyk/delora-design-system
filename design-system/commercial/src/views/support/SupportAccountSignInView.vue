<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Account &amp; sign-in"
    lead="The Delora product app uses email-based sign-in with optional Google, plus two-factor authentication when you enable it. Your marketing account and checkout email should match the address you use to sign in."
  >
    <section class="sup-art-block" aria-labelledby="as-signin-heading">
      <h2 id="as-signin-heading" class="sup-art-block__title">How to sign in</h2>
      <p class="sup-art-block__text">
        Open the <strong>Delora dashboard</strong> and sign in with the <strong>email and password</strong> you chose at
        registration, or use <strong>Continue with Google</strong> if that is how you created or linked your account.
      </p>
      <p v-if="loginUrl" class="sup-art-block__text">
        Direct link:
        <a :href="loginUrl" class="sup-art-inline">Sign in</a>
        <span class="support-account-note"> (opens the product app).</span>
      </p>
      <p v-else class="sup-art-block__text">
        Use the sign-in URL from your welcome email or bookmark — the exact address depends on your environment
        (<code class="support-account-code">VITE_DASHBOARD_URL</code>).
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="as-2fa-heading">
      <h2 id="as-2fa-heading" class="sup-art-block__title">Two-factor authentication (2FA)</h2>
      <p class="sup-art-block__text">
        If 2FA is enabled on your account, you will be asked for an authenticator code after a correct password (or
        after Google, depending on your setup). Keep backup access to your authenticator app; losing both password and
        second factor can make recovery slower because we have to verify ownership manually.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="as-reset-heading">
      <h2 id="as-reset-heading" class="sup-art-block__title">Forgot password</h2>
      <p class="sup-art-block__text">
        Use <strong>Forgot password?</strong> on the sign-in screen. We send a <strong>time-limited link</strong> to your
        email; open it on the same device/browser if possible and choose a new password that meets the strength rules
        shown on the form. If the link expires, request a fresh one — do not share reset links with anyone else.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="as-email-heading">
      <h2 id="as-email-heading" class="sup-art-block__title">Email delivery</h2>
      <p class="sup-art-block__text">
        If you do not see a reset or verification message, check spam and any “Promotions” tabs. Add Delora’s sending
        domain to your contacts if your provider often filters automated mail. Still nothing after several minutes?
        Contact support with the address you are using — we can confirm whether mail bounced or was suppressed.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="as-agents-heading">
      <h2 id="as-agents-heading" class="sup-art-block__title">Agents</h2>
      <p class="sup-art-block__text">
        <strong>Agent</strong> accounts log in the same way but manage models they represent; subscription and billing
        belong to each model’s account. If you are an agent, open Billing while managing the correct profile to see
        their plan context.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="as-billing-heading">
      <h2 id="as-billing-heading" class="sup-art-block__title">“I can sign in but the app says I need to pay”</h2>
      <p class="sup-art-block__text">
        That is usually <strong>billing status</strong>, not a password problem. See
        <router-link to="/support/plans-subscriptions" class="sup-art-inline">Plans &amp; subscriptions</router-link>
        and
        <router-link to="/support/payments-invoices" class="sup-art-inline">Payments &amp; invoices</router-link>,
        or open Billing from the dashboard after sign-in.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="as-help-heading">
      <h2 id="as-help-heading" class="sup-art-block__title">Contact support</h2>
      <p class="sup-art-block__text">
        For sign-in loops, “account locked”, or 2FA you cannot complete, use
        <router-link to="/support?reason=account_access" class="sup-art-inline">Support → Account access</router-link>
        and include the exact error text and what you already tried (different browser, reset link, etc.).
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';
import { dashboardUrl } from '../../utils/dashboardUrls.js';

export default {
  name: 'SupportAccountSignInView',
  components: { SupportArticleLayout },
  computed: {
    loginUrl() {
      return dashboardUrl('/login');
    },
  },
};
</script>

<style scoped>
.support-account-note {
  color: rgba(255, 255, 255, 0.35);
  font-size: 0.9em;
}

.support-account-code {
  font-size: 0.85em;
  padding: 0.1em 0.35em;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.55);
}
</style>
