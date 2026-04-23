<template>
  <div class="bio-demo" aria-label="Demo preview of the Bio Generator in the Delora dashboard">
    <p class="bio-demo__intro">
      In the dashboard, the same flow opens over your profile: short prompts, then a draft you can edit before
      saving to your Model Card. This panel is a static preview — it does not connect to your account.
    </p>

    <div class="bio-demo__shell">
      <header class="bio-demo__topbar">
        <span class="bio-demo__topbar-brand">Delora</span>
        <span class="bio-demo__topbar-sep" aria-hidden="true" />
        <span class="bio-demo__topbar-crumb">Dashboard</span>
        <span class="bio-demo__topbar-sep" aria-hidden="true">/</span>
        <span class="bio-demo__topbar-crumb bio-demo__topbar-crumb--active">Profile</span>
      </header>

      <div class="bio-demo__body">
        <aside class="bio-demo__rail" aria-hidden="true">
          <span class="bio-demo__rail-pill bio-demo__rail-pill--on" />
          <span class="bio-demo__rail-pill" />
          <span class="bio-demo__rail-pill" />
          <span class="bio-demo__rail-pill" />
        </aside>

        <div class="bio-demo__stage">
          <div class="bio-demo__stage-header">
            <span class="bio-demo__pill">Demo</span>
            <span class="bio-demo__stage-hint">Profile — About Me helper</span>
          </div>

          <div class="bio-demo__modal-card">
            <div class="bio-demo__modal-header">
              <h2 class="bio-demo__modal-title">✨ Help Us Create Your About Me</h2>
              <p class="bio-demo__subtitle">Answer a few questions to help us craft your professional bio</p>
            </div>

            <section class="bio-demo__block" aria-labelledby="bio-demo-q-heading">
              <div class="bio-demo__question-header">
                <span class="bio-demo__question-number">Question 3 of 6</span>
                <h3 id="bio-demo-q-heading" class="bio-demo__question-title">
                  What experience I already have
                </h3>
                <p class="bio-demo__question-hint">
                  Share your professional experience, past projects, and achievements.
                </p>
              </div>

              <div class="bio-demo__question-input">
                <textarea
                  class="bio-demo__textarea"
                  rows="4"
                  readonly
                  aria-readonly="true"
                >My experience includes campaigns for emerging designers and multiple studio catalog projects.</textarea>
                <div class="bio-demo__char-count">78 / 500 characters</div>
              </div>

              <div class="bio-demo__question-actions">
                <div class="bio-demo__question-actions-left bio-demo__question-actions-left--split">
                  <button type="button" class="bio-demo__btn bio-demo__btn--secondary" disabled>Previous</button>
                  <button type="button" class="bio-demo__btn bio-demo__btn--skip" disabled>Skip</button>
                </div>
                <button type="button" class="bio-demo__btn bio-demo__btn--primary" disabled>Next</button>
              </div>
            </section>

            <div class="bio-demo__divider-wrap">
              <p class="bio-demo__divider-label">After the last question</p>
            </div>

            <section class="bio-demo__block bio-demo__block--preview" aria-labelledby="bio-demo-preview-heading">
              <div class="bio-demo__preview-header">
                <h3 id="bio-demo-preview-heading" class="bio-demo__preview-title">Your Generated Bio</h3>
                <p class="bio-demo__preview-subtitle">Review and edit if needed before saving</p>
              </div>
              <div class="bio-demo__preview-content">
                <textarea
                  class="bio-demo__bio-preview"
                  rows="8"
                  readonly
                  aria-readonly="true"
                >I am a model with a clean classic look and balanced proportions. I work best in beauty, fashion editorials and commercial shoots. My experience includes campaigns for emerging designers and multiple studio catalog projects.</textarea>
              </div>
              <div class="bio-demo__preview-actions">
                <button type="button" class="bio-demo__btn bio-demo__btn--secondary" disabled>Back to Questions</button>
                <button type="button" class="bio-demo__btn bio-demo__btn--primary" disabled>Save Bio</button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BioGeneratorDashboardMock',
};
</script>

<style scoped>
/* Mirrors dashboard `AboutMeHelperModal` + dark theme tokens from dashboard `base.css` */
.bio-demo {
  --color-background: #181822;
  --color-background-soft: #22222e;
  --color-background-mute: #2a2a36;
  --color-border: rgba(255, 255, 255, 0.1);
  --color-text: #ffffff;
  --color-text-muted: rgba(255, 255, 255, 0.7);
  --color-accent: #1abc9c;
  --color-accent-dark: #008969;
  --color-accent-rgb: 26, 188, 156;
  --color-warning: #fbbf24;
}

.bio-demo__intro {
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.9375rem, 1.6vw, 1.0625rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.68);
  margin: 0 0 2rem;
  max-width: 42rem;
}

.bio-demo__shell {
  border-radius: clamp(14px, 3vw, 20px);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.04);
  background: #12121a;
}

.bio-demo__topbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem 0.65rem;
  padding: 0.85rem 1.25rem;
  background: rgba(0, 0, 0, 0.35);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.bio-demo__topbar-brand {
  color: rgba(255, 255, 255, 0.9);
}

.bio-demo__topbar-sep {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}

.bio-demo__topbar-crumb {
  color: rgba(255, 255, 255, 0.45);
}

.bio-demo__topbar-crumb--active {
  color: rgba(255, 255, 255, 0.88);
}

.bio-demo__body {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  min-height: 280px;
}

.bio-demo__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  padding: 1.25rem 0;
  background: rgba(0, 0, 0, 0.28);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.bio-demo__rail-pill {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}

.bio-demo__rail-pill--on {
  background: rgba(26, 188, 156, 0.85);
  box-shadow: 0 0 0 3px rgba(26, 188, 156, 0.2);
}

.bio-demo__stage {
  padding: clamp(1.25rem, 3vw, 2rem);
  background: linear-gradient(165deg, #16161f 0%, #101018 100%);
}

.bio-demo__stage-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.bio-demo__pill {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.85);
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  background: rgba(26, 188, 156, 0.18);
  border: 1px solid rgba(26, 188, 156, 0.35);
}

.bio-demo__stage-hint {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.42);
}

.bio-demo__modal-card {
  background: var(--color-background-soft);
  backdrop-filter: blur(20px) saturate(1.2);
  -webkit-backdrop-filter: blur(20px) saturate(1.2);
  border-radius: clamp(16px, 4vw, 22px);
  padding: clamp(1.35rem, 3.5vw, 2.25rem);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 2px solid var(--color-border);
  max-width: 700px;
  margin: 0 auto;
}

.bio-demo__modal-header {
  text-align: center;
  margin-bottom: clamp(1.25rem, 3vw, 1.75rem);
}

.bio-demo__modal-title {
  font-family: 'Raleway', sans-serif;
  margin: 0 0 0.5rem;
  color: var(--color-text);
  font-size: clamp(1.35rem, 3.2vw, 1.75rem);
  font-weight: 700;
  line-height: 1.2;
}

.bio-demo__subtitle {
  margin: 0;
  color: var(--color-text-muted);
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(0.875rem, 2vw, 0.95rem);
  line-height: 1.5;
}

.bio-demo__block {
  margin-bottom: 0;
}

.bio-demo__question-header {
  margin-bottom: 1.25rem;
}

.bio-demo__question-number {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: rgba(var(--color-accent-rgb), 0.1);
  color: var(--color-accent);
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.bio-demo__question-title {
  margin: 0.5rem 0;
  color: var(--color-text);
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.0625rem, 2.4vw, 1.2rem);
  font-weight: 600;
  line-height: 1.3;
}

.bio-demo__question-hint {
  margin: 0.5rem 0 0;
  color: var(--color-text-muted);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.5;
}

.bio-demo__question-input {
  margin-bottom: 1.25rem;
}

.bio-demo__textarea,
.bio-demo__bio-preview {
  width: 100%;
  padding: 1rem;
  background: var(--color-background);
  border: 2px solid var(--color-border);
  border-radius: 12px;
  font-size: 1rem;
  font-family: 'DM Sans', sans-serif;
  color: var(--color-text);
  resize: vertical;
  min-height: 120px;
  box-sizing: border-box;
  line-height: 1.55;
  cursor: default;
}

.bio-demo__bio-preview {
  min-height: 200px;
}

.bio-demo__char-count {
  text-align: right;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin-top: 0.5rem;
}

.bio-demo__question-actions {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.5rem;
}

.bio-demo__question-actions-left {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.bio-demo__question-actions-left--split .bio-demo__btn--secondary,
.bio-demo__question-actions-left--split .bio-demo__btn--skip {
  flex: 1;
  min-width: 0;
}

.bio-demo__btn {
  padding: 0.875rem 1.5rem;
  border: none;
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  font-weight: 600;
  min-height: 44px;
  cursor: not-allowed;
  opacity: 0.72;
}

.bio-demo__btn--primary {
  flex: 1;
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-dark) 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(var(--color-accent-rgb), 0.3);
}

.bio-demo__btn--secondary {
  background: var(--color-background-mute);
  color: var(--color-text);
  border: 2px solid var(--color-border);
}

.bio-demo__btn--skip {
  background: transparent;
  color: var(--color-text-muted);
  border: 2px solid var(--color-border);
}

.bio-demo__divider-wrap {
  margin: clamp(1.5rem, 3vw, 2rem) 0;
  padding-top: clamp(1.25rem, 2.5vw, 1.75rem);
  border-top: 1px dashed rgba(255, 255, 255, 0.12);
}

.bio-demo__divider-label {
  margin: 0;
  text-align: center;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.bio-demo__block--preview {
  animation: bio-demo-fade 0.4s ease;
}

@keyframes bio-demo-fade {
  from {
    opacity: 0.85;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bio-demo__block--preview {
    animation: none;
  }
}

.bio-demo__preview-header {
  text-align: center;
  margin-bottom: 1.25rem;
}

.bio-demo__preview-title {
  font-family: 'Raleway', sans-serif;
  margin: 0 0 0.5rem;
  color: var(--color-text);
  font-size: 1.2rem;
  font-weight: 600;
}

.bio-demo__preview-subtitle {
  margin: 0;
  color: var(--color-text-muted);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
}

.bio-demo__preview-content {
  margin-bottom: 1.25rem;
}

.bio-demo__preview-actions {
  display: flex;
  gap: 1rem;
  justify-content: space-between;
}

.bio-demo__preview-actions .bio-demo__btn {
  flex: 1;
}

@media (max-width: 768px) {
  .bio-demo__body {
    grid-template-columns: 1fr;
  }

  .bio-demo__rail {
    flex-direction: row;
    justify-content: center;
    padding: 0.85rem 1rem;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .bio-demo__question-actions {
    flex-direction: column;
    gap: 0.75rem;
  }

  .bio-demo__question-actions-left {
    width: 100%;
  }

  .bio-demo__question-actions-left--split {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .bio-demo__btn--primary {
    width: 100%;
  }

  .bio-demo__preview-actions {
    flex-direction: column;
  }
}
</style>
