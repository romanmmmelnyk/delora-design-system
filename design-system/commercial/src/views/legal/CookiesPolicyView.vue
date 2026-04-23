<template>
  <SupportArticleLayout
    eyebrow="Legal"
    title="Cookies policy"
    lead="How DELORA DIGITAL LTD uses cookies and similar technologies on the marketing site, dashboard, and related experiences. For personal data processing, see our Privacy notice."
  >
    <template #actions>
      <LegalPdfDownloadButton
        document-title="Cookies policy"
        :get-body-el="() => $refs.cookiesPolicyBody || null"
      />
    </template>
    <div ref="cookiesPolicyBody" class="cookies-policy-body">
    <section class="sup-art-block" aria-labelledby="ck-operator-heading">
      <h2 id="ck-operator-heading" class="sup-art-block__title">Who this notice is from</h2>
      <p class="sup-art-block__text">
        This Cookie Policy is issued by <strong>DELORA DIGITAL LTD</strong>, a private limited company incorporated in
        England and Wales (company number <strong>17157555</strong>), registered office
        <strong>37 Caledonian Wharf, London, England, E14 3EN</strong>, United Kingdom.
      </p>
      <p class="sup-art-block__text">
        It applies to our <strong>commercial</strong> (marketing and entry) website at
        <a class="sup-art-inline" href="https://usedelora.com" rel="noopener noreferrer">https://usedelora.com</a>, the
        <strong>dashboard</strong> at
        <a class="sup-art-inline" href="https://delora.pro" rel="noopener noreferrer">https://delora.pro</a>, and
        <strong>published websites, previews, and related public experiences</strong> on
        <strong>delora.studio</strong> and <strong>custom domains</strong> you connect. The same offering may be
        delivered via additional domains or subdomains we operate. More detail on how we process personal data in
        connection with the Services is in our
        <router-link to="/legal/privacy" class="sup-art-inline">Privacy notice</router-link>
        and our
        <router-link to="/legal/terms" class="sup-art-inline">Terms of Service</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ck-what-heading">
      <h2 id="ck-what-heading" class="sup-art-block__title">What are cookies?</h2>
      <p class="sup-art-block__text">
        Cookies are small text files stored on your device when you visit a website. They help the site remember your
        preferences, keep you signed in where applicable, and understand how pages are used. Similar technologies can
        include local storage or pixels — we refer to all of these as “cookies” here for brevity.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ck-use-heading">
      <h2 id="ck-use-heading" class="sup-art-block__title">How we use them</h2>
      <p class="sup-art-block__text">
        We use cookies that are <strong>strictly necessary</strong> for the site to work (for example security, load
        balancing, or remembering cookie choices). We may use <strong>functional</strong> cookies to remember settings
        such as language or UI preferences. We may use <strong>analytics</strong> cookies to measure traffic and
        improve the experience, in line with your choices and applicable law.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ck-third-heading">
      <h2 id="ck-third-heading" class="sup-art-block__title">Third parties</h2>
      <p class="sup-art-block__text">
        Some features rely on partners — for example payment processing or embedded content. Those services may set
        their own cookies under their policies. We do not control their files; please read their notices where
        relevant (for example your bank or card issuer, or our payment provider’s documentation).
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ck-control-heading">
      <h2 id="ck-control-heading" class="sup-art-block__title">Your choices</h2>
      <p class="sup-art-block__text">
        You can block or delete cookies through your browser settings. If you disable strictly necessary cookies, parts
        of the site may not function correctly. Where we offer a cookie banner or preference centre, use it to adjust
        non-essential categories without changing your browser globally.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="ck-changes-heading">
      <h2 id="ck-changes-heading" class="sup-art-block__title">Changes</h2>
      <p class="sup-art-block__text">
        We may update this policy from time to time. The version on this page is the current one; the “Last updated”
        date below reflects the latest material change we intended to publish.
      </p>
      <p class="sup-art-block__text sup-art-ck-meta">Last updated: 18 April 2026</p>
    </section>

    <section class="sup-art-block" aria-labelledby="ck-contact-heading">
      <h2 id="ck-contact-heading" class="sup-art-block__title">Contact</h2>
      <p class="sup-art-block__text">
        For general support:
        <a class="sup-art-inline" href="mailto:help@delora-digital.com">help@delora-digital.com</a>
        and
        <a class="sup-art-inline" href="mailto:support@delora-digital.com">support@delora-digital.com</a>.
        For privacy and data protection:
        <a class="sup-art-inline" href="mailto:legal@delora-digital.com">legal@delora-digital.com</a>.
        Postal address: <strong>37 Caledonian Wharf, London, England, E14 3EN</strong>, United Kingdom. You can also use
        <router-link to="/support" class="sup-art-inline">Support</router-link>
        in the product.
      </p>
    </section>
    </div>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';
import LegalPdfDownloadButton from '../../components/legal/LegalPdfDownloadButton.vue';

export default {
  name: 'CookiesPolicyView',
  components: { SupportArticleLayout, LegalPdfDownloadButton },
};
</script>

<style scoped>
.cookies-policy-body {
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 4vw, 2.25rem);
}

.sup-art-ck-meta {
  font-size: 0.875rem;
  margin-bottom: 0 !important;
}
</style>

<style>
/* Colors unscoped so light theme is not overridden by scoped single-class rules */
.sup-art .sup-art-ck-meta {
  color: rgba(255, 255, 255, 0.36);
}

.sup-art--light .sup-art-ck-meta {
  color: rgba(0, 0, 0, 0.48);
}
</style>
