<template>
  <div class="dashboard-mobile-model-card">
    <div class="profile-overview card">
      <div class="profile-header profile-header--mobile-hero">
        <button
          type="button"
          class="profile-header-settings-btn"
          title="Settings"
          @click="$emit('settings')"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3" />
            <path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
            />
          </svg>
        </button>

        <button
          type="button"
          class="avatar-container avatar-container-interactive"
          title="Change profile photo"
          @click="$emit('avatar')"
        >
          <div class="avatar">
            <img :src="avatarSrc" :alt="displayName || ''" />
          </div>
          <div v-if="verified" class="avatar-status has-avatar" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
        </button>

        <div class="profile-details">
          <div class="profile-name-section">
            <div class="name-display">
              <h3 class="profile-name" :class="{ 'profile-name-missing': !displayName }">
                {{ displayName || 'Complete Your Profile' }}
              </h3>
            </div>
          </div>
          <div class="profile-bio-section">
            <div class="bio-display">
              <p v-if="locationLine" class="profile-bio profile-bio-location">{{ locationLine }}</p>
              <p v-else class="profile-bio-placeholder">Add a bio to tell others about yourself</p>
            </div>
          </div>
        </div>
      </div>

      <div class="profile-metrics">
        <button
          type="button"
          class="metric metric-clickable"
          :class="{
            'metric-empty': profileCompletion === 0,
            'metric-complete': profileCompletion === 100,
          }"
          @click="$emit('metric', 'about')"
        >
          <div class="metric-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div class="metric-content">
            <span class="metric-value">{{ profileCompletion }}%</span>
            <span class="metric-label">Profile Complete</span>
          </div>
        </button>

        <button
          type="button"
          class="metric metric-clickable"
          :class="{ 'metric-empty': socialCount === 0 }"
          @click="$emit('metric', 'social')"
        >
          <div class="metric-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15,3 21,3 21,9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </div>
          <div class="metric-content">
            <span class="metric-value">{{ socialCount }}</span>
            <span class="metric-label">Social Links</span>
          </div>
        </button>

        <button
          type="button"
          class="metric metric-clickable"
          :class="{ 'metric-empty': measurementCount === 0 }"
          @click="$emit('metric', 'measurements')"
        >
          <div class="metric-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 3h18v18H3zM9 9h6v6H9z" />
              <path d="M9 3v6M15 3v6M9 15v6M15 15v6" />
            </svg>
          </div>
          <div class="metric-content">
            <span class="metric-value">{{ measurementCount }}</span>
            <span class="metric-label">Measurements</span>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Mobile Model Card block from dashboard Profile (/profile) when the user has an avatar:
 * full-bleed cover, gradient, settings chip, verified badge, name + location, metric rows.
 * Scales down on narrow viewports (max width 390px, fluid below that).
 */
export default {
  name: 'DashboardMobileModelCard',
  props: {
    avatarSrc: {
      type: String,
      required: true,
    },
    displayName: {
      type: String,
      default: '',
    },
    /** Shown under the name (e.g. city, country), same role as dashboard location line on mobile hero */
    locationLine: {
      type: String,
      default: '',
    },
    profileCompletion: {
      type: Number,
      default: 0,
    },
    socialCount: {
      type: Number,
      default: 0,
    },
    measurementCount: {
      type: Number,
      default: 0,
    },
    verified: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['settings', 'avatar', 'metric'],
};
</script>

<style scoped>
/* Dashboard design tokens (dark) — aligned with dashboard/src/assets/base.css */
.dashboard-mobile-model-card {
  --color-bg-primary: #181822;
  --color-bg-secondary: #22222e;
  --color-background: #181822;
  --color-background-mute: #2a2a36;
  --color-accent: #1abc9c;
  --color-border: rgba(255, 255, 255, 0.1);
  --color-heading: #ffffff;
  --color-text: #ffffff;
  --color-text-muted: rgba(255, 255, 255, 0.7);
  --color-success: #4ade80;
  --color-warning: #fbbf24;
  --border-radius: 8px;
  --border-radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);

  box-sizing: border-box;
  width: 100%;
  max-width: 390px;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
}

.card {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-sm);
}

.profile-overview {
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* —— Mobile hero (always on; mirrors dashboard @media max-width 768 rules) —— */
.profile-header {
  position: relative;
  display: block;
  padding: 0;
  gap: 0;
  text-align: left;
  background: transparent;
  border-bottom: 1px solid var(--color-border);
}

.profile-header-settings-btn {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border: none;
  border-radius: 999px;
  color: #fff;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(6px);
  cursor: pointer;
  transition:
    color 0.2s ease,
    background 0.2s ease;
}

.profile-header-settings-btn:hover {
  color: #fff;
  background: rgba(0, 0, 0, 0.55);
}

.profile-header-settings-btn:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.avatar-container-interactive {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
  text-align: left;
}

.avatar-container-interactive:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.avatar {
  position: relative;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  border-radius: 0;
  border: none;
  box-shadow: none;
  overflow: hidden;
}

.avatar::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.82) 0%,
    rgba(0, 0, 0, 0.45) 42%,
    rgba(0, 0, 0, 0.2) 72%,
    rgba(0, 0, 0, 0.06) 100%
  );
}

.avatar img {
  position: relative;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-status {
  position: absolute;
  bottom: 0.75rem;
  right: 0.75rem;
  z-index: 4;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-background);
  border: 2px solid var(--color-background);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
}

.avatar-status.has-avatar {
  background: var(--color-success);
  color: white;
  border-color: var(--color-bg-primary);
}

.profile-details {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0.75rem 3.25rem 0.875rem 1rem;
  text-align: left;
  background: transparent;
  box-sizing: border-box;
  z-index: 3;
  pointer-events: auto;
}

.profile-name-section,
.profile-bio-section {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  justify-content: flex-start;
  align-items: flex-start;
}

.profile-bio-section {
  max-height: calc(3 * 1.45 * 0.95rem);
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  touch-action: pan-y;
  padding-right: 0.125rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.45) transparent;
}

.profile-bio-section::-webkit-scrollbar {
  width: 4px;
}

.profile-bio-section::-webkit-scrollbar-track {
  background: transparent;
}

.profile-bio-section::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.35);
  border-radius: 4px;
}

.name-display,
.bio-display {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  text-align: left;
}

.name-display h3,
.bio-display p {
  display: block;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  word-wrap: break-word;
  overflow-wrap: break-word;
  margin: 0;
}

.profile-name {
  margin: 0 0 0.35rem 0;
  text-align: left;
  font-size: 1.375rem;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.65);
}

.profile-name-missing {
  color: #fde68a !important;
}

.profile-bio,
.profile-bio-placeholder {
  text-align: left;
  font-size: 0.95rem;
  line-height: 1.45;
}

.profile-bio {
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.55);
}

.profile-bio-placeholder {
  color: rgba(255, 255, 255, 0.78);
  font-style: italic;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.55);
}

/* Metrics — phone column */
.profile-metrics {
  display: grid;
  grid-template-columns: 1fr;
  background: var(--color-background);
}

.metric {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem clamp(0.75rem, 4vw, 1.5rem);
  box-sizing: border-box;
  border: none;
  border-bottom: 1px solid var(--color-border);
  border-right: none;
  background: transparent;
  width: 100%;
  text-align: left;
  font: inherit;
  color: inherit;
  transition: background 0.2s ease;
}

.metric:last-child {
  border-bottom: none;
}

.metric:hover {
  background: var(--color-background-mute);
}

.metric:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.metric-clickable {
  cursor: pointer;
}

.metric-empty {
  opacity: 0.6;
}

.metric-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--border-radius);
  background: var(--color-accent);
  color: var(--color-bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.metric-empty .metric-icon {
  background: var(--color-background-mute);
  color: var(--color-text-muted);
}

.metric-complete .metric-icon {
  background: var(--color-accent);
  color: var(--color-bg-primary);
}

.metric-content {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.metric-value {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1;
}

.metric-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  overflow-wrap: break-word;
}
</style>
