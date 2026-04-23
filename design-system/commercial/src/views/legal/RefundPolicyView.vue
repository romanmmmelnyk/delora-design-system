<template>
  <LegalMarkdownArticle
    md-url="/docs/legal/refund-policy.md"
    title="Refund policy"
    lead="How refunds and cooling-off rights work for paid plans. Align final wording with counsel and billing before relying on it in disputes."
  />
</template>

<script>
import LegalMarkdownArticle from '../../components/legal/LegalMarkdownArticle.vue';

export default {
  name: 'RefundPolicyView',
  components: { LegalMarkdownArticle },
};
</script>
