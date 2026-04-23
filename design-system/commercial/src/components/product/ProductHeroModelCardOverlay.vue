<template>
  <!-- Decorative preview — echoes DashboardMobileModelCard (hero chrome + metrics), not interactive. -->
  <div class="hero-model-card" aria-hidden="true">
    <div class="hero-model-card__media">
      <button type="button" class="hero-model-card__settings" tabindex="-1">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="3" />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
          />
        </svg>
      </button>

      <div class="hero-model-card__identity">
        <div class="hero-model-card__identity-text">
          <p class="hero-model-card__name">Alex Morgan</p>
          <p class="hero-model-card__line">New York · Paris · Editorial</p>
        </div>
        <div class="hero-model-card__badge" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
      </div>
    </div>

    <div class="hero-model-card__metrics">
      <div class="hero-model-card__metric">
        <div class="hero-model-card__metric-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div class="hero-model-card__metric-text">
          <span class="hero-model-card__metric-value">92%</span>
          <span class="hero-model-card__metric-label">Profile complete</span>
        </div>
      </div>
      <div class="hero-model-card__metric">
        <div class="hero-model-card__metric-icon hero-model-card__metric-icon--muted">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15,3 21,3 21,9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </div>
        <div class="hero-model-card__metric-text">
          <span class="hero-model-card__metric-value">5</span>
          <span class="hero-model-card__metric-label">Social links</span>
        </div>
      </div>
      <div class="hero-model-card__metric">
        <div class="hero-model-card__metric-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 3h18v18H3zM9 9h6v6H9z" />
            <path d="M9 3v6M15 3v6M9 15v6M15 15v6" />
          </svg>
        </div>
        <div class="hero-model-card__metric-text">
          <span class="hero-model-card__metric-value">12</span>
          <span class="hero-model-card__metric-label">Measurements</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductHeroModelCardOverlay',
};
</script>

<style scoped>
.hero-model-card {
  --hero-card-fg: rgba(255, 255, 255, 0.94);
  --hero-card-muted: rgba(255, 255, 255, 0.58);
  --hero-card-teal: #2dd4bf;
  --hero-card-surface: rgba(12, 10, 18, 0.94);
  --hero-card-border: rgba(255, 255, 255, 0.12);
  /* Inherited from product hero scroll — same timing as opacity on parent */
  --reveal: var(--hero-card-reveal, 0);

  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  pointer-events: none;
  box-sizing: border-box;
  overflow: hidden;
  /* White frame + radius ease in with reveal (scroll-driven, no transition — stays in sync with scrub) */
  border-radius: calc(6px + var(--reveal) * 12px);
  border: 1px solid rgb(255 255 255 / calc(0.05 + var(--reveal) * 0.38));
  box-shadow: 0 calc(10px * var(--reveal)) calc(36px * var(--reveal)) rgba(0, 0, 0, 0.32);
}

.hero-model-card__media {
  position: relative;
  flex: 1 1 0;
  min-height: 5rem;
}

.hero-model-card__settings {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  z-index: 6;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: none;
  border-radius: 999px;
  color: #fff;
  background: rgba(0, 0, 0, 0.52);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
  cursor: default;
}

.hero-model-card__identity {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 5;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.75rem 0.85rem 0.8rem;
  text-align: left;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.42) 55%,
    transparent 100%
  );
}

.hero-model-card__identity-text {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hero-model-card__badge {
  flex: 0 0 auto;
  width: 1.65rem;
  height: 1.65rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #22c55e;
  color: #fff;
  border: 2px solid rgba(8, 6, 12, 0.95);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);
}

.hero-model-card__name {
  margin: 0;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Display',
    'Segoe UI',
    Roboto,
    sans-serif;
  font-size: clamp(0.95rem, 2.4vw, 1.22rem);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--hero-card-fg);
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.65);
  overflow-wrap: anywhere;
}

.hero-model-card__line {
  margin: 0;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Text',
    'Segoe UI',
    Roboto,
    sans-serif;
  font-size: clamp(0.72rem, 1.9vw, 0.88rem);
  line-height: 1.4;
  color: var(--hero-card-muted);
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.55);
  overflow-wrap: anywhere;
}

.hero-model-card__metrics {
  flex: 0 0 auto;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  max-height: calc(220px * var(--hero-card-reveal, 1));
  overflow: hidden;
  background: var(--hero-card-surface);
  border-top: 1px solid var(--hero-card-border);
}

.hero-model-card__metric {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 3rem;
  padding: 0.55rem 0.8rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-sizing: border-box;
}

.hero-model-card__metric:last-child {
  border-bottom: none;
}

.hero-model-card__metric-icon {
  flex-shrink: 0;
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(45, 212, 191, 0.2);
  color: var(--hero-card-teal);
}

.hero-model-card__metric-icon--muted {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.55);
}

.hero-model-card__metric-text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  justify-content: center;
}

.hero-model-card__metric-value {
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Text',
    sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--hero-card-fg);
  line-height: 1.2;
}

.hero-model-card__metric-label {
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'SF Pro Text',
    sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.48);
  line-height: 1.25;
}
</style>
