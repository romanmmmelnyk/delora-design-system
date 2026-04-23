<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Portfolio &amp; PDF export"
    lead="In the product, you generate a model-card style PDF from gallery picks — same layout idea as our public try-it page, with plan rules for watermarks and formats."
  >
    <section class="sup-art-block" aria-labelledby="pp-inproduct-heading">
      <h2 id="pp-inproduct-heading" class="sup-art-block__title">Portfolio export in your dashboard</h2>
      <p class="sup-art-block__text">
        From <strong>Gallery</strong>, open the portfolio generator, choose <strong>2–4 images</strong> from your
        library, add the name (and other fields your build asks for), then export as <strong>PDF</strong> or
        <strong>PNG</strong>. Images are cropped to a <strong>3:4</strong> frame in the browser so the sheet matches
        what bookers expect from a comp card.
      </p>
      <p class="sup-art-block__text">
        <strong>Lite</strong> includes PDF export with a small Delora branding line on the page.
        <strong>Pro</strong> can remove that watermark when your plan has the
        <strong>portfolio watermark removed</strong> entitlement — check Billing / plan details if you are unsure.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pp-public-heading">
      <h2 id="pp-public-heading" class="sup-art-block__title">Try a PDF without signing in</h2>
      <p class="sup-art-block__text">
        The marketing page
        <router-link to="/product/generate-portfolio" class="sup-art-inline">Generate Portfolio (PDF)</router-link>
        builds a one-page model-card PDF entirely <strong>in your browser</strong>. We do not upload your photos or
        form fields to our servers for that download. That flow always includes watermarking on the marketing terms —
        it is not a substitute for the full dashboard export tied to your subscription.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pp-tips-heading">
      <h2 id="pp-tips-heading" class="sup-art-block__title">Practical tips</h2>
      <ul class="sup-art-list">
        <li>
          Use high-resolution originals; heavy compression before upload can look soft in print.
        </li>
        <li>
          If something looks wrong only in the PDF, try another browser or update — generation uses canvas and PDF
          APIs locally.
        </li>
        <li>
          For plan limits (storage, collections) that affect how much you can keep in Gallery, see
          <router-link to="/support/plans-subscriptions" class="sup-art-inline">Plans &amp; subscriptions</router-link>.
        </li>
      </ul>
    </section>

    <section class="sup-art-block" aria-labelledby="pp-help-heading">
      <h2 id="pp-help-heading" class="sup-art-block__title">Need help?</h2>
      <p class="sup-art-block__text">
        For broken layout, blank pages, or export errors, use
        <router-link to="/support?reason=technical_bug" class="sup-art-inline">Support → Bug or technical issue</router-link>
        with steps and your browser. For entitlement questions (watermark, format), mention your account email and
        what you see under Billing.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportPortfolioPdfExportView',
  components: { SupportArticleLayout },
};
</script>
