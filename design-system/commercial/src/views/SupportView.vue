<template>
  <div class="sup">
    <div class="sup__ambient" aria-hidden="true" />

    <section class="sup__hero" aria-labelledby="sup-hero-heading">
      <div class="sup__hero-inner sup__hero-inner--intro">
        <router-link to="/" class="sup__back">← Home</router-link>
        <p class="sup__eyebrow">We’re here to help</p>
        <h1 id="sup-hero-heading" class="sup__title">Support</h1>
        <p class="sup__lead sup__lead--hero">
          Tell us what you need — we route every message to the right team. Browse topics below, then send a message at
          the bottom of the page.
        </p>
      </div>
    </section>

    <section class="sup-topics" aria-labelledby="sup-topics-heading" data-scroll-reveal>
      <div class="sup-topics__inner">
        <h2 id="sup-topics-heading" class="sup-topics__heading">Help topics</h2>
        <p class="sup-topics__lede">
          Guides and answers — we’re expanding this library. Open a topic below; more titles are coming soon.
        </p>
        <div class="sup-topics__grid">
          <article v-for="t in topicLinks" :key="t.title" class="sup-topic-card">
            <router-link v-if="t.to" :to="t.to" class="sup-topic-card__link">
              <h3 class="sup-topic-card__title">{{ t.title }}</h3>
            </router-link>
            <div v-else class="sup-topic-card__plain">
              <h3 class="sup-topic-card__title">{{ t.title }}</h3>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="sup-more" aria-labelledby="sup-more-heading" data-scroll-reveal>
      <div class="sup-more__inner">
        <h2 id="sup-more-heading" class="sup-more__heading">More resources</h2>
        <ul class="sup-more__list">
          <li v-for="m in morePlaceholders" :key="m" class="sup-more__item">{{ m }}</li>
        </ul>
      </div>
    </section>

    <section id="contact-form" class="sup__form-block" aria-labelledby="sup-form-heading">
      <div class="sup__hero-inner">
        <h2 id="sup-form-heading" class="sup__form-section-title">
          {{ success ? 'Thanks — we got your message' : 'Send a message' }}
        </h2>
        <p v-if="!success" class="sup__form-section-lede">
          Choose a topic so we can ask for the details that matter.
        </p>
        <p v-else class="sup__form-section-lede sup__form-section-lede--success">
          Your message is in our queue. We’ll only email you if we need more detail.
        </p>

        <div class="sup__form-outcome">
          <transition name="sup-outcome" mode="out-in">
            <div
              v-if="success"
              key="done"
              class="sup__form sup__form--success"
              role="status"
              aria-live="polite"
            >
              <div class="sup__success-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="24" cy="24" r="22" stroke="currentColor" stroke-width="1.5" opacity="0.35" />
                  <path
                    d="M15 24l6 6 12-14"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <p class="sup__success-text">
                Thank you. If we need more context, we will reach out at
                <strong class="sup__success-email">{{ successEmail }}</strong>.
              </p>
              <div class="sup__actions sup__actions--success">
                <router-link to="/" class="sup__btn sup__btn--primary">Back to home</router-link>
              </div>
            </div>
            <form v-else key="draft" class="sup__form" @submit.prevent="onSubmit">
          <input
            v-model="honeypot"
            type="text"
            name="_companyWebsite"
            class="sup__hp"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
          />

          <div ref="reasonDropdownWrap" class="sup-dd">
            <span id="sup-reason-label" class="sup__label">What is this about?</span>
            <button
              id="sup-reason-trigger"
              type="button"
              class="sup-dd__trigger"
              :class="{ 'sup-dd__trigger--open': reasonMenuOpen }"
              :aria-expanded="reasonMenuOpen ? 'true' : 'false'"
              aria-haspopup="listbox"
              :aria-controls="reasonListId"
              @click="toggleReasonMenu"
            >
              <span class="sup-dd__trigger-main">
                <span class="sup-dd__trigger-label">{{ activeReason?.label }}</span>
              </span>
              <span class="sup-dd__chev" aria-hidden="true" />
            </button>
            <transition name="sup-dd-fade">
              <ul
                v-show="reasonMenuOpen"
                :id="reasonListId"
                role="listbox"
                class="sup-dd__list"
                tabindex="-1"
                aria-labelledby="sup-reason-label"
              >
                <li v-for="opt in reasonOptions" :key="opt.id" role="none" class="sup-dd__li">
                  <button
                    type="button"
                    role="option"
                    class="sup-dd__option"
                    :class="{ 'sup-dd__option--active': reason === opt.id }"
                    :aria-selected="reason === opt.id ? 'true' : 'false'"
                    @click="selectReason(opt.id)"
                  >
                    <span class="sup-dd__option-text">
                      <span class="sup-dd__option-title">{{ opt.label }}</span>
                      <span class="sup-dd__option-sub">{{ opt.shortHint }}</span>
                    </span>
                    <span v-if="reason === opt.id" class="sup-dd__tick" aria-hidden="true">✓</span>
                  </button>
                </li>
              </ul>
            </transition>
            <p class="sup__hint">{{ activeReason?.hint }}</p>
          </div>

          <div class="sup__topic-card" :key="reason">
            <p class="sup__topic-card-title">{{ reasonPanel.title }}</p>
            <p class="sup__topic-card-text">{{ reasonPanel.body }}</p>
          </div>

          <!-- Impersonation -->
          <template v-if="reason === 'impersonation'">
            <div class="sup__field">
              <label class="sup__label" for="sup-imp-target">What is being impersonated?</label>
              <input
                id="sup-imp-target"
                v-model="form.impersonatedTarget"
                type="text"
                required
                maxlength="500"
                autocomplete="off"
                class="sup__input"
                placeholder="URL, social handle, or name"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-imp-rel">Your connection (optional)</label>
              <input
                id="sup-imp-rel"
                v-model="form.impersonationRelation"
                type="text"
                maxlength="300"
                class="sup__input"
                placeholder="e.g. I am the person depicted, or I represent them"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-imp-details">What happened?</label>
              <textarea
                id="sup-imp-details"
                v-model="form.impersonationDetails"
                required
                :minlength="minDetails"
                rows="6"
                maxlength="20000"
                class="sup__textarea"
                placeholder="Describe what you saw and why you believe this is impersonation (at least 20 characters)."
              />
            </div>
          </template>

          <!-- Billing -->
          <template v-else-if="reason === 'billing_payments'">
            <div class="sup__field">
              <label class="sup__label" for="sup-bill-ref">Account email or invoice reference</label>
              <input
                id="sup-bill-ref"
                v-model="form.billingAccountRef"
                type="text"
                required
                maxlength="500"
                autocomplete="off"
                class="sup__input"
                placeholder="Email on the account, Stripe receipt ID, or last four digits"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-bill-issue">What kind of issue?</label>
              <select id="sup-bill-issue" v-model="form.billingIssueType" required class="sup__select">
                <option disabled value="">Choose one</option>
                <option v-for="opt in billingIssueOptions" :key="opt.id" :value="opt.id">{{ opt.label }}</option>
              </select>
            </div>
            <div class="sup__field-row">
              <div class="sup__field sup__field--half">
                <label class="sup__label" for="sup-bill-date">Charge date (optional)</label>
                <input
                  id="sup-bill-date"
                  v-model="form.billingChargeDate"
                  type="text"
                  maxlength="120"
                  class="sup__input"
                  placeholder="e.g. 3 Apr 2026"
                />
              </div>
              <div class="sup__field sup__field--half">
                <label class="sup__label" for="sup-bill-amt">Amount (optional)</label>
                <input
                  id="sup-bill-amt"
                  v-model="form.billingAmount"
                  type="text"
                  maxlength="80"
                  class="sup__input"
                  placeholder="e.g. €29.00"
                />
              </div>
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-bill-det">Describe the issue</label>
              <textarea
                id="sup-bill-det"
                v-model="form.billingDetails"
                required
                :minlength="minDetails"
                rows="6"
                maxlength="20000"
                class="sup__textarea"
                placeholder="What you expected, what happened, and any Stripe or bank references…"
              />
            </div>
          </template>

          <!-- Account access -->
          <template v-else-if="reason === 'account_access'">
            <div class="sup__field">
              <label class="sup__label" for="sup-acc-email">Account email or username</label>
              <input
                id="sup-acc-email"
                v-model="form.accountIdentifier"
                type="text"
                required
                maxlength="500"
                autocomplete="username"
                class="sup__input"
                placeholder="The address you use to sign in"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-acc-prob">What is going wrong?</label>
              <select id="sup-acc-prob" v-model="form.accountProblemType" required class="sup__select">
                <option disabled value="">Choose one</option>
                <option v-for="opt in accountProblemOptions" :key="opt.id" :value="opt.id">{{ opt.label }}</option>
              </select>
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-acc-last">Last time sign-in worked (optional)</label>
              <input
                id="sup-acc-last"
                v-model="form.accountLastWorked"
                type="text"
                maxlength="200"
                class="sup__input"
                placeholder="Rough date or “never on this device”"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-acc-det">What happens when you try?</label>
              <textarea
                id="sup-acc-det"
                v-model="form.accountDetails"
                required
                :minlength="minDetails"
                rows="6"
                maxlength="20000"
                class="sup__textarea"
                placeholder="Error messages, which step fails, what you already tried…"
              />
            </div>
          </template>

          <!-- Technical bug -->
          <template v-else-if="reason === 'technical_bug'">
            <div class="sup__field">
              <label class="sup__label" for="sup-bug-sum">Short summary</label>
              <input
                id="sup-bug-sum"
                v-model="form.bugSummary"
                type="text"
                required
                maxlength="500"
                class="sup__input"
                placeholder="One line, e.g. “Gallery upload spins forever”"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-bug-url">Page or screen URL (optional)</label>
              <input
                id="sup-bug-url"
                v-model="form.bugPageUrl"
                type="url"
                maxlength="2048"
                class="sup__input"
                placeholder="https://…"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-bug-steps">Steps to reproduce</label>
              <textarea
                id="sup-bug-steps"
                v-model="form.bugSteps"
                required
                rows="5"
                maxlength="20000"
                class="sup__textarea"
                placeholder="1. … 2. … Include URLs or buttons if it helps."
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-bug-exp">Expected vs what you saw</label>
              <textarea
                id="sup-bug-exp"
                v-model="form.bugExpectedActual"
                required
                rows="4"
                maxlength="20000"
                class="sup__textarea"
                placeholder="What should have happened, and what happened instead?"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-tech">
                Browser &amp; device <span class="sup__optional">(optional but helpful)</span>
              </label>
              <input
                id="sup-tech"
                v-model="form.techHint"
                type="text"
                maxlength="500"
                class="sup__input"
                placeholder="e.g. Safari 17 on iPhone, or Chrome 120 on Windows 11"
              />
            </div>
          </template>

          <!-- Partnership -->
          <template v-else-if="reason === 'partnership'">
            <div class="sup__field">
              <label class="sup__label" for="sup-par-org">Organization or publication</label>
              <input
                id="sup-par-org"
                v-model="form.partnerOrg"
                type="text"
                required
                maxlength="500"
                class="sup__input"
                placeholder="Company, outlet, or campaign"
              />
            </div>
            <div class="sup__field-row">
              <div class="sup__field sup__field--half">
                <label class="sup__label" for="sup-par-role">Your role (optional)</label>
                <input
                  id="sup-par-role"
                  v-model="form.partnerRole"
                  type="text"
                  maxlength="200"
                  class="sup__input"
                  placeholder="e.g. Editor, agent"
                />
              </div>
              <div class="sup__field sup__field--half">
                <label class="sup__label" for="sup-par-web">Website (optional)</label>
                <input
                  id="sup-par-web"
                  v-model="form.partnerWebsite"
                  type="url"
                  maxlength="500"
                  class="sup__input"
                  placeholder="https://…"
                />
              </div>
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-par-det">How can we work together?</label>
              <textarea
                id="sup-par-det"
                v-model="form.partnerDetails"
                required
                :minlength="minDetails"
                rows="6"
                maxlength="20000"
                class="sup__textarea"
                placeholder="Audience, timing, and what you are looking for from Delora."
              />
            </div>
          </template>

          <!-- Trust & safety -->
          <template v-else-if="reason === 'trust_safety'">
            <div class="sup__field">
              <label class="sup__label" for="sup-trust-url">Profile, booking, or page link (optional)</label>
              <input
                id="sup-trust-url"
                v-model="form.trustSubjectUrl"
                type="url"
                maxlength="2048"
                class="sup__input"
                placeholder="https://…"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-trust-type">Type of concern</label>
              <select id="sup-trust-type" v-model="form.trustConcernType" required class="sup__select">
                <option disabled value="">Choose one</option>
                <option v-for="opt in trustConcernOptions" :key="opt.id" :value="opt.id">{{ opt.label }}</option>
              </select>
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-trust-when">When did this occur? (optional)</label>
              <input
                id="sup-trust-when"
                v-model="form.trustWhen"
                type="text"
                maxlength="200"
                class="sup__input"
                placeholder="Approximate date or time window"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-trust-det">Describe the concern</label>
              <textarea
                id="sup-trust-det"
                v-model="form.trustDetails"
                required
                :minlength="minDetails"
                rows="6"
                maxlength="20000"
                class="sup__textarea"
                placeholder="Facts only — who, what, where. We take safety reports seriously."
              />
            </div>
          </template>

          <!-- Other -->
          <template v-else>
            <div class="sup__field">
              <label class="sup__label" for="sup-oth-sub">Subject</label>
              <input
                id="sup-oth-sub"
                v-model="form.otherSubject"
                type="text"
                required
                maxlength="500"
                class="sup__input"
                placeholder="A short headline for your message"
              />
            </div>
            <div class="sup__field">
              <label class="sup__label" for="sup-oth-det">Details</label>
              <textarea
                id="sup-oth-det"
                v-model="form.otherDetails"
                required
                :minlength="minDetails"
                rows="7"
                maxlength="20000"
                class="sup__textarea"
                placeholder="Tell us what you need (at least 20 characters)."
              />
            </div>
          </template>

          <div class="sup__field">
            <span class="sup__label">
              {{ uploadBlock.label }}
              <span v-if="uploadBlock.badge === 'recommended'" class="sup__badge">Recommended</span>
              <span v-else class="sup__optional">(optional)</span>
            </span>
            <p class="sup__hint sup__hint--tight">{{ uploadBlock.hint }}</p>
            <p class="sup__hint sup__hint--tight">
              JPEG, PNG, GIF, or WebP — up to {{ maxFiles }} files, 4&nbsp;MB each, {{ maxTotalMb }}&nbsp;MB total.
              Stored securely and processed on our servers.
            </p>
            <div
              class="sup-upload"
              :class="{ 'sup-upload--drag': dragOver }"
              @dragover.prevent="onDragOver"
              @dragleave="onDragLeave"
              @drop.prevent="onDrop"
            >
              <input
                id="sup-files"
                ref="fileInput"
                type="file"
                class="sup-upload__input"
                accept="image/jpeg,image/png,image/gif,image/webp"
                multiple
                @change="onFilesChange"
              />
              <div v-if="!selectedFiles.length" class="sup-upload__empty" @click="openFilePicker">
                <div class="sup-upload__icon" aria-hidden="true">
                  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 34h24a4 4 0 0 0 4-4V18a4 4 0 0 0-4-4h-4.5l-2.1-3.15A2 2 0 0 0 26.35 10h-4.7a2 2 0 0 0-1.65.85L17.5 14H12a4 4 0 0 0-4 4v12a4 4 0 0 0 4 4Z"
                      stroke="currentColor"
                      stroke-width="1.75"
                      stroke-linejoin="round"
                    />
                    <circle cx="18" cy="22" r="2.25" fill="currentColor" />
                    <path d="M10 32l6.5-8 5 6 4-5L38 30" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <p class="sup-upload__title">Drop images here</p>
                <p class="sup-upload__meta">
                  or
                  <button type="button" class="sup-upload__browse" @click.stop="openFilePicker">browse files</button>
                </p>
              </div>
              <div v-else class="sup-upload__panel">
                <ul class="sup-upload__grid">
                  <li
                    v-for="(f, i) in selectedFiles"
                    :key="`${i}-${f.name}-${f.size}`"
                    class="sup-upload__cell"
                  >
                    <div class="sup-upload__thumb-wrap">
                      <img :src="previewUrls[i]" :alt="f.name" class="sup-upload__thumb" />
                      <button
                        type="button"
                        class="sup-upload__remove"
                        :aria-label="'Remove ' + f.name"
                        @click="removeFile(i)"
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                    <span class="sup-upload__fname" :title="f.name">{{ truncateFileName(f.name) }}</span>
                    <span class="sup-upload__fsize">{{ formatFileSize(f.size) }}</span>
                  </li>
                </ul>
                <div v-if="selectedFiles.length < maxFiles" class="sup-upload__toolbar">
                  <button type="button" class="sup-upload__add-btn" @click="openFilePicker">
                    <span class="sup-upload__add-icon" aria-hidden="true">+</span>
                    Add more
                  </button>
                  <span class="sup-upload__count">{{ selectedFiles.length }} / {{ maxFiles }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="sup__field">
            <label class="sup__label" for="sup-email">Your email <span class="sup__req" aria-hidden="true">*</span></label>
            <p class="sup__hint sup__hint--tight">Required — we use this to reply or ask follow-up questions.</p>
            <input
              id="sup-email"
              v-model="form.reporterEmail"
              type="email"
              required
              maxlength="320"
              autocomplete="email"
              class="sup__input"
              placeholder="you@example.com"
            />
          </div>

          <div v-if="turnstileSiteKey" class="sup__field sup__field--turnstile">
            <span class="sup__label">Verification</span>
            <div ref="turnstileMount" class="sup__turnstile" />
          </div>

          <p v-if="errorMsg" class="sup__error" role="alert">{{ errorMsg }}</p>

          <div class="sup__actions">
            <button type="submit" class="sup__btn sup__btn--primary" :disabled="busy || !canSubmit">
              {{ busy ? 'Sending…' : 'Submit to Delora' }}
            </button>
          </div>

          <p class="sup__fineprint">We route public messages by topic and review them in order of urgency.</p>
            </form>
          </transition>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import apiClient from '../api/client.js';
import { getLenis, HEADER_SCROLL_OFFSET } from '../lenisScroll.js';
import { initScrollReveal } from '../utils/scrollReveal.js';

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

const MIN_DETAILS = 20;
/** Must match backend `MAX_PUBLIC_REPORT_SUBJECT_LENGTH`. */
const MAX_REPORTED_SUBJECT_CHARS = 500;
/** Must match backend `MAX_PUBLIC_REPORT_DETAILS_LENGTH`. */
const MAX_DETAILS_CHARS = 20000;
/** Must match backend `MAX_URLS_IN_TEXT`. */
const MAX_URLS_IN_TEXT = 35;
const MAX_EMAIL_CHARS = 320;
const MAX_FILES = 5;
const MAX_FILE_BYTES = 4 * 1024 * 1024;
/** Must match backend `MAX_TOTAL_ATTACHMENT_BYTES`. */
const MAX_TOTAL_BYTES = 12 * 1024 * 1024;
const MIN_FILE_BYTES = 64;
/** Must match backend `MAX_PIXELS` / sharp limitInputPixels. */
const MAX_IMAGE_PIXELS = 40_000_000;
const MAX_FILENAME_LEN = 180;
const SUBMIT_COOLDOWN_MS = 8000;
const FILE_APPEND_WINDOW_MS = 60_000;
const MAX_FILE_APPEND_PER_WINDOW = 25;
const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

function countHttpUrls(text) {
  return (text.match(/https?:\/\/[^\s]+/gi) ?? []).length;
}

const REASON_IDS = [
  'impersonation',
  'billing_payments',
  'account_access',
  'technical_bug',
  'partnership',
  'trust_safety',
  'other',
];

const BILLING_ISSUE_OPTIONS = [
  { id: 'duplicate', label: 'Duplicate or unexpected charge' },
  { id: 'wrong_amount', label: 'Wrong amount, currency, or plan' },
  { id: 'refund', label: 'Refund or cancellation' },
  { id: 'receipt', label: 'Invoice or receipt' },
  { id: 'other', label: 'Other billing question' },
];

const ACCOUNT_PROBLEM_OPTIONS = [
  { id: 'sign_in', label: 'Cannot sign in' },
  { id: 'reset', label: 'Password reset not arriving' },
  { id: '2fa', label: 'Two-factor / verification issue' },
  { id: 'locked', label: 'Account locked or suspended' },
  { id: 'other', label: 'Other access issue' },
];

const TRUST_CONCERN_OPTIONS = [
  { id: 'harassment', label: 'Harassment or abuse' },
  { id: 'scam', label: 'Scam or fraud' },
  { id: 'unsafe', label: 'Unsafe, illegal, or exploitative content' },
  { id: 'privacy', label: 'Privacy or doxxing' },
  { id: 'other', label: 'Other safety concern' },
];

function emptyForm() {
  return {
    reporterEmail: '',
    impersonatedTarget: '',
    impersonationRelation: '',
    impersonationDetails: '',
    billingAccountRef: '',
    billingIssueType: '',
    billingChargeDate: '',
    billingAmount: '',
    billingDetails: '',
    accountIdentifier: '',
    accountProblemType: '',
    accountLastWorked: '',
    accountDetails: '',
    bugSummary: '',
    bugPageUrl: '',
    bugSteps: '',
    bugExpectedActual: '',
    techHint: '',
    partnerOrg: '',
    partnerRole: '',
    partnerWebsite: '',
    partnerDetails: '',
    trustSubjectUrl: '',
    trustConcernType: '',
    trustWhen: '',
    trustDetails: '',
    otherSubject: '',
    otherDetails: '',
  };
}

const REASON_PANELS = {
  impersonation: {
    title: 'What we review',
    body: 'We investigate fake profiles, stolen photos, and misleading use of Delora. Screenshots or links to the impersonating content speed things up.',
  },
  billing_payments: {
    title: 'Billing triage',
    body: 'Stripe receipts, approximate charge dates, and what you expected help us match your account quickly.',
  },
  account_access: {
    title: 'Access recovery',
    body: 'Exact error text and what you already tried (reset, different browser) help us rule out common causes.',
  },
  technical_bug: {
    title: 'Reproduction beats guesses',
    body: 'Steps, URLs, and your browser or device get this to engineering with enough context to reproduce.',
  },
  partnership: {
    title: 'Partnerships & press',
    body: 'Tell us who you represent and what you have in mind — we route press, agencies, and collaborations to the right people.',
  },
  trust_safety: {
    title: 'Safety first',
    body: 'Stick to facts you observed. We prioritise urgent safety issues and may follow up for more detail.',
  },
  other: {
    title: 'General message',
    body: 'We read every submission. A clear subject line helps the right person pick it up.',
  },
};

export default {
  name: 'SupportView',
  data() {
    return {
      honeypot: '',
      reason: 'impersonation',
      form: emptyForm(),
      selectedFiles: [],
      busy: false,
      success: false,
      successEmail: '',
      errorMsg: '',
      captchaToken: '',
      turnstileWidgetId: null,
      minDetails: MIN_DETAILS,
      maxFiles: MAX_FILES,
      maxTotalMb: MAX_TOTAL_BYTES / (1024 * 1024),
      reasonMenuOpen: false,
      dragOver: false,
      previewUrls: [],
      lastSubmitAt: 0,
      fileAppendTimestamps: [],
      /** @type {number | null} */
      scrollToFormTimer: null,
      reasonOptions: [
        {
          id: 'impersonation',
          label: 'Impersonation or misuse',
          shortHint: 'Fake profiles & stolen photos',
          hint: 'We review reports about fake profiles, stolen photos, or misleading use of Delora.',
        },
        {
          id: 'billing_payments',
          label: 'Billing & payments',
          shortHint: 'Charges & receipts',
          hint: 'Charges, receipts, Stripe, plan changes — include dates and amounts when you can.',
        },
        {
          id: 'account_access',
          label: 'Account access',
          shortHint: 'Sign-in & verification',
          hint: 'Sign-in problems, verification, or locked-out accounts.',
        },
        {
          id: 'technical_bug',
          label: 'Bug or technical issue',
          shortHint: 'Repro steps help',
          hint: 'Something broken? Steps to reproduce help us fix it faster.',
        },
        {
          id: 'partnership',
          label: 'Partnership or press',
          shortHint: 'Agencies & media',
          hint: 'Agencies, collaborations, or media enquiries.',
        },
        {
          id: 'trust_safety',
          label: 'Trust & safety',
          shortHint: 'Harmful content',
          hint: 'Harassment, harmful content, or other safety concerns on the platform.',
        },
        {
          id: 'other',
          label: 'Something else',
          shortHint: "We'll read it all",
          hint: "If nothing fits, choose this and we'll still read every line.",
        },
      ],
      topicLinks: [
        { title: 'Getting started with Delora', to: '/support/getting-started' },
        { title: 'Plans & subscriptions', to: '/support/plans-subscriptions' },
        { title: 'Payments & invoices', to: '/support/payments-invoices' },
        { title: 'Portfolio & PDF export', to: '/support/portfolio-pdf-export' },
        { title: 'Gallery & metadata', to: '/support/gallery-metadata' },
        { title: 'Your public website', to: '/support/your-public-website' },
        { title: 'Booking & client enquiries', to: '/support/booking-client-enquiries' },
        { title: 'Account & sign-in', to: '/support/account-sign-in' },
        { title: 'Trust, safety & impersonation', to: '/support/trust-safety-impersonation' },
        { title: 'Partners & agents', to: '/support/partners-agents' },
        { title: 'Browsers & performance', to: '/support/browsers-performance' },
        { title: 'Legal & policies', to: '/support/legal-policies' },
      ],
      morePlaceholders: [
        'Service status & incidents',
        'Product roadmap & updates',
        'Community & best practices',
        'Data & privacy overview',
        'Accessibility',
        'Exporting your work',
        'Custom domains',
        'API & integrations',
        'Security disclosure',
        'Brand & press kit',
        'Careers',
        'Contact preferences',
      ],
    };
  },
  computed: {
    turnstileSiteKey() {
      const k = import.meta.env.VITE_TURNSTILE_SITE_KEY;
      return typeof k === 'string' && k.trim() ? k.trim() : '';
    },
    canSubmit() {
      if (this.turnstileSiteKey && !this.captchaToken) return false;
      return true;
    },
    activeReason() {
      return this.reasonOptions.find((r) => r.id === this.reason) ?? this.reasonOptions[0];
    },
    reasonListId() {
      return 'sup-reason-listbox';
    },
    totalAttachmentBytes() {
      return this.selectedFiles.reduce((s, f) => s + (f.size || 0), 0);
    },
    billingIssueOptions() {
      return BILLING_ISSUE_OPTIONS;
    },
    accountProblemOptions() {
      return ACCOUNT_PROBLEM_OPTIONS;
    },
    trustConcernOptions() {
      return TRUST_CONCERN_OPTIONS;
    },
    reasonPanel() {
      return REASON_PANELS[this.reason] ?? REASON_PANELS.other;
    },
    uploadBlock() {
      const r = this.reason;
      if (r === 'impersonation' || r === 'trust_safety') {
        return {
          label: 'Screenshots or evidence',
          badge: 'recommended',
          hint: 'Images of the profile, messages, or misleading pages help us verify faster.',
        };
      }
      if (r === 'technical_bug') {
        return {
          label: 'Screenshots',
          badge: 'recommended',
          hint: 'Capture the error, broken layout, or spinner — it often saves a round trip.',
        };
      }
      return {
        label: 'Screenshots',
        badge: 'optional',
        hint: 'Receipts, bank lines, or error dialogs are welcome when relevant.',
      };
    },
  },
  watch: {
    '$route.query.reason': {
      immediate: true,
      handler(q) {
        this.reasonMenuOpen = false;
        const v = typeof q === 'string' ? q.trim().toLowerCase() : '';
        if (v && REASON_IDS.includes(v) && v !== this.reason) {
          this.applyReasonChange(v);
        }
        if (v && REASON_IDS.includes(v)) {
          this.queueScrollToContactForm();
        }
      },
    },
  },
  mounted() {
    this._onDocClick = (e) => {
      const w = this.$refs.reasonDropdownWrap;
      if (this.reasonMenuOpen && w && !w.contains(e.target)) {
        this.reasonMenuOpen = false;
      }
    };
    document.addEventListener('click', this._onDocClick);
    this._onKeyDown = (e) => {
      if (e.key === 'Escape' && this.reasonMenuOpen) this.reasonMenuOpen = false;
    };
    document.addEventListener('keydown', this._onKeyDown);
    this.$nextTick(() => {
      this._scrollRevealCleanup = initScrollReveal(this.$el);
      if (this.turnstileSiteKey) this.initTurnstile();
    });
  },
  beforeUnmount() {
    if (this.scrollToFormTimer != null) {
      clearTimeout(this.scrollToFormTimer);
      this.scrollToFormTimer = null;
    }
    document.removeEventListener('click', this._onDocClick);
    document.removeEventListener('keydown', this._onKeyDown);
    this.revokeAllPreviews();
    this._scrollRevealCleanup?.();
    this.destroyTurnstile();
  },
  methods: {
    labelById(options, id) {
      return options.find((o) => o.id === id)?.label ?? '';
    },
    applyReasonChange(id) {
      const email = this.form.reporterEmail;
      this.form = emptyForm();
      this.form.reporterEmail = email;
      this.revokeAllPreviews();
      this.reason = id;
    },
    /**
     * When opening `/support?reason=…`, scroll to the message form (after layout + scroll-reveal settle).
     */
    queueScrollToContactForm() {
      if (this.scrollToFormTimer != null) {
        clearTimeout(this.scrollToFormTimer);
        this.scrollToFormTimer = null;
      }
      this.$nextTick(() => {
        this.scrollToFormTimer = window.setTimeout(() => {
          this.scrollToFormTimer = null;
          this.scrollContactFormIntoView();
        }, 100);
      });
    },
    scrollContactFormIntoView() {
      const el = document.getElementById('contact-form');
      if (!el) return;
      const reduce = prefersReducedMotion();
      const lenis = getLenis();
      if (lenis && !reduce) {
        lenis.scrollTo(el, {
          offset: -HEADER_SCROLL_OFFSET,
          duration: 1.15,
        });
        return;
      }
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    },
    toggleReasonMenu() {
      this.reasonMenuOpen = !this.reasonMenuOpen;
    },
    selectReason(id) {
      if (id !== this.reason) {
        this.applyReasonChange(id);
      }
      this.reasonMenuOpen = false;
      this.errorMsg = '';
    },
    openFilePicker() {
      const el = this.$refs.fileInput;
      if (el) el.click();
    },
    isDuplicateFile(f) {
      return this.selectedFiles.some(
        (x) => x.name === f.name && x.size === f.size && x.lastModified === f.lastModified,
      );
    },
    validateFileBasics(f) {
      const name = f.name || '';
      if (name.length > MAX_FILENAME_LEN) {
        return `File name is too long (max ${MAX_FILENAME_LEN} characters).`;
      }
      if (/[\\/]/.test(name) || name.includes('..')) {
        return 'Invalid file name.';
      }
      if (!ALLOWED_MIME.has(f.type)) {
        return 'Only JPEG, PNG, GIF, or WebP images are allowed.';
      }
      if (f.size < MIN_FILE_BYTES) {
        return 'File is too small or empty. Use a real image file.';
      }
      if (f.size > MAX_FILE_BYTES) {
        return `Each file must be at most ${MAX_FILE_BYTES / 1024 / 1024} MB.`;
      }
      return null;
    },
    validateFileMeta(f) {
      const basic = this.validateFileBasics(f);
      if (basic) return basic;
      const sum = this.totalAttachmentBytes + f.size;
      if (sum > MAX_TOTAL_BYTES) {
        return `Total attachments must be at most ${MAX_TOTAL_BYTES / (1024 * 1024)} MB combined.`;
      }
      return null;
    },
    async validateImageFile(file) {
      try {
        if (typeof createImageBitmap === 'function') {
          const bmp = await createImageBitmap(file);
          try {
            const { width, height } = bmp;
            if (width * height > MAX_IMAGE_PIXELS) {
              return 'Image resolution is too large (max 40 megapixels).';
            }
            return null;
          } finally {
            bmp.close();
          }
        }
        return await new Promise((resolve) => {
          const url = URL.createObjectURL(file);
          const img = new Image();
          img.onload = () => {
            URL.revokeObjectURL(url);
            const w = img.naturalWidth;
            const h = img.naturalHeight;
            if (w * h > MAX_IMAGE_PIXELS) {
              resolve('Image resolution is too large (max 40 megapixels).');
            } else {
              resolve(null);
            }
          };
          img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve('Could not read this image. It may be corrupted or not a real image file.');
          };
          img.src = url;
        });
      } catch {
        return 'Could not read this image. It may be corrupted.';
      }
    },
    async appendFiles(fileList) {
      const now = Date.now();
      this.fileAppendTimestamps = (this.fileAppendTimestamps || []).filter(
        (t) => now - t < FILE_APPEND_WINDOW_MS,
      );
      if (this.fileAppendTimestamps.length >= MAX_FILE_APPEND_PER_WINDOW) {
        this.errorMsg = 'Too many attempts to add files. Please wait a minute.';
        return;
      }
      this.fileAppendTimestamps.push(now);

      const incoming = Array.from(fileList);
      for (const f of incoming) {
        if (this.selectedFiles.length >= MAX_FILES) break;
        if (this.isDuplicateFile(f)) continue;
        const metaErr = this.validateFileMeta(f);
        if (metaErr) {
          this.errorMsg = metaErr;
          return;
        }
        const dimErr = await this.validateImageFile(f);
        if (dimErr) {
          this.errorMsg = dimErr;
          return;
        }
        this.selectedFiles.push(f);
        this.previewUrls.push(URL.createObjectURL(f));
      }
      this.errorMsg = '';
    },
    removeFile(index) {
      const url = this.previewUrls[index];
      if (url) URL.revokeObjectURL(url);
      this.previewUrls.splice(index, 1);
      this.selectedFiles.splice(index, 1);
      const input = this.$refs.fileInput;
      if (input) input.value = '';
    },
    revokeAllPreviews() {
      for (const u of this.previewUrls) {
        if (u) URL.revokeObjectURL(u);
      }
      this.previewUrls = [];
      this.selectedFiles = [];
    },
    truncateFileName(name) {
      if (!name || name.length <= 28) return name;
      const ext = name.includes('.') ? name.slice(name.lastIndexOf('.')) : '';
      const base = ext ? name.slice(0, name.lastIndexOf('.')) : name;
      return `${base.slice(0, 18)}…${ext}`;
    },
    formatFileSize(bytes) {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    },
    onDragOver(e) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      this.dragOver = true;
    },
    onDragLeave(e) {
      const el = e.currentTarget;
      const next = e.relatedTarget;
      if (next && el.contains(next)) return;
      this.dragOver = false;
    },
    onDrop(e) {
      this.dragOver = false;
      const dt = e.dataTransfer;
      if (dt?.files?.length) void this.appendFiles(Array.from(dt.files));
    },
    loadTurnstileScript() {
      if (typeof document === 'undefined') return Promise.reject(new Error('No document'));
      if (typeof window !== 'undefined' && window.turnstile) return Promise.resolve();
      return new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = TURNSTILE_SCRIPT;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Verification script failed to load'));
        document.head.appendChild(s);
      });
    },
    async initTurnstile() {
      const siteKey = this.turnstileSiteKey;
      const el = this.$refs.turnstileMount;
      if (!siteKey || !el || typeof window === 'undefined') return;
      this.destroyTurnstile();
      try {
        await this.loadTurnstileScript();
      } catch (e) {
        this.errorMsg = e instanceof Error ? e.message : 'Could not load verification.';
        return;
      }
      if (!window.turnstile || !this.$refs.turnstileMount) return;
      this.turnstileWidgetId = window.turnstile.render(this.$refs.turnstileMount, {
        sitekey: siteKey,
        theme: 'dark',
        callback: (token) => {
          this.captchaToken = token;
        },
      });
    },
    destroyTurnstile() {
      if (typeof window !== 'undefined' && window.turnstile && this.turnstileWidgetId != null) {
        try {
          window.turnstile.remove(this.turnstileWidgetId);
        } catch {
          /* ignore */
        }
      }
      this.turnstileWidgetId = null;
      this.captchaToken = '';
    },
    onFilesChange(e) {
      const input = e.target;
      const picked = input && input.files ? Array.from(input.files) : [];
      void this.appendFiles(picked).finally(() => {
        if (input) input.value = '';
      });
    },
    buildReportedSubject() {
      const f = this.form;
      const r = this.reason;
      if (r === 'impersonation') {
        return (f.impersonatedTarget || '').trim();
      }
      if (r === 'billing_payments') {
        const ref = (f.billingAccountRef || '').trim();
        const issue = this.labelById(BILLING_ISSUE_OPTIONS, f.billingIssueType);
        if (ref.length >= 3) return ref.slice(0, 500);
        return issue ? `Billing: ${issue}`.slice(0, 500) : '';
      }
      if (r === 'account_access') {
        return (f.accountIdentifier || '').trim();
      }
      if (r === 'technical_bug') {
        return (f.bugSummary || '').trim();
      }
      if (r === 'partnership') {
        return (f.partnerOrg || '').trim();
      }
      if (r === 'trust_safety') {
        const url = (f.trustSubjectUrl || '').trim();
        if (url) return url.slice(0, 500);
        const c = this.labelById(TRUST_CONCERN_OPTIONS, f.trustConcernType);
        return c ? `Trust & safety: ${c}`.slice(0, 500) : 'Trust & safety';
      }
      return (f.otherSubject || '').trim();
    },
    buildDetailsPayload() {
      const f = this.form;
      const r = this.reason;
      const parts = [];
      if (r === 'impersonation') {
        const rel = (f.impersonationRelation || '').trim();
        if (rel) parts.push(`Connection / role: ${rel}`);
        parts.push((f.impersonationDetails || '').trim());
      } else if (r === 'billing_payments') {
        const issue = this.labelById(BILLING_ISSUE_OPTIONS, f.billingIssueType);
        if (issue) parts.push(`Issue type: ${issue}`);
        const d = (f.billingChargeDate || '').trim();
        if (d) parts.push(`Charge date: ${d}`);
        const a = (f.billingAmount || '').trim();
        if (a) parts.push(`Amount: ${a}`);
        parts.push((f.billingDetails || '').trim());
      } else if (r === 'account_access') {
        const prob = this.labelById(ACCOUNT_PROBLEM_OPTIONS, f.accountProblemType);
        if (prob) parts.push(`Problem: ${prob}`);
        const lw = (f.accountLastWorked || '').trim();
        if (lw) parts.push(`Last successful sign-in: ${lw}`);
        parts.push((f.accountDetails || '').trim());
      } else if (r === 'technical_bug') {
        const u = (f.bugPageUrl || '').trim();
        if (u) parts.push(`Page / URL: ${u}`);
        parts.push('— Steps —', (f.bugSteps || '').trim(), '— Expected vs actual —', (f.bugExpectedActual || '').trim());
        if ((f.techHint || '').trim()) {
          parts.push(`— Browser / device —\n${(f.techHint || '').trim()}`);
        }
      } else if (r === 'partnership') {
        const role = (f.partnerRole || '').trim();
        if (role) parts.push(`Role: ${role}`);
        const w = (f.partnerWebsite || '').trim();
        if (w) parts.push(`Website: ${w}`);
        parts.push((f.partnerDetails || '').trim());
      } else if (r === 'trust_safety') {
        const c = this.labelById(TRUST_CONCERN_OPTIONS, f.trustConcernType);
        if (c) parts.push(`Concern: ${c}`);
        const when = (f.trustWhen || '').trim();
        if (when) parts.push(`When: ${when}`);
        parts.push((f.trustDetails || '').trim());
      } else {
        parts.push((f.otherDetails || '').trim());
      }
      return parts.filter((p) => p !== '').join('\n\n');
    },
    async onSubmit() {
      this.errorMsg = '';
      const subj = this.buildReportedSubject();
      const det = this.buildDetailsPayload();
      if (subj.length < 3) {
        this.errorMsg = 'Please add a short subject or headline (at least 3 characters).';
        return;
      }
      if (det.length < MIN_DETAILS) {
        this.errorMsg = `Please add more detail (at least ${MIN_DETAILS} characters in total).`;
        return;
      }
      if (subj.length > MAX_REPORTED_SUBJECT_CHARS) {
        this.errorMsg = `Subject is too long (max ${MAX_REPORTED_SUBJECT_CHARS} characters).`;
        return;
      }
      if (det.length > MAX_DETAILS_CHARS) {
        this.errorMsg = `Details are too long (max ${MAX_DETAILS_CHARS} characters total). Shorten one or more fields.`;
        return;
      }
      const urlCount = countHttpUrls(`${subj}\n${det}`);
      if (urlCount > MAX_URLS_IN_TEXT) {
        this.errorMsg = `Too many links (${urlCount}). Please use at most ${MAX_URLS_IN_TEXT} URLs in the subject and details.`;
        return;
      }
      if (this.turnstileSiteKey && !this.captchaToken) {
        this.errorMsg = 'Please complete the verification above.';
        return;
      }
      const email = (this.form.reporterEmail || '').trim();
      if (!email) {
        this.errorMsg = 'Please enter your email so we can reply.';
        return;
      }
      if (email.length > MAX_EMAIL_CHARS) {
        this.errorMsg = 'Email address is too long.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.errorMsg = 'Please enter a valid email address.';
        return;
      }

      const now = Date.now();
      if (this.lastSubmitAt && now - this.lastSubmitAt < SUBMIT_COOLDOWN_MS) {
        const waitSec = Math.ceil((SUBMIT_COOLDOWN_MS - (now - this.lastSubmitAt)) / 1000);
        this.errorMsg = `Please wait ${waitSec}s before sending again.`;
        return;
      }

      if (this.totalAttachmentBytes > MAX_TOTAL_BYTES) {
        this.errorMsg = `Attachments exceed ${MAX_TOTAL_BYTES / (1024 * 1024)} MB total. Remove some files.`;
        return;
      }
      for (const f of this.selectedFiles) {
        const err = this.validateFileBasics(f);
        if (err) {
          this.errorMsg = err;
          return;
        }
      }

      this.lastSubmitAt = now;
      this.busy = true;
      try {
        const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
        const clientLocale = typeof navigator !== 'undefined' ? navigator.language : '';
        const fd = new FormData();
        fd.append('turnstileToken', this.captchaToken || '');
        fd.append('reportReason', this.reason);
        fd.append('reportSource', 'marketing_site');
        fd.append('reportedSubject', subj);
        fd.append('details', det);
        fd.append('reporterEmail', email);
        fd.append('pageUrl', pageUrl.slice(0, 2048));
        fd.append('clientLocale', clientLocale.slice(0, 64));
        fd.append('_companyWebsite', this.honeypot || '');
        for (const f of this.selectedFiles) {
          fd.append('files', f);
        }
        await apiClient.submitPublicReport(fd);
        this.revokeAllPreviews();
        this.successEmail = email;
        this.success = true;
        this.destroyTurnstile();
        this.$nextTick(() => {
          const el = document.getElementById('contact-form');
          if (el) {
            el.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'center',
            });
          }
        });
      } catch (err) {
        const status = err && typeof err === 'object' && 'status' in err ? err.status : undefined;
        if (status === 429) {
          this.errorMsg = 'Too many attempts. Please wait a minute and try again.';
        } else if (status === 413) {
          this.lastSubmitAt = 0;
          this.errorMsg =
            'Upload is too large. Use smaller images or fewer files, then try again.';
        } else {
          this.lastSubmitAt = 0;
          const raw = err instanceof Error ? err.message : '';
          const lower = raw.toLowerCase();
          if (
            lower.includes('captcha') ||
            lower.includes('verification failed') ||
            lower.includes('turnstile')
          ) {
            this.errorMsg = 'Verification failed. Complete the check below and try again.';
            this.destroyTurnstile();
            void this.initTurnstile();
          } else {
            this.errorMsg = raw || 'Could not send your message.';
          }
        }
      } finally {
        this.busy = false;
      }
    },
  },
};
</script>

<style scoped>
.sup {
  position: relative;
  min-height: 100vh;
}

.sup__ambient {
  pointer-events: none;
  /* absolute (not fixed) so the gradient stays behind this page only — fixed was painting over the site footer */
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 75% 50% at 50% -20%, rgba(100, 110, 150, 0.14), transparent 55%),
    #030304;
  z-index: 0;
}

.sup__hero {
  position: relative;
  z-index: 1;
  padding: clamp(5.25rem, 11vw, 6.75rem) clamp(1.25rem, 4vw, 2rem) clamp(2.5rem, 6vw, 3.5rem);
}

.sup__hero-inner {
  max-width: 40rem;
  margin: 0 auto;
  width: 100%;
}

/* Match page content width (Help topics / More resources); left-aligned copy */
.sup__hero-inner--intro {
  max-width: 56rem;
  text-align: left;
}

.sup__back {
  display: inline-block;
  margin-bottom: 1.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.2s ease;
}

.sup__back:hover {
  color: rgba(255, 255, 255, 0.88);
}

.sup__back:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 4px;
  border-radius: 4px;
}

.sup__eyebrow {
  margin: 0 0 0.6rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.sup__title {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.85rem, 5vw, 2.2rem);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: #fff;
}

.sup__lead {
  margin: 0 0 2rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.sup__lead--hero {
  margin-bottom: 0;
}

.sup__form-block {
  position: relative;
  z-index: 1;
  padding: clamp(2.5rem, 6vw, 3.5rem) clamp(1.25rem, 4vw, 2rem) clamp(4rem, 12vw, 6rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.sup__form-section-title {
  margin: 0 0 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.35rem, 3.5vw, 1.6rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #fff;
}

.sup__form-section-lede {
  margin: 0 0 1.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
  max-width: 40rem;
}

.sup__form-section-lede--success {
  margin-bottom: 1.25rem;
  color: rgba(255, 255, 255, 0.55);
}

.sup__form-outcome {
  position: relative;
}

.sup-outcome-enter-active,
.sup-outcome-leave-active {
  transition:
    opacity 0.24s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.24s cubic-bezier(0.4, 0, 0.2, 1);
}

.sup-outcome-enter-from,
.sup-outcome-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .sup-outcome-enter-active,
  .sup-outcome-leave-active {
    transition-duration: 0.01ms;
  }

  .sup-outcome-enter-from,
  .sup-outcome-leave-to {
    transform: none;
  }
}

.sup__form--success {
  align-items: center;
  text-align: center;
  gap: 1.1rem;
  padding: clamp(1.75rem, 4vw, 2.25rem) clamp(1.35rem, 3vw, 1.75rem);
}

.sup__success-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.25rem;
  height: 3.25rem;
  color: #5eead4;
}

.sup__success-icon svg {
  width: 100%;
  height: 100%;
}

.sup__success-text {
  margin: 0;
  max-width: 28rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.55);
}

.sup__success-email {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.82);
  word-break: break-all;
}

.sup__actions--success {
  margin-top: 0.15rem;
}

.sup__form {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  padding: clamp(1.35rem, 3vw, 1.65rem);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.02);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
}

.sup__hp {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
}

.sup__field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.sup__field--turnstile {
  padding-top: 0.2rem;
}

.sup__label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.42);
}

.sup__optional {
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  color: rgba(255, 255, 255, 0.28);
}

.sup__hint {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.36);
}

.sup__hint--tight {
  margin-top: -0.15rem;
}

.sup__topic-card {
  padding: 0.9rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(120, 140, 200, 0.2);
  background: rgba(80, 70, 140, 0.08);
}

.sup__topic-card-title {
  margin: 0 0 0.35rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(200, 210, 255, 0.55);
}

.sup__topic-card-text {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.42);
}

.sup__field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

@media (max-width: 520px) {
  .sup__field-row {
    grid-template-columns: 1fr;
  }
}

.sup__field--half {
  min-width: 0;
}

.sup__select {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.45;
  color: #fff;
  background-color: rgba(255, 255, 255, 0.04);
  background-image: linear-gradient(45deg, transparent 50%, rgba(255, 255, 255, 0.45) 50%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.45) 50%, transparent 50%);
  background-position:
    calc(100% - 1.15rem) calc(50% - 0.2rem),
    calc(100% - 0.75rem) calc(50% - 0.2rem);
  background-size: 5px 5px;
  background-repeat: no-repeat;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.7rem 2.25rem 0.7rem 0.9rem;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
  appearance: none;
}

.sup__select:hover {
  border-color: rgba(255, 255, 255, 0.16);
}

.sup__select:focus {
  border-color: rgba(255, 255, 255, 0.26);
  background-color: rgba(255, 255, 255, 0.06);
}

.sup__select option {
  color: #0a0a0b;
  background: #fff;
}

.sup__badge {
  display: inline-block;
  margin-left: 0.35rem;
  padding: 0.12rem 0.45rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(160, 230, 190, 0.95);
  border: 1px solid rgba(120, 200, 160, 0.35);
  border-radius: 999px;
  vertical-align: middle;
}

.sup__req {
  color: rgba(248, 180, 140, 0.95);
  font-weight: 700;
}

/* Topic combobox */
.sup-dd {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.sup-dd__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  text-align: left;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.35;
  color: #fff;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.04) 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  padding: 0.85rem 1rem;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.sup-dd__trigger:hover {
  border-color: rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
}

.sup-dd__trigger:focus-visible {
  border-color: rgba(255, 255, 255, 0.35);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.08);
}

.sup-dd__trigger--open {
  border-color: rgba(255, 255, 255, 0.28);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
}

.sup-dd__trigger-main {
  flex: 1;
  min-width: 0;
}

.sup-dd__trigger-label {
  display: block;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.sup-dd__chev {
  flex-shrink: 0;
  width: 0.55rem;
  height: 0.55rem;
  border-right: 2px solid rgba(255, 255, 255, 0.45);
  border-bottom: 2px solid rgba(255, 255, 255, 0.45);
  transform: rotate(45deg) translateY(-2px);
  transition: transform 0.2s ease;
}

.sup-dd__trigger--open .sup-dd__chev {
  transform: rotate(225deg) translateY(1px);
}

.sup-dd__list {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% + 0.45rem);
  z-index: 40;
  margin: 0;
  padding: 0.35rem;
  list-style: none;
  max-height: min(22rem, 70vh);
  overflow-y: auto;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(14, 14, 18, 0.96);
  backdrop-filter: blur(12px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

.sup-dd__li {
  margin: 0;
  padding: 0;
}

.sup-dd__option {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.65rem;
  width: 100%;
  padding: 0.65rem 0.7rem;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: rgba(255, 255, 255, 0.88);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}

.sup-dd__option:hover,
.sup-dd__option:focus-visible {
  background: rgba(255, 255, 255, 0.06);
  outline: none;
}

.sup-dd__option--active {
  background: rgba(255, 255, 255, 0.08);
}

.sup-dd__option-text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.sup-dd__option-title {
  font-weight: 600;
  letter-spacing: -0.01em;
}

.sup-dd__option-sub {
  font-size: 0.75rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.38);
  line-height: 1.35;
}

.sup-dd__tick {
  flex-shrink: 0;
  font-size: 0.85rem;
  color: rgba(120, 220, 160, 0.95);
  padding-top: 0.1rem;
}

.sup-dd-fade-enter-active,
.sup-dd-fade-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.sup-dd-fade-enter-from,
.sup-dd-fade-leave-to {
  opacity: 0;
  transform: translateY(-0.4rem);
}

/* Image upload */
.sup-upload {
  position: relative;
  border-radius: 16px;
  border: 1px dashed rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.02);
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}

.sup-upload--drag {
  border-color: rgba(255, 255, 255, 0.42);
  background: rgba(120, 140, 200, 0.08);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
}

.sup-upload__input {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}

.sup-upload__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: clamp(1.75rem, 4vw, 2.25rem) 1.25rem;
  min-height: 11rem;
  cursor: pointer;
}

.sup-upload__icon {
  width: 3rem;
  height: 3rem;
  margin-bottom: 0.85rem;
  color: rgba(255, 255, 255, 0.35);
}

.sup-upload__icon svg {
  width: 100%;
  height: 100%;
}

.sup-upload__title {
  margin: 0 0 0.35rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
}

.sup-upload__meta {
  margin: 0;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.38);
}

.sup-upload__browse {
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-weight: 600;
  color: rgba(200, 210, 255, 0.92);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.sup-upload__browse:hover {
  color: #fff;
}

.sup-upload__browse:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 3px;
  border-radius: 4px;
}

.sup-upload__panel {
  padding: 0.85rem;
}

.sup-upload__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 0.65rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sup-upload__cell {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.sup-upload__thumb-wrap {
  position: relative;
  aspect-ratio: 1;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.25);
}

.sup-upload__thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.sup-upload__remove {
  position: absolute;
  top: 0.35rem;
  right: 0.35rem;
  width: 1.65rem;
  height: 1.65rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 1.15rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease;
}

.sup-upload__remove:hover {
  background: rgba(220, 80, 80, 0.9);
}

.sup-upload__remove:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.5);
  outline-offset: 2px;
}

.sup-upload__fname {
  font-size: 0.68rem;
  line-height: 1.3;
  color: rgba(255, 255, 255, 0.45);
  word-break: break-word;
}

.sup-upload__fsize {
  font-size: 0.65rem;
  color: rgba(255, 255, 255, 0.28);
  font-variant-numeric: tabular-nums;
}

.sup-upload__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.sup-upload__add-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.82);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.sup-upload__add-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.22);
}

.sup-upload__add-btn:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 2px;
}

.sup-upload__add-icon {
  font-size: 1.1rem;
  font-weight: 500;
  opacity: 0.85;
}

.sup-upload__count {
  font-size: 0.75rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.32);
  font-variant-numeric: tabular-nums;
}

.sup__input,
.sup__textarea {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.45;
  color: #fff;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 0.7rem 0.9rem;
  outline: none;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.sup__textarea {
  resize: vertical;
  min-height: 8rem;
}

.sup__input::placeholder,
.sup__textarea::placeholder {
  color: rgba(255, 255, 255, 0.28);
}

.sup__input:hover,
.sup__textarea:hover {
  border-color: rgba(255, 255, 255, 0.16);
}

.sup__input:focus,
.sup__textarea:focus {
  border-color: rgba(255, 255, 255, 0.26);
  background: rgba(255, 255, 255, 0.06);
}

.sup__turnstile {
  min-height: 68px;
}

.sup__error {
  margin: 0;
  font-size: 0.875rem;
  color: #f87171;
}

.sup__actions {
  padding-top: 0.2rem;
}

.sup__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0 1.4rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.sup__btn--primary {
  color: #0a0a0b;
  background: #fff;
}

.sup__btn--primary:hover:not(:disabled) {
  opacity: 0.92;
}

.sup__btn--primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.sup__btn--primary:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.45);
  outline-offset: 3px;
}

.sup__fineprint {
  margin: 0.25rem 0 0;
  font-size: 0.75rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.28);
}

.sup-topics {
  position: relative;
  z-index: 1;
  padding: clamp(2.5rem, 7vw, 4rem) clamp(1.25rem, 4vw, 2rem);
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.sup-topics__inner {
  max-width: 56rem;
  margin: 0 auto;
}

.sup-topics__heading {
  margin: 0 0 0.5rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.35rem, 3vw, 1.65rem);
  font-weight: 700;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: -0.02em;
}

.sup-topics__lede {
  margin: 0 0 1.75rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.4);
  max-width: 40rem;
}

.sup-topics__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.85rem;
}

.sup-topic-card {
  margin: 0;
  padding: 0;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.02);
  min-height: 4.5rem;
  display: flex;
  align-items: stretch;
  overflow: hidden;
}

.sup-topic-card__plain,
.sup-topic-card__link {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 4.5rem;
  padding: 1.1rem 1.15rem;
  box-sizing: border-box;
}

.sup-topic-card__link {
  text-decoration: none;
  color: inherit;
  transition: background 0.18s ease;
}

.sup-topic-card__link:hover {
  background: rgba(255, 255, 255, 0.04);
}

.sup-topic-card__link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: -2px;
}

.sup-topic-card__title {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.35;
}

.sup-topic-card__link:hover .sup-topic-card__title {
  color: rgba(255, 255, 255, 0.88);
}

.sup-more {
  position: relative;
  z-index: 1;
  padding: clamp(2rem, 6vw, 3.5rem) clamp(1.25rem, 4vw, 2rem) clamp(4rem, 12vw, 6rem);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.sup-more__inner {
  max-width: 56rem;
  margin: 0 auto;
}

.sup-more__heading {
  margin: 0 0 1.25rem;
  font-family: 'Raleway', sans-serif;
  font-size: clamp(1.25rem, 2.8vw, 1.5rem);
  font-weight: 700;
  color: rgba(255, 255, 255, 0.88);
}

.sup-more__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.65rem 1.5rem;
}

.sup-more__item {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.42);
  padding: 0.35rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

@media (prefers-reduced-motion: reduce) {
  .sup__back,
  .sup__btn,
  .sup__input,
  .sup__textarea,
  .sup-dd__trigger,
  .sup-dd__option,
  .sup-dd__chev,
  .sup-dd-fade-enter-active,
  .sup-dd-fade-leave-active,
  .sup-upload {
    transition: none;
  }
}
</style>
