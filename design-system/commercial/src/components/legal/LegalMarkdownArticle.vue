<template>
  <SupportArticleLayout
    :eyebrow="eyebrow"
    :title="title"
    :lead="lead"
    :back-to="backTo"
    :back-label="backLabel"
  >
    <template v-if="showDownload && html" #actions>
      <LegalPdfDownloadButton
        :document-title="title"
        :get-body-el="() => $refs.legalDocBody || null"
      />
    </template>
    <p v-if="error" class="sup-art-block__text" role="alert">{{ error }}</p>
    <div v-else-if="html" ref="legalDocBody" class="legal-doc-body" v-html="html" />
    <p v-else class="sup-art-block__text">Loading…</p>
  </SupportArticleLayout>
</template>

<script>
import { marked } from 'marked';
import SupportArticleLayout from '../support/SupportArticleLayout.vue';
import LegalPdfDownloadButton from './LegalPdfDownloadButton.vue';
import { stripLeadingH1, rewriteLegalDocHtml } from '../../utils/legalMarkdown.js';

export default {
  name: 'LegalMarkdownArticle',
  components: { SupportArticleLayout, LegalPdfDownloadButton },
  props: {
    mdUrl: {
      type: String,
      required: true,
    },
    eyebrow: {
      type: String,
      default: 'Legal',
    },
    title: {
      type: String,
      required: true,
    },
    lead: {
      type: String,
      default: '',
    },
    backTo: {
      type: [String, Object],
      default: '/support/legal-policies',
    },
    backLabel: {
      type: String,
      default: '← Legal & policies',
    },
    showDownload: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      html: '',
      error: '',
    };
  },
  async mounted() {
    marked.setOptions({ gfm: true });
    try {
      const res = await fetch(this.mdUrl, { cache: 'no-cache' });
      if (!res.ok) {
        throw new Error(`Could not load document (${res.status})`);
      }
      const md = await res.text();
      let out = marked.parse(md);
      out = stripLeadingH1(out);
      out = rewriteLegalDocHtml(out);
      this.html = out;
    } catch (e) {
      this.error =
        e instanceof Error ? e.message : 'Could not load this document. Please try again later.';
    }
  },
};
</script>

<style scoped>
.legal-doc-body {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.legal-doc-body :deep(h2) {
  margin: 0 0 0.85rem;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.95);
}

.legal-doc-body :deep(h2:first-child) {
  margin-top: 0;
}

.legal-doc-body :deep(h3) {
  margin: 1.25rem 0 0.65rem;
  font-size: 0.98rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.82);
}

.legal-doc-body :deep(p) {
  margin: 0 0 0.85rem;
}

.legal-doc-body :deep(p:last-child) {
  margin-bottom: 0;
}

.legal-doc-body :deep(ul) {
  margin: 0.35rem 0 0.85rem;
  padding-left: 1.15rem;
}

.legal-doc-body :deep(ol) {
  margin: 0.35rem 0 0.85rem;
  padding-left: 1.15rem;
}

.legal-doc-body :deep(li) {
  margin-bottom: 0.55rem;
}

.legal-doc-body :deep(li:last-child) {
  margin-bottom: 0;
}

.legal-doc-body :deep(hr) {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  margin: 1.75rem 0;
}

.legal-doc-body :deep(strong) {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.62);
}

.legal-doc-body :deep(a) {
  color: rgba(255, 255, 255, 0.72);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.legal-doc-body :deep(a:hover) {
  color: #fff;
}
</style>

<style>
/* Light theme: parent is SupportArticleLayout (.sup-art--light).
   Do not use :where() here — it has zero specificity and loses to scoped .legal-doc-body :deep(strong). */
.sup-art--light .legal-doc-body {
  color: rgba(0, 0, 0, 0.65);
}

.sup-art--light .legal-doc-body h2 {
  color: rgba(0, 0, 0, 0.92);
}

.sup-art--light .legal-doc-body h3 {
  color: rgba(0, 0, 0, 0.78);
}

.sup-art--light .legal-doc-body hr {
  border-top-color: rgba(0, 0, 0, 0.1);
}

.sup-art--light .legal-doc-body strong {
  color: rgba(0, 0, 0, 0.82);
}

.sup-art--light .legal-doc-body a {
  color: rgba(0, 0, 0, 0.68);
}

.sup-art--light .legal-doc-body a:hover {
  color: #000;
}
</style>
