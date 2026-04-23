<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Gallery &amp; metadata"
    lead="Gallery is where you store, organise, and present your work — collections and structure on top of files, plus tools that depend on your plan (including Gallery AI quotas)."
  >
    <section class="sup-art-block" aria-labelledby="gm-organise-heading">
      <h2 id="gm-organise-heading" class="sup-art-block__title">Organise your work</h2>
      <p class="sup-art-block__text">
        Upload images into <strong>collections</strong> and use the structure your dashboard provides (folders, tags,
        and sorting) so large libraries stay usable. Exact limits — for example how many collections you can have, or
        whether collections are capped vs unlimited — follow your <strong>plan entitlements</strong> and what the app
        shows in settings.
      </p>
      <p class="sup-art-block__text">
        Storage for originals and derivatives counts against your plan’s <strong>storage quota</strong>; if uploads
        fail, check Billing for your tier and free space before assuming it is a bug.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="gm-meta-heading">
      <h2 id="gm-meta-heading" class="sup-art-block__title">Metadata &amp; discoverability</h2>
      <p class="sup-art-block__text">
        Metadata (titles, labels, and fields your build exposes) helps you search your own library and keep sets
        consistent when you send work out. Some flows also use AI-assisted descriptions or sorting where
        <strong>Gallery AI</strong> is enabled — monthly usage resets on the schedule your account shows.
      </p>
      <p class="sup-art-block__text">
        Presentation and privacy settings control what appears on your <strong>public site</strong> vs what stays
        internal; pair this with
        <router-link to="/support/your-public-website" class="sup-art-inline">Your public website</router-link>
        if you are deciding what visitors see.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="gm-product-heading">
      <h2 id="gm-product-heading" class="sup-art-block__title">Product overview</h2>
      <p class="sup-art-block__text">
        The marketing
        <router-link to="/gallery" class="sup-art-inline">Gallery</router-link>
        page summarises how we position organisation, intelligence, and control. Deep feature copy also lives under
        <router-link to="/product" class="sup-art-inline">Product</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="gm-help-heading">
      <h2 id="gm-help-heading" class="sup-art-block__title">Something wrong?</h2>
      <p class="sup-art-block__text">
        Upload failures, missing thumbnails, or AI errors are best reported via
        <router-link to="/support?reason=technical_bug" class="sup-art-inline">Support → Bug or technical issue</router-link>
        with what you clicked, roughly when it happened, and one or two example filenames (not passwords). Trust &amp;
        safety concerns about content on the platform use
        <router-link to="/support?reason=trust_safety" class="sup-art-inline">Trust &amp; safety</router-link>.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportGalleryMetadataView',
  components: { SupportArticleLayout },
};
</script>
