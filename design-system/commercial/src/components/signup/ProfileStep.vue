<template>
  <div class="profile-step">
    <h2>Complete Your Profile</h2>
    <p class="subtitle">
      Step {{ currentMiniStep }} of 3 — Compose your profile
    </p>

    <div class="mini-steps-container">
      <!-- Step 1: Date of Birth and About Me -->
      <transition name="slide" mode="out-in">
        <div v-if="currentMiniStep === 1" key="step1" class="mini-step">
          <div class="form-group">
            <label for="dateOfBirth">Date of Birth <span class="req">*</span></label>
            <p class="field-hint">You must be at least 18. Dates outside this range cannot be selected.</p>
            <DatePicker
              :model-value="formData.dateOfBirth"
              show-year-dropdown
              placeholder="Select date of birth"
              :min-date="getDobMinDate()"
              :max-date="getDobMaxDateForAge18()"
              :initial-view-date="getDefaultDobPickerDate()"
              @update:model-value="formData.dateOfBirth = $event || ''"
            />
          </div>

          <div class="form-group checkbox-form-row">
            <Checkbox v-model="formData.confirmedOver18">
              I confirm that I am 18 or older <span class="req">*</span>
            </Checkbox>
          </div>

          <div class="form-group">
            <label for="bio">About Me</label>
            <textarea
              id="bio"
              v-model="formData.bio"
              rows="4"
              placeholder="Tell us about yourself..."
            ></textarea>
          </div>

          <div class="button-group">
            <button type="button" @click="nextStep" class="next-button">
              Next
            </button>
          </div>
        </div>

        <!-- Step 2: Location -->
        <div v-else-if="currentMiniStep === 2" key="step2" class="mini-step">
          <div class="form-group">
            <label for="city">City</label>
            <input
              id="city"
              v-model="formData.city"
              type="text"
              placeholder="London"
            />
          </div>

          <div class="form-group">
            <label for="country">Country</label>
            <ProfileCountryPicker
              input-id="country"
              v-model="formData.country"
              placeholder="Select country"
            />
          </div>

          <div class="button-group">
            <button type="button" @click="prevStep" class="back-button">
              Back
            </button>
            <button type="button" @click="nextStep" class="next-button">
              Next
            </button>
          </div>
        </div>

        <!-- Step 3: Social Media -->
        <div v-else-if="currentMiniStep === 3" key="step3" class="mini-step mini-step--socials">
          <div class="social-intro">
            <p class="social-intro__title">Social profiles</p>
            <p class="social-intro__hint">
              Optional — add public links. You can skip this step or add more later.
            </p>
          </div>

          <div class="social-list">
            <article
              v-for="(social, index) in formData.socials"
              :key="social._uid || index"
              class="social-card"
            >
              <header class="social-card__head">
                <span class="social-card__badge">Profile {{ index + 1 }}</span>
                <button
                  type="button"
                  class="social-card__remove"
                  aria-label="Remove profile"
                  @click="removeSocial(index)"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M3 6h18M8 6V4h8v2M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M10 11v6M14 11v6" stroke-linecap="round"/>
                  </svg>
                </button>
              </header>

              <div
                class="social-card__grid"
                :class="{ 'social-card__grid--custom': social.platform === 'custom' }"
              >
                <div class="social-field social-field--platform">
                  <label :for="'social-platform-' + social._uid">Platform</label>
                  <SocialPlatformPicker
                    :input-id="'social-platform-' + social._uid"
                    v-model="social.platform"
                  />
                </div>

                <div
                  v-if="social.platform === 'custom'"
                  class="social-field social-field--custom"
                >
                  <label :for="'social-custom-' + social._uid">Platform name</label>
                  <input
                    :id="'social-custom-' + social._uid"
                    v-model="social.customName"
                    type="text"
                    class="social-input"
                    placeholder="e.g. Portfolio site"
                    autocomplete="off"
                  />
                </div>

                <div class="social-field social-field--url">
                  <label :for="'social-url-' + social._uid">Profile URL</label>
                  <input
                    :id="'social-url-' + social._uid"
                    v-model="social.url"
                    type="url"
                    class="social-input"
                    inputmode="url"
                    autocomplete="url"
                    placeholder="https://…"
                  />
                </div>
              </div>
            </article>
          </div>

          <button type="button" class="add-social-btn" @click="addSocial">
            <span class="add-social-btn__icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 8v8M8 12h8" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="add-social-btn__text">Add social profile</span>
          </button>

          <div class="button-group">
            <button type="button" @click="prevStep" class="back-button">
              Back
            </button>
            <button
              type="button"
              class="continue-button"
              :class="{ 'continue-button--primary': hasSocialUrl || loading }"
              :disabled="loading"
              @click="handleSubmit"
            >
              <span class="continue-button__inner">
                <transition name="action-label" mode="out-in">
                  <span
                    :key="loading ? 'v' : hasSocialUrl ? 'c' : 's'"
                    class="continue-button__label"
                  >
                    {{ loading ? 'Saving...' : hasSocialUrl ? 'Continue' : 'Skip' }}
                  </span>
                </transition>
              </span>
            </button>
          </div>
        </div>
      </transition>
    </div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script>
import DatePicker from '../ui/DatePicker.vue';
import Checkbox from '../ui/Checkbox.vue';
import ProfileCountryPicker from './ProfileCountryPicker.vue';
import SocialPlatformPicker from './SocialPlatformPicker.vue';

export default {
  name: 'ProfileStep',
  components: {
    DatePicker,
    Checkbox,
    ProfileCountryPicker,
    SocialPlatformPicker,
  },
  computed: {
    /** At least one social row with a non-empty URL — same idea as payload `socials`. */
    hasSocialUrl() {
      return this.formData.socials.some((s) => (s.url || '').trim() !== '');
    },
  },
  data() {
    return {
      currentMiniStep: 1,
      formData: {
        bio: '',
        dateOfBirth: '',
        confirmedOver18: false,
        city: '',
        country: '',
        socials: [],
        measurements: [],
      },
      loading: false,
      error: null,
    };
  },
  methods: {
    getDobMinDate() {
      const d = new Date();
      d.setFullYear(d.getFullYear() - 120);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    },
    getDobMaxDateForAge18() {
      const d = new Date();
      d.setFullYear(d.getFullYear() - 18);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    },
    /** Initial calendar view when opening the picker — 20 years ago (still within 18+ range). */
    getDefaultDobPickerDate() {
      const d = new Date();
      d.setFullYear(d.getFullYear() - 20);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    },
    isDobAllowed(iso) {
      if (!iso || String(iso).trim() === '') return false;
      const min = this.getDobMinDate();
      const max = this.getDobMaxDateForAge18();
      return iso >= min && iso <= max;
    },
    nextStep() {
      if (this.currentMiniStep === 1) {
        if (!this.formData.dateOfBirth || String(this.formData.dateOfBirth).trim() === '') {
          this.error = 'Please enter your date of birth';
          return;
        }
        if (!this.isDobAllowed(this.formData.dateOfBirth)) {
          this.error = 'Date of birth must mean you are at least 18 years old';
          return;
        }
        if (!this.formData.confirmedOver18) {
          this.error = 'Please confirm you are 18 or older';
          return;
        }
        this.error = null;
      }
      if (this.currentMiniStep < 3) {
        this.currentMiniStep++;
        if (this.currentMiniStep === 3) {
          this.formData.socials.forEach((s) => {
            if (!s._uid) s._uid = this.newSocialUid();
          });
        }
      }
    },
    prevStep() {
      if (this.currentMiniStep > 1) {
        this.currentMiniStep--;
      }
    },
    slugifyCustomPlatformName(name) {
      const slug = String(name || '')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48);
      return slug ? `custom_${slug}` : '';
    },
    newSocialUid() {
      return `soc_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    },
    addSocial() {
      this.formData.socials.push({
        _uid: this.newSocialUid(),
        platform: 'instagram',
        customName: '',
        url: '',
      });
    },
    removeSocial(index) {
      this.formData.socials.splice(index, 1);
    },
    handleSubmit() {
      // Prevent duplicate submissions
      if (this.loading) {
        return;
      }

      this.error = null;

      const withUrl = this.formData.socials.filter((s) => (s.url || '').trim() !== '');
      const seenKeys = [];
      const socialsPayload = [];
      for (const s of withUrl) {
        let platformKey = s.platform;
        if (platformKey === 'custom') {
          platformKey = this.slugifyCustomPlatformName(s.customName);
          if (!platformKey) {
            this.error = 'Enter a name for each custom platform';
            return;
          }
        }
        if (seenKeys.includes(platformKey)) {
          this.error = 'You cannot add the same platform twice';
          return;
        }
        seenKeys.push(platformKey);
        socialsPayload.push({ platform: platformKey, url: s.url.trim() });
      }

      this.loading = true;

      if (!this.formData.dateOfBirth || !this.formData.confirmedOver18) {
        this.error = 'Date of birth and age confirmation are required';
        this.loading = false;
        return;
      }
      if (!this.isDobAllowed(this.formData.dateOfBirth)) {
        this.error = 'Date of birth must mean you are at least 18 years old';
        this.loading = false;
        return;
      }

      const profileData = {
        bio: this.formData.bio || undefined,
        dateOfBirth: this.formData.dateOfBirth,
        confirmedOver18: true,
        city: this.formData.city || undefined,
        country: this.formData.country || undefined,
        socials: socialsPayload,
        measurements: this.formData.measurements.filter(
          (m) => m.value !== null && m.value !== ''
        ),
      };

      this.$emit('submit', profileData);
      
      // Keep loading state - parent will reset it on error or success
    },
  },
};
</script>

<style scoped>
.profile-step {
  max-width: 600px;
  margin: 0 auto;
}

.req {
  color: #f87171;
}

.field-hint {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 400;
}

.checkbox-form-row {
  margin-top: 0.25rem;
}

.checkbox-form-row :deep(.checkbox-label .req) {
  color: #f87171;
}

h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  text-align: center;
}

.subtitle {
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  text-align: center;
}

.mini-steps-container {
  position: relative;
  min-height: 400px;
  overflow: hidden;
}

.mini-step {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Slide animations */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s cubic-bezier(0.55, 0.055, 0.675, 0.19);
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  transform: translateX(0);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 500;
  font-size: 0.875rem;
}

input,
textarea,
select {
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
}

textarea {
  resize: vertical;
  min-height: 100px;
}

input:focus,
textarea:focus,
select:focus {
  outline: none;
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

input::placeholder,
textarea::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

@media (max-width: 480px) {
  .button-group {
    flex-direction: column;
  }

  .button-group .back-button,
  .button-group .next-button,
  .button-group .continue-button {
    width: 100%;
  }
}

.back-button,
.next-button,
.continue-button {
  flex: 1;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
}

.back-button,
.next-button {
  transition: all 0.3s ease;
}

.back-button {
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: #ffffff;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
}

.next-button {
  border: 1px solid #ffffff;
  background: #ffffff;
  color: #000000;
}

.next-button:hover {
  background: rgba(255, 255, 255, 0.9);
}

/* —— Social step (Apple-style cards) —— */
.mini-step--socials {
  gap: 1.25rem;
}

.social-intro {
  text-align: center;
  padding: 0 0.25rem;
}

.social-intro__title {
  margin: 0 0 0.35rem;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.social-intro__hint {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.52);
  max-width: 26rem;
  margin-left: auto;
  margin-right: auto;
}

.social-list {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.social-card {
  border: 1px solid #ffffff;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.04);
  padding: 1rem 1.125rem 1.125rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
}

.social-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.social-card__badge {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

.social-card__remove {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.2);
  color: rgba(255, 255, 255, 0.65);
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.15s ease;
}

.social-card__remove:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.4);
  color: #ffffff;
}

.social-card__remove:active {
  transform: scale(0.96);
}

.social-card__grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

.social-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.social-field label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.65);
}

.social-input {
  width: 100%;
  box-sizing: border-box;
}

.social-card .social-input {
  padding: 0.75rem 1rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.social-card .social-input:focus {
  outline: none;
  border-color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.12);
}

.social-card .social-input::placeholder {
  color: rgba(255, 255, 255, 0.42);
}

@media (min-width: 640px) {
  .social-card__grid:not(.social-card__grid--custom) {
    grid-template-columns: minmax(10.5rem, 0.38fr) minmax(0, 1fr);
    align-items: start;
  }

  .social-card__grid:not(.social-card__grid--custom) .social-field--url {
    grid-column: 2;
    grid-row: 1;
  }

  .social-card__grid:not(.social-card__grid--custom) .social-field--platform {
    grid-column: 1;
    grid-row: 1;
  }

  .social-card__grid--custom {
    grid-template-columns: minmax(9.5rem, 0.34fr) minmax(0, 1fr);
    align-items: start;
  }

  .social-card__grid--custom .social-field--platform {
    grid-column: 1;
    grid-row: 1;
  }

  .social-card__grid--custom .social-field--custom {
    grid-column: 2;
    grid-row: 1;
  }

  .social-card__grid--custom .social-field--url {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

.add-social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  width: 100%;
  padding: 0.9375rem 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.9375rem;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.15s ease;
}

.add-social-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: #ffffff;
}

.add-social-btn:active {
  transform: scale(0.99);
}

.add-social-btn__icon {
  display: flex;
  opacity: 0.9;
}

.add-social-btn__text {
  line-height: 1.2;
}

@media (min-width: 640px) {
  .add-social-btn {
    padding: 0.875rem 1.5rem;
  }
}

@media (max-width: 380px) {
  .social-card {
    padding: 0.875rem 0.875rem 1rem;
    border-radius: 12px;
  }

  .social-card__remove {
    width: 38px;
    height: 38px;
  }
}

.error-message {
  padding: 0.75rem;
  background: rgba(239, 68, 68, 0.2);
  border: 1px solid rgba(239, 68, 68, 0.5);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 0.875rem;
  margin-top: 1rem;
}

/* Social step: same Skip / Continue affordance as phone step */
.continue-button {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  transition:
    background 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    border-color 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.35s ease,
    box-shadow 0.5s cubic-bezier(0.34, 1.2, 0.64, 1),
    transform 0.45s cubic-bezier(0.34, 1.35, 0.64, 1);
}

.continue-button:not(.continue-button--primary) {
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  color: #ffffff;
}

.continue-button:not(.continue-button--primary):hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
}

.continue-button--primary {
  border: 1px solid #ffffff;
  background: #ffffff;
  color: #000000;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.15),
    0 6px 28px rgba(255, 255, 255, 0.22),
    0 2px 8px rgba(0, 0, 0, 0.2);
  animation: profile-continue-activate 0.65s cubic-bezier(0.34, 1.25, 0.64, 1) forwards;
}

.continue-button--primary::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(
    105deg,
    transparent 35%,
    rgba(255, 255, 255, 0.45) 50%,
    transparent 65%
  );
  transform: translateX(-120%);
  animation: profile-continue-shine 0.75s ease 0.12s forwards;
  pointer-events: none;
}

.continue-button--primary:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.92);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.2),
    0 8px 32px rgba(255, 255, 255, 0.18),
    0 2px 10px rgba(0, 0, 0, 0.18);
}

.continue-button:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.continue-button:disabled::after {
  opacity: 0;
  animation: none;
}

.continue-button__inner {
  position: relative;
  z-index: 1;
  display: inline-flex;
  min-height: 1.25em;
  align-items: center;
  justify-content: center;
}

.continue-button__label {
  display: inline-block;
}

.action-label-enter-active,
.action-label-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-label-enter-from {
  opacity: 0;
  transform: translateY(0.35em);
}

.action-label-leave-to {
  opacity: 0;
  transform: translateY(-0.3em);
}

@keyframes profile-continue-activate {
  0% {
    transform: scale(0.94);
    box-shadow: 0 0 0 rgba(255, 255, 255, 0);
  }
  55% {
    transform: scale(1.03);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.25),
      0 10px 40px rgba(255, 255, 255, 0.35),
      0 4px 14px rgba(0, 0, 0, 0.15);
  }
  100% {
    transform: scale(1);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.15),
      0 6px 28px rgba(255, 255, 255, 0.22),
      0 2px 8px rgba(0, 0, 0, 0.2);
  }
}

@keyframes profile-continue-shine {
  to {
    transform: translateX(120%);
  }
}
</style>


