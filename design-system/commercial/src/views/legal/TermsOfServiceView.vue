<template>
  <LegalMarkdownArticle
    md-url="/docs/legal/terms-of-service.md"
    title="Terms of Service"
    lead="These Terms govern your access to and use of Delora. The text below is the version published on this site."
    show-download
  />
</template>

<script>
import LegalMarkdownArticle from '../../components/legal/LegalMarkdownArticle.vue';

export default {
  name: 'TermsOfServiceView',
  components: { LegalMarkdownArticle },
};
</script>
