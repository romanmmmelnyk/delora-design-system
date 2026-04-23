<template>
  <div class="support-legal-policies">
  <SupportArticleLayout
    eyebrow="Support"
    title="Legal &amp; policies"
    lead="The binding legal texts for Delora are published on this site and linked from the footer. Use the pages below as the authoritative versions."
    :show-reading-theme="false"
  >
    <section class="sup-art-block lp-docs" aria-labelledby="lp-docs-heading">
      <h2 id="lp-docs-heading" class="sup-art-block__title">Legal documents</h2>
      <div class="lp-docs__panel">
        <p class="lp-docs__note">
          You can also open these from <strong>Legal</strong> in the footer. The versions published on this site are
          the ones that apply to your use of Delora—rely on them rather than older downloads or copies from elsewhere.
        </p>
        <nav class="lp-docs__nav" aria-label="Legal documents">
          <router-link
            v-for="item in policyLinks"
            :key="item.label"
            :to="item.to"
            class="lp-docs__link"
          >
            <span class="lp-docs__link-text">{{ item.label }}</span>
            <span class="lp-docs__link-chev" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </router-link>
        </nav>
      </div>
    </section>

    <section class="sup-art-block" aria-labelledby="lp-contact-heading">
      <h2 id="lp-contact-heading" class="sup-art-block__title">Contact</h2>
      <p class="sup-art-block__text">
        These match
        <router-link to="/legal/terms" class="sup-art-inline">Terms of service</router-link>
        (Section 2). Prefer the Terms for the authoritative wording; we may update contact details there or on this site.
      </p>
      <ul class="sup-art-list">
        <li>
          <strong>General support:</strong>
          <a class="sup-art-inline" href="mailto:help@delora-digital.com">help@delora-digital.com</a>
          and
          <a class="sup-art-inline" href="mailto:support@delora-digital.com">support@delora-digital.com</a>
        </li>
        <li>
          <strong>Contractual and legal matters:</strong>
          <a class="sup-art-inline" href="mailto:legal@delora-digital.com">legal@delora-digital.com</a>
        </li>
        <li>
          <strong>Postal address:</strong>
          37 Caledonian Wharf, London, England, E14 3EN, United Kingdom (mark for Legal / Operations)
        </li>
      </ul>
    </section>

    <section class="sup-art-block" aria-labelledby="lp-product-heading">
      <h2 id="lp-product-heading" class="sup-art-block__title">Product vs marketing site</h2>
      <p class="sup-art-block__text">
        Some policies cover both the <strong>commercial website</strong> and the <strong>dashboard / product</strong>
        (including generated model sites and booking flows). Others apply specifically to subscriptions and payments
        — often alongside Stripe’s role as payment processor. Read the document header and scope sections carefully.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="lp-security-heading">
      <h2 id="lp-security-heading" class="sup-art-block__title">Security vulnerabilities</h2>
      <p class="sup-art-block__text">
        Do <strong>not</strong> use the general Support form for suspected security issues in our infrastructure. Follow
        <router-link to="/security/responsible-disclosure" class="sup-art-inline">Responsible disclosure</router-link>
        and email the security address given there so reports go to the right queue.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="lp-support-heading">
      <h2 id="lp-support-heading" class="sup-art-block__title">Questions Support can help with</h2>
      <p class="sup-art-block__text">
        Billing interpretation, refunds in line with the refund policy, and account access — see
        <router-link to="/support/payments-invoices" class="sup-art-inline">Payments &amp; invoices</router-link>
        and
        <router-link to="/support/account-sign-in" class="sup-art-inline">Account &amp; sign-in</router-link>.
        Purely <strong>legal review</strong> (contract negotiations, subpoenas, or law-enforcement requests) is not
        handled through the public contact form; use the contact details your agreement or counsel provides.
      </p>
    </section>
  </SupportArticleLayout>
  </div>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportLegalPoliciesView',
  components: { SupportArticleLayout },
  data() {
    return {
      policyLinks: [
        { label: 'Privacy notice', to: '/legal/privacy' },
        { label: 'Refund policy', to: '/legal/refund-policy' },
        { label: 'Terms of service', to: '/legal/terms' },
        { label: 'Cookies policy', to: '/legal/cookies-policy' },
        { label: 'Acceptable use policy', to: '/legal/acceptable-use-policy' },
        { label: 'Responsible disclosure', to: '/security/responsible-disclosure' },
      ],
    };
  },
};
</script>

<style scoped>
.support-legal-policies :deep(.sup-art__lead) {
  max-width: 38rem;
  line-height: 1.72;
  color: rgba(255, 255, 255, 0.52);
}

.lp-docs__panel {
  margin-top: 0.35rem;
  padding: 1.15rem 1.1rem 1rem;
  border-radius: 14px;
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  border: 1px solid rgba(255, 255, 255, 0.09);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.25) inset;
}

.lp-docs__note {
  margin: 0 0 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.42);
}

.lp-docs__note strong {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
}

.lp-docs__nav {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.lp-docs__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 0 -0.35rem;
  padding: 0.65rem 0.5rem 0.65rem 0.65rem;
  border-radius: 10px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  transition:
    background-color 0.16s ease,
    color 0.16s ease;
}

.lp-docs__link:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.lp-docs__link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}

.lp-docs__link-text {
  flex: 1;
  min-width: 0;
}

.lp-docs__link-chev {
  flex-shrink: 0;
  display: flex;
  color: rgba(255, 255, 255, 0.28);
  transition:
    color 0.16s ease,
    transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);
}

.lp-docs__link:hover .lp-docs__link-chev {
  color: rgba(255, 255, 255, 0.55);
  transform: translateX(2px);
}

@media (prefers-reduced-motion: reduce) {
  .lp-docs__link-chev,
  .lp-docs__link:hover .lp-docs__link-chev {
    transition: none;
    transform: none;
  }
}
</style>
