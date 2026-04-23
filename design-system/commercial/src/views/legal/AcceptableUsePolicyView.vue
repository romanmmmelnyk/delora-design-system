<template>
  <LegalMarkdownArticle
    md-url="/docs/legal/acceptable-use-policy.md"
    title="Acceptable use policy"
    lead="Rules for using Delora’s marketing site, dashboard, APIs, and hosted flows. Align with counsel before relying on it in disputes."
    show-download
  />
</template>

<script>
import LegalMarkdownArticle from '../../components/legal/LegalMarkdownArticle.vue';

export default {
  name: 'AcceptableUsePolicyView',
  components: { LegalMarkdownArticle },
};
</script>
