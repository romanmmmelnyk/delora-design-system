<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Your public website"
    lead="Delora hosts a professional site tied to your account — templates, your model card content, gallery presentation, and booking when you enable it. You publish from the dashboard; visitors see a normal HTTPS URL."
  >
    <section class="sup-art-block" aria-labelledby="pw-what-heading">
      <h2 id="pw-what-heading" class="sup-art-block__title">What “your site” means here</h2>
      <p class="sup-art-block__text">
        It is not a generic website builder bolted on the side: the same profile, gallery, and booking configuration
        you maintain in the product can power what the world sees. You choose a template tier that matches your plan
        — <strong>regular</strong> templates on Lite, and <strong>premium</strong> templates where your subscription
        includes them (typically <strong>Pro</strong>).
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pw-url-heading">
      <h2 id="pw-url-heading" class="sup-art-block__title">Address &amp; HTTPS</h2>
      <p class="sup-art-block__text">
        By default your public pages are reachable on a <strong>subdomain</strong> of Delora’s domain — a short link
        you can put in bios and emails. Details and examples are on
        <router-link to="/product/subdomain" class="sup-art-inline">Subdomain</router-link>.
      </p>
      <p class="sup-art-block__text">
        <strong>Custom domains</strong> (your own hostname pointing at the same published site) are on the roadmap;
        when we ship them, DNS and verification will be guided from the dashboard — see the same product page for
        the current “coming soon” note.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pw-analytics-heading">
      <h2 id="pw-analytics-heading" class="sup-art-block__title">Analytics</h2>
      <p class="sup-art-block__text">
        Website analytics (traffic and engagement insights) are a <strong>Pro</strong>-level capability where enabled.
        If you do not see analytics in the product, check your plan on Billing first.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pw-more-heading">
      <h2 id="pw-more-heading" class="sup-art-block__title">More reading</h2>
      <ul class="sup-art-list">
        <li>
          <router-link to="/product/website" class="sup-art-inline">Website</router-link>
          — positioning for the site experience.
        </li>
        <li>
          <router-link to="/product/model-card" class="sup-art-inline">Model Card</router-link>
          — what feeds your public presence.
        </li>
        <li>
          <router-link to="/product/compare-plans" class="sup-art-inline">Compare plans</router-link>
          — which site features unlock per tier.
        </li>
      </ul>
    </section>

    <section class="sup-art-block" aria-labelledby="pw-help-heading">
      <h2 id="pw-help-heading" class="sup-art-block__title">Support</h2>
      <p class="sup-art-block__text">
        Template bugs, missing publish button, or wrong page live vs preview:
        <router-link to="/support?reason=technical_bug" class="sup-art-inline">Bug or technical issue</router-link>.
        Billing tied to templates or plan gates:
        <router-link to="/support?reason=billing_payments" class="sup-art-inline">Billing &amp; payments</router-link>.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportYourPublicWebsiteView',
  components: { SupportArticleLayout },
};
</script>
