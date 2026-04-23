<template>
  <button
    type="button"
    class="legal-doc-download"
    :disabled="pdfWorking"
    @click="downloadPdf"
  >
    <span class="legal-doc-download__icon" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          fill="currentColor"
          d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.828a2 2 0 0 0-.586-1.414l-4.828-4.828A2 2 0 0 0 13.172 2H6Z"
          opacity="0.12"
        />
        <path
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linejoin="round"
          d="M14 2v4a2 2 0 0 0 2 2h4M6 18h8M6 14h12M6 10h8"
        />
      </svg>
      <span class="legal-doc-download__pdf">PDF</span>
    </span>
    <span class="legal-doc-download__label">{{ pdfWorking ? 'Preparing…' : 'Download PDF' }}</span>
  </button>
</template>

<script>
export default {
  name: 'LegalPdfDownloadButton',
  props: {
    documentTitle: {
      type: String,
      required: true,
    },
    /** Returns the root element whose text should be exported (e.g. article body). */
    getBodyEl: {
      type: Function,
      required: true,
    },
  },
  data() {
    return {
      pdfWorking: false,
    };
  },
  computed: {
    pdfFileName() {
      const slug = String(this.documentTitle)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      return slug ? `delora-${slug}.pdf` : 'delora-document.pdf';
    },
  },
  methods: {
    async downloadPdf() {
      await this.$nextTick();
      let root = null;
      try {
        root = this.getBodyEl();
      } catch {
        return;
      }
      if (!root || this.pdfWorking) return;
      let text = (root.innerText || '').replace(/\n{3,}/g, '\n\n').trim();
      if (!text) return;
      this.pdfWorking = true;
      try {
        const { jsPDF } = await import('jspdf');
        const doc = new jsPDF({ unit: 'mm', format: 'a4' });
        const pageW = doc.internal.pageSize.getWidth();
        const pageH = doc.internal.pageSize.getHeight();
        const margin = 16;
        const bottom = pageH - margin;
        const maxW = pageW - margin * 2;
        const lineH = 4.8;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(33, 33, 33);
        const lines = doc.splitTextToSize(text, maxW);
        let y = margin;
        for (let i = 0; i < lines.length; i += 1) {
          if (y + lineH > bottom) {
            doc.addPage();
            y = margin;
          }
          doc.text(lines[i], margin, y);
          y += lineH;
        }
        doc.save(this.pdfFileName);
      } catch {
        /* ignore export errors */
      } finally {
        this.pdfWorking = false;
      }
    },
  },
};
</script>

<style scoped>
.legal-doc-download {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 1.15rem 0.5rem 0.55rem;
  border-radius: 999px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #111;
  text-decoration: none;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(0, 0, 0, 0.07);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition:
    background-color 0.18s ease,
    box-shadow 0.18s ease,
    transform 0.15s ease;
}

.legal-doc-download:hover {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.legal-doc-download:active:not(:disabled) {
  transform: scale(0.99);
}

.legal-doc-download:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 3px;
}

.legal-doc-download:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}

.legal-doc-download__icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
  color: #2a2a2a;
}

.legal-doc-download__icon svg {
  display: block;
  width: 1.35rem;
  height: 1.35rem;
}

.legal-doc-download__pdf {
  position: absolute;
  right: -2px;
  bottom: -1px;
  padding: 0.08rem 0.2rem 0.06rem;
  border-radius: 2px;
  font-size: 0.5rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1;
  color: #fff;
  background: #e5252a;
}

.legal-doc-download__label {
  padding-right: 0.15rem;
}
</style>

<style>
/* Light reading theme: invert pill (dark chrome on bright page) */
.sup-art--light .legal-doc-download,
.sec-page--light .legal-doc-download {
  color: rgba(255, 255, 255, 0.94);
  background: rgba(22, 22, 24, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
}

.sup-art--light .legal-doc-download:hover,
.sec-page--light .legal-doc-download:hover {
  background: #1c1c1e;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.22);
}

.sup-art--light .legal-doc-download:focus-visible,
.sec-page--light .legal-doc-download:focus-visible {
  outline: 2px solid rgba(0, 0, 0, 0.4);
  outline-offset: 3px;
}

.sup-art--light .legal-doc-download__icon,
.sec-page--light .legal-doc-download__icon {
  color: rgba(255, 255, 255, 0.88);
}

.sup-art--light .legal-doc-download__pdf,
.sec-page--light .legal-doc-download__pdf {
  color: #161616;
  background: rgba(255, 255, 255, 0.92);
}
</style>
