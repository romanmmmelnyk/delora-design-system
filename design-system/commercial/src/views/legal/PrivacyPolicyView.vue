<template>
  <LegalMarkdownArticle
    md-url="/docs/legal/privacy-policy.md"
    title="Privacy Notice"
    lead="How we collect, use, and protect personal information when you use Delora. The text below is the version published on this site."
    show-download
  />
</template>

<script>
import LegalMarkdownArticle from '../../components/legal/LegalMarkdownArticle.vue';

export default {
  name: 'PrivacyPolicyView',
  components: { LegalMarkdownArticle },
};
</script>
