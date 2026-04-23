<template>
  <!-- Static snapshot: Profile → Social Media tab, mobile layout (matches dashboard ProfileView.vue). -->
  <div class="ds-prev" aria-hidden="true">
    <div class="ds-prev__inner">
      <div class="ds-prev__tabs tabs card">
        <button type="button" class="tab" tabindex="-1">Personal Information</button>
        <button type="button" class="tab active" tabindex="-1">Social Media</button>
        <button type="button" class="tab" tabindex="-1">Measurements</button>
      </div>

      <div class="ds-prev__tab-content tab-content">
        <div class="socials-section card">
          <div class="card-header">
            <h3 class="card-title">Social Media Accounts</h3>
            <button type="button" class="btn btn-primary" tabindex="-1">Add Link</button>
          </div>

          <div class="socials-list">
            <div v-for="row in rows" :key="row.id" class="social-item">
              <div class="social-platform">
                <div class="social-icon-small" aria-hidden="true">
                  <!-- Instagram -->
                  <svg
                    v-if="iconType(row) === 'instagram'"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                    />
                  </svg>
                  <!-- TikTok -->
                  <svg
                    v-else-if="iconType(row) === 'tiktok'"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"
                    />
                  </svg>
                  <!-- X -->
                  <svg
                    v-else-if="iconType(row) === 'x'"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                    />
                  </svg>
                  <!-- Behance -->
                  <svg
                    v-else-if="iconType(row) === 'behance'"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.688 2.56-5.777 5.56-5.777 3.265 0 5.206 2.165 5.39 4.646h-3.027c-.09-1.05-.893-1.845-2.363-1.845-1.533 0-2.407.955-2.407 2.474 0 1.519.955 2.48 2.407 2.48 1.51 0 2.298-.87 2.363-1.845h3.027c-.184 2.48-2.125 4.646-5.39 4.646-2.97 0-5.263-1.703-5.263-5.675 0-3.688 2.56-5.777 5.564-5.777 3.074 0 4.659 1.703 5.101 3H22v2h-4.258v1.5h4.258V17h-4.258v1.5H23.726zM6.5 10.5c-1.5 0-2.5 1.5-2.5 3.5s1 3.5 2.5 3.5 2.5-1.5 2.5-3.5-1-3.5-2.5-3.5zm-1.5 3.5c0-1.5.5-2.5 1.5-2.5s1.5 1 1.5 2.5-.5 2.5-1.5 2.5-1.5-1-1.5-2.5zM3 3h5v2H3V3zm0 4h5v2H3V7z"
                    />
                  </svg>
                  <!-- Default link -->
                  <svg
                    v-else
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </div>
                <span class="platform-name">{{ row.label }}</span>
              </div>
              <div class="social-details">
                <span class="social-url">{{ row.url }}</span>
              </div>
              <div class="social-actions">
                <button type="button" class="btn-icon" tabindex="-1" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button type="button" class="btn-icon btn-icon-danger" tabindex="-1" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3,6 5,6 21,6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/** Demo rows — same platforms as the Day template preview on the Socials product page. */
const DEFAULT_ROWS = [
  { id: '1', platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/yourname' },
  { id: '2', platform: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@yourname' },
  { id: '3', platform: 'x', label: 'X', url: 'https://x.com/yourname' },
  { id: '4', platform: 'behance', label: 'Behance', url: 'https://behance.net/yourname' },
];

export default {
  name: 'DashboardSocialsTabPreview',
  props: {
    /** Optional override for static marketing copy */
    links: {
      type: Array,
      default: null,
    },
  },
  computed: {
    rows() {
      return Array.isArray(this.links) && this.links.length ? this.links : DEFAULT_ROWS;
    },
  },
  methods: {
    /** Matches dashboard `getSocialIcon` slugs for SVG branch. */
    iconType(row) {
      const p = String(row.platform || '')
        .toLowerCase()
        .trim();
      if (
        [
          'instagram',
          'tiktok',
          'x',
          'twitter',
          'linkedin',
          'snapchat',
          'pinterest',
          'behance',
          'onlyfans',
          'facebook',
          'whatsapp',
        ].includes(p)
      ) {
        return p === 'twitter' ? 'x' : p;
      }
      return 'link';
    },
  },
};
</script>

<style scoped>
/* Design tokens — aligned with dashboard/src/assets/base.css (dark) */
.ds-prev {
  --color-bg-primary: #181822;
  --color-bg-secondary: #22222e;
  --color-background: #181822;
  --color-background-soft: #22222e;
  --color-background-mute: #2a2a36;
  --color-accent: #1abc9c;
  --color-accent-dark: #008969;
  --color-accent-light: #4defcf;
  --color-border: rgba(255, 255, 255, 0.1);
  --color-heading: #ffffff;
  --color-text: #ffffff;
  --color-text-muted: rgba(255, 255, 255, 0.7);
  --color-error: #f87171;
  --border-radius: 8px;
  --border-radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.1);

  box-sizing: border-box;
  width: 100%;
  max-width: 390px;
  margin: 0 auto;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  pointer-events: none;
  user-select: none;
}

.ds-prev *,
.ds-prev *::before,
.ds-prev *::after {
  box-sizing: border-box;
}

.ds-prev__inner {
  min-width: 0;
}

/* —— Tabs: three equal columns (aligned), dashboard colours —— */
.ds-prev__tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 0;
  border-radius: var(--border-radius-lg) var(--border-radius-lg) 0 0;
  margin-bottom: 0;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-bottom: none;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.tab {
  min-width: 0;
  margin: 0;
  padding: 0.65rem 0.3rem;
  background: var(--color-background-mute);
  border: none;
  border-bottom: 3px solid transparent;
  cursor: default;
  color: var(--color-text-muted);
  transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
  font-weight: 500;
  font-size: 0.62rem;
  line-height: 1.25;
  letter-spacing: -0.01em;
  white-space: normal;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  hyphens: auto;
  overflow-wrap: anywhere;
}

.tab + .tab {
  border-left: 1px solid var(--color-border);
}

.tab.active {
  color: var(--color-accent);
  background: var(--color-background-soft);
  border-bottom-color: var(--color-accent);
}

.ds-prev__tab-content {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-top: 0;
  min-width: 0;
}

/* —— Card (global .card from dashboard main.css) —— */
.card {
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  padding: 1rem;
  box-shadow: var(--shadow-sm);
}

.card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-heading);
  margin: 0;
  line-height: 1.25;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

/* —— Socials section (ProfileView .socials-section) —— */
.socials-section {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  overflow: hidden;
  padding: 1rem;
}

.socials-section .card-header .btn-primary {
  white-space: nowrap;
  font-size: 0.75rem;
  padding: 0.625rem 1rem;
}

.socials-list {
  padding: 0;
}

/* —— Mobile social row grid (ProfileView @media max-width 768px) —— */
.social-item {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'platform actions'
    'details details';
  align-items: start;
  column-gap: 0.75rem;
  row-gap: 0.5rem;
  padding: 1rem;
  border-bottom: 1px solid var(--color-border);
  transition: background-color 0.2s ease;
}

.social-item:last-child {
  border-bottom: none;
}

.social-platform {
  grid-area: platform;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  justify-content: flex-start;
  align-self: start;
}

.social-icon-small {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-background-mute);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent);
  border: 1px solid var(--color-border);
  flex-shrink: 0;
}

.social-icon-small svg {
  width: 16px;
  height: 16px;
}

.social-icon-small svg[fill='currentColor'] {
  color: var(--color-accent);
}

.social-icon-small svg[stroke='currentColor'] {
  color: var(--color-accent);
}

.platform-name {
  font-weight: 600;
  color: var(--color-text);
  font-size: 0.95rem;
  line-height: 1.25;
}

.social-details {
  grid-area: details;
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.social-url {
  color: var(--color-accent);
  font-size: 0.875rem;
  word-break: break-all;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.social-actions {
  grid-area: actions;
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
  align-self: start;
  justify-self: end;
}

.btn {
  padding: 0.625rem 1.25rem;
  border-radius: var(--border-radius);
  border: 1px solid var(--color-border);
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: default;
}

.btn-primary {
  background: var(--color-accent);
  color: var(--color-bg-primary);
  border-color: var(--color-accent);
}

.btn-icon {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--color-text-muted);
  border-radius: var(--border-radius);
  cursor: default;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-icon-danger {
  color: var(--color-text-muted);
}
</style>
