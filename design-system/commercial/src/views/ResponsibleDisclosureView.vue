<template>
  <div class="sec-page" :class="{ 'sec-page--light': legalTheme === 'light' }">
    <div class="sec-page__ambient" aria-hidden="true" />

    <article class="sec-page__shell">
      <header class="sec-page__header">
        <div class="sec-page__toolbar">
          <router-link to="/" class="sec-page__back">← Home</router-link>
          <LegalPageThemeToggle :theme="legalTheme" @toggle="toggleLegalTheme" />
        </div>
        <p class="sec-page__eyebrow">Security</p>
        <h1 class="sec-page__title">Responsible disclosure</h1>
        <div class="sec-page__intro">
          <p class="sec-page__lead">
            If you believe you have found a security vulnerability in services we operate, this page authorises
            good-faith research within defined boundaries, explains how to report findings, and sets out what you can
            expect from us in return.
          </p>
          <div class="sec-page__header-actions">
            <LegalPdfDownloadButton
              document-title="Responsible disclosure"
              :get-body-el="() => $refs.disclosureBody || null"
            />
          </div>
        </div>
      </header>

      <div ref="disclosureBody" class="sec-page__body">
        <section class="sec-block" aria-labelledby="sec-purpose-heading">
          <h2 id="sec-purpose-heading" class="sec-block__title">Purpose of this programme</h2>
          <p class="sec-block__text">
            This programme exists to give security researchers and customers a clear channel to report suspected
            vulnerabilities. Coordinated disclosure helps us remediate issues, validate reports fairly, and protect
            everyone who relies on Delora.
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-scope-heading">
          <h2 id="sec-scope-heading" class="sec-block__title">Scope</h2>
          <p class="sec-block__text">
            Reports must relate to technical security weaknesses in Delora-owned websites, applications, APIs, and
            infrastructure that we operate for the service — for example authentication flaws, authorisation bypasses,
            injection issues, or misconfigurations that could materially affect confidentiality, integrity, or
            availability.
          </p>
          <p class="sec-block__text">
            <strong>Typically out of scope</strong> include: spam or social engineering against individuals; purely
            cosmetic issues; theoretical problems without a plausible exploit path; issues in third-party services except
            where a flaw in our integration demonstrably exposes Delora users to harm. If you are unsure, send a short
            description and we will triage it.
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-auth-heading">
          <h2 id="sec-auth-heading" class="sec-block__title">Authorisation</h2>
          <p class="sec-block__text">
            <strong>Delora authorises you</strong> to perform non-destructive security testing against in-scope systems
            <strong>only</strong> for the purpose of discovering vulnerabilities and reporting them to us under this
            programme, and <strong>only</strong> in accordance with the <strong>Testing boundaries</strong> and
            <strong>Account rules</strong> below.
          </p>
          <p class="sec-block__text">
            This authorisation does <strong>not</strong> extend to systems we do not operate, to other users’ accounts
            or data without permission, or to activity that violates applicable law. Testing outside these rules is
            <strong>not</strong> authorised unless we confirm otherwise in writing.
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-safe-heading">
          <h2 id="sec-safe-heading" class="sec-block__title">Safe harbour</h2>
          <p class="sec-block__text">
            If you comply with this programme in good faith and with applicable law, <strong>Delora will not</strong>
            initiate civil or criminal legal action against you, and <strong>will not</strong> refer you to law
            enforcement <strong>solely</strong> for security research activity that falls within this authorisation.
          </p>
          <p class="sec-block__text">
            This assurance <strong>does not apply</strong> if we reasonably believe you have: acted outside this
            programme’s scope or contrary to these rules; accessed accounts or data you were not permitted to access;
            engaged in extortion, harassment, or malicious conduct; caused harm to users, data, or service availability
            beyond what is <strong>minimally necessary</strong> to demonstrate a vulnerability; or where we are
            <strong>required by law</strong> to report, preserve evidence, or cooperate with authorities. Nothing here
            limits mandatory reporting obligations (including in respect of child sexual abuse material or other
            serious unlawful content). Nothing here waives our rights where conduct is unlawful or in bad faith.
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-boundaries-heading">
          <h2 id="sec-boundaries-heading" class="sec-block__title">Testing boundaries</h2>
          <p class="sec-block__text">
            You <strong>must</strong> avoid degrading or interrupting the service for others. The following applies in
            addition to applicable law.
          </p>
          <ul class="sec-list">
            <li>
              <strong>Permitted without prior approval</strong> (in-scope only): manual testing; use of your own test
              accounts; <strong>low-intensity</strong> automated checks (for example a small number of requests per
              second) that do not materially affect availability; <strong>fuzzing</strong> of inputs you send to
              endpoints or accounts you control; <strong>rate-limit</strong> experiments at volumes that do not
              materially degrade latency or availability for other users.
            </li>
            <li>
              <strong>Contact us first</strong> before: high-volume or distributed scanning; sustained load or stress
              tests; fuzzing at rates that could impair production; anything that could reasonably be mistaken for
              denial-of-service; testing that touches large amounts of personal data.
            </li>
            <li>
              <strong>Prohibited</strong>: denial-of-service attacks (including resource exhaustion intended to make the
              service unavailable); social engineering of our staff or users (except as strictly necessary to
              demonstrate a configuration issue, with our prior agreement); physical attacks; payment or billing fraud
              against real users; cryptocurrency mining; scraping or exfiltrating personal data beyond the minimum
              needed to demonstrate a flaw; modifying or deleting others’ data without authorisation.
            </li>
          </ul>
        </section>

        <section class="sec-block" aria-labelledby="sec-accounts-heading">
          <h2 id="sec-accounts-heading" class="sec-block__title">Account rules</h2>
          <p class="sec-block__text">
            You <strong>may</strong> create and use <strong>test accounts</strong> you register for this research,
            using contact details you control. You <strong>must not</strong> use another person’s credentials, obtain
            access by password guessing or credential stuffing, use compromised accounts, or access another user’s data
            without their explicit consent (except where a vulnerability demonstration strictly requires it and you
            minimise impact — then report immediately).
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-report-heading">
          <h2 id="sec-report-heading" class="sec-block__title">How to report</h2>
          <p class="sec-block__text">
            Send reports to
            <a class="sec-inline-link" :href="securityMailto">{{ securityEmail }}</a
            >. Use a clear subject line (for example “Security report — [short summary]”). Include:
          </p>
          <ul class="sec-list">
            <li>A concise description of the issue and its potential impact.</li>
            <li>Steps to reproduce, with URLs, endpoints, or identifiers as appropriate.</li>
            <li>
              Your assessment of severity using the <strong>Severity levels</strong> below (we will perform our own
              review).
            </li>
            <li>Whether you wish to be credited by name or handle in any public acknowledgement (optional).</li>
          </ul>
          <p class="sec-block__text">
            For account or billing questions, use
            <router-link to="/support" class="sec-inline-link">Support</router-link>
            — that queue is separate from security triage.
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-operator-heading">
          <h2 id="sec-operator-heading" class="sec-block__title">Who operates the Services</h2>
          <p class="sec-block__text">
            <strong>DELORA DIGITAL LTD</strong> (company number 17157555), registered office
            <strong>37 Caledonian Wharf, London, England, E14 3EN</strong>, United Kingdom. For general support:
            <a class="sec-inline-link" href="mailto:help@delora-digital.com">help@delora-digital.com</a>
            and
            <a class="sec-inline-link" href="mailto:support@delora-digital.com">support@delora-digital.com</a>.
            For contractual and legal matters:
            <a class="sec-inline-link" href="mailto:legal@delora-digital.com">legal@delora-digital.com</a>.
            Contact details are also in our
            <router-link to="/legal/terms" class="sec-inline-link">Terms of Service</router-link>
            (Section 2).
          </p>
        </section>

        <section class="sec-block" aria-labelledby="sec-severity-heading">
          <h2 id="sec-severity-heading" class="sec-block__title">Severity levels</h2>
          <p class="sec-block__text">
            We use the following labels for triage. They are indicative; we may assign a different level after review.
          </p>
          <ul class="sec-list sec-list--compact">
            <li><strong>Critical</strong> — Remote code execution; unauthenticated access to large volumes of user data;
              complete authentication bypass for the product; or equivalent widespread compromise.</li>
            <li><strong>High</strong> — Privilege escalation; authenticated access to significant data outside intended
              scope; serious authorisation flaws affecting many users.</li>
            <li><strong>Medium</strong> — Limited data exposure; partial bypass; issue requiring specific conditions or
              user interaction.</li>
            <li><strong>Low</strong> — Minor information disclosure; hard-to-exploit weakness; defence-in-depth
              improvement with limited practical impact.</li>
          </ul>
        </section>

        <section class="sec-block" aria-labelledby="sec-encrypted-heading">
          <h2 id="sec-encrypted-heading" class="sec-block__title">Encrypted reports</h2>
          <p class="sec-block__text">
            Email may not be suitable for highly sensitive attachments. When published, our PGP public key will appear
            below; you may encrypt messages or files to that key. Until a key is listed, send a brief unencrypted notice
            and ask for a secure channel, or limit detail to what is necessary to establish contact.
          </p>
          <pre class="sec-pgp" aria-label="PGP public key placeholder">-----BEGIN PGP PUBLIC KEY BLOCK-----
[Publish PGP public key or fingerprint here before production]
-----END PGP PUBLIC KEY BLOCK-----</pre>
        </section>

        <section class="sec-block" aria-labelledby="sec-rules-heading">
          <h2 id="sec-rules-heading" class="sec-block__title">Rules you must follow</h2>
          <ul class="sec-list">
            <li>
              <strong>Confidentiality.</strong> Do not publicly disclose vulnerability details (including on social
              media, blogs, or to the press) until we have had a reasonable opportunity to address the issue and you
              coordinate timing with us. Premature public disclosure can put users at risk.
            </li>
            <li>
              <strong>Lawful research.</strong> Stay within this programme’s authorisation and testing boundaries. Do
              not access, download, or retain personal data beyond what is minimally necessary to demonstrate the issue.
            </li>
            <li>
              <strong>Data minimisation.</strong> If research inadvertently exposes personal data, stop collecting
              further data, document what you observed, report it to us promptly, and securely delete copies from your
              systems once we have acknowledged receipt unless we ask you to retain something for a specific
              investigation.
            </li>
            <li>
              <strong>Coordinated disclosure.</strong> Allow time for investigation and remediation before any public
              disclosure you may plan. We may coordinate timing with you when you engage in good faith.
            </li>
          </ul>
        </section>

        <section class="sec-block" aria-labelledby="sec-response-heading">
          <h2 id="sec-response-heading" class="sec-block__title">Our response and timelines</h2>
          <p class="sec-block__text">
            <strong>Acknowledgement.</strong> We will send an initial acknowledgement within <strong>72 hours</strong> of
            receiving a report at a valid address (we aim for <strong>24 hours</strong> on business days).
          </p>
          <p class="sec-block__text">
            <strong>Initial triage.</strong> We will complete <strong>initial triage</strong> (severity assignment and
            internal routing) within <strong>7 calendar days</strong> of acknowledgement, except where we notify you of
            a short delay (for example public holidays or a surge in reports).
          </p>
          <p class="sec-block__text">
            Remediation timelines depend on complexity, severity, and engineering schedules. We may ask follow-up
            questions or request a retest after a fix. We do not operate a public bug bounty or guaranteed cash rewards;
            we may, at our discretion, express appreciation for particularly valuable reports without creating an
            obligation for future reports.
          </p>
        </section>

        <section class="sec-block sec-block--faq" aria-labelledby="sec-faq-heading">
          <h2 id="sec-faq-heading" class="sec-block__title">Frequently asked questions</h2>

          <details class="sec-faq__item">
            <summary class="sec-faq__summary">Will I receive a reward?</summary>
            <p class="sec-faq__answer">
              We do not guarantee monetary rewards. We review each report on its merits and may acknowledge valuable
              contributions at our discretion. The primary goal of this programme is safer products for everyone.
            </p>
          </details>

          <details class="sec-faq__item">
            <summary class="sec-faq__summary">How quickly will you respond?</summary>
            <p class="sec-faq__answer">
              We target acknowledgement within 72 hours (often sooner) and initial triage within 7 calendar days of
              acknowledgement. Fixes depend on severity and complexity.
            </p>
          </details>

          <details class="sec-faq__item">
            <summary class="sec-faq__summary">Can I publish my findings after you fix the issue?</summary>
            <p class="sec-faq__answer">
              Coordinate with us before public disclosure so users remain protected and any write-up is accurate. We
              welcome responsible publication that helps the wider community once mitigations are in place.
            </p>
          </details>

          <details class="sec-faq__item">
            <summary class="sec-faq__summary">What if I accidentally access someone else’s data?</summary>
            <p class="sec-faq__answer">
              Stop immediately, do not exfiltrate or store more than necessary to document the flaw, report it to us
              straight away, and delete local copies after we confirm receipt unless we request otherwise for
              investigation purposes.
            </p>
          </details>

          <details class="sec-faq__item">
            <summary class="sec-faq__summary">Does this policy authorise scanning and testing?</summary>
            <p class="sec-faq__answer">
              Yes — within the scope and testing boundaries on this page. Testing outside those rules is not authorised
              unless we agree in writing. If you are unsure, contact us before expanding the scope of research.
            </p>
          </details>

          <details class="sec-faq__item">
            <summary class="sec-faq__summary">Where can I read how you handle personal data?</summary>
            <p class="sec-faq__answer">
              Our privacy practices are set out in our
              <router-link to="/legal/privacy" class="sec-inline-link">Privacy notice</router-link>, linked from the
              <strong>Legal</strong> section in the site footer. This page deals specifically with how to report security
              vulnerabilities.
            </p>
          </details>
        </section>

        <p class="sec-footnote">
          <strong>Last updated:</strong> 18 April 2026. This document may be updated from time to time. The version on
          this page is the one that applies when you make a report. Align with counsel before relying on safe harbour
          or authorisation in your jurisdiction.
        </p>
      </div>
    </article>
  </div>
</template>

<script>
import LegalPdfDownloadButton from '../components/legal/LegalPdfDownloadButton.vue';
import LegalPageThemeToggle from '../components/legal/LegalPageThemeToggle.vue';
import {
  applyLegalReadingLightMode,
  readLegalPageTheme,
  writeLegalPageTheme,
} from '../utils/legalPageTheme.js';

export default {
  name: 'ResponsibleDisclosureView',
  components: { LegalPdfDownloadButton, LegalPageThemeToggle },
  data() {
    return {
      securityEmail: 'security@delora-digital.com',
      legalTheme: 'dark',
    };
  },
  computed: {
    securityMailto() {
      return `mailto:${this.securityEmail}?subject=${encodeURIComponent('Delora — security report')}`;
    },
  },
  mounted() {
    this.legalTheme = readLegalPageTheme();
  },
  methods: {
    toggleLegalTheme() {
      this.legalTheme = this.legalTheme === 'dark' ? 'light' : 'dark';
      writeLegalPageTheme(this.legalTheme);
      applyLegalReadingLightMode(this.legalTheme === 'light');
    },
  },
};
</script>

<style scoped>
.sec-page {
  position: relative;
  min-height: calc(100vh - 0px);
  padding: clamp(5.5rem, 12vw, 7rem) clamp(1.25rem, 4vw, 2rem) clamp(3rem, 8vw, 5rem);
  box-sizing: border-box;
}

.sec-page__ambient {
  pointer-events: none;
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 45% at 50% -15%, rgba(120, 120, 140, 0.12), transparent 55%),
    #030304;
  z-index: 0;
}

.sec-page__shell {
  position: relative;
  z-index: 1;
  max-width: 42rem;
  margin: 0 auto;
}

.sec-page__header {
  margin-bottom: clamp(2rem, 5vw, 2.5rem);
}

.sec-page__toolbar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.sec-page__back {
  display: inline-block;
  margin-bottom: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.2s ease;
}

.sec-page__back:hover {
  color: rgba(255, 255, 255, 0.85);
}

.sec-page__back:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 4px;
  border-radius: 4px;
}

.sec-page__eyebrow {
  margin: 0 0 0.65rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.38);
}

.sec-page__title {
  margin: 0 0 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(1.65rem, 4.5vw, 2.05rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #fff;
}

.sec-page__intro {
  padding-bottom: 1.75rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sec-page__lead {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.5);
}

.sec-page__header-actions {
  margin-top: 1.15rem;
}

.sec-page__body {
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 4vw, 2.25rem);
}

.sec-block__title {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 1.0625rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: rgba(255, 255, 255, 0.95);
}

.sec-block__text {
  margin: 0 0 0.85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.sec-block__text:last-child {
  margin-bottom: 0;
}

.sec-list {
  margin: 0.35rem 0 0;
  padding: 0 0 0 1.15rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.48);
}

.sec-list--compact li {
  margin-bottom: 0.65rem;
}

.sec-list li {
  margin-bottom: 0.55rem;
}

.sec-list li:last-child {
  margin-bottom: 0;
}

.sec-list strong {
  font-weight: 600;
  color: rgba(255, 255, 255, 0.62);
}

.sec-pgp {
  margin: 0.75rem 0 0;
  padding: 0.85rem 1rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.35);
  font-family: ui-monospace, 'Cascadia Code', 'Segoe UI Mono', monospace;
  font-size: 0.75rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.45);
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

.sec-inline-link {
  color: rgba(255, 255, 255, 0.72);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.2s ease;
}

.sec-inline-link:hover {
  color: #fff;
}

.sec-inline-link:focus-visible {
  outline: 2px solid rgba(255, 255, 255, 0.35);
  outline-offset: 3px;
  border-radius: 4px;
}

.sec-block--faq .sec-block__title {
  margin-bottom: 1.1rem;
}

.sec-faq__item {
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  margin-bottom: 0.65rem;
  overflow: hidden;
}

.sec-faq__item:last-child {
  margin-bottom: 0;
}

.sec-faq__summary {
  list-style: none;
  cursor: pointer;
  padding: 0.85rem 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.78);
  position: relative;
  padding-right: 2.25rem;
}

.sec-faq__summary::-webkit-details-marker {
  display: none;
}

.sec-faq__summary::after {
  content: '';
  position: absolute;
  right: 1rem;
  top: 50%;
  width: 0.5rem;
  height: 0.5rem;
  border-right: 1.5px solid rgba(255, 255, 255, 0.35);
  border-bottom: 1.5px solid rgba(255, 255, 255, 0.35);
  transform: translateY(-60%) rotate(45deg);
  transition: transform 0.2s ease;
}

.sec-faq__item[open] .sec-faq__summary::after {
  transform: translateY(-20%) rotate(-135deg);
}

.sec-faq__answer {
  margin: 0;
  padding: 0 1rem 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  line-height: 1.62;
  color: rgba(255, 255, 255, 0.42);
}

.sec-footnote {
  margin: 0;
  padding-top: 0.5rem;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.28);
}

@media (prefers-reduced-motion: reduce) {
  .sec-page__back,
  .sec-inline-link,
  .sec-faq__summary::after {
    transition: none;
  }
}
</style>

<style>
/* Light theme (shared storage key with SupportArticleLayout legal pages) */
.sec-page--light .sec-page__ambient {
  background:
    radial-gradient(ellipse 70% 45% at 50% -15%, rgba(60, 80, 140, 0.08), transparent 55%),
    #f4f4f6;
}

.sec-page--light .sec-page__back {
  color: rgba(0, 0, 0, 0.45);
}

.sec-page--light .sec-page__back:hover {
  color: rgba(0, 0, 0, 0.82);
}

.sec-page--light .sec-page__back:focus-visible {
  outline-color: rgba(0, 0, 0, 0.35);
}

.sec-page--light .sec-page__eyebrow {
  color: rgba(0, 0, 0, 0.42);
}

.sec-page--light .sec-page__title {
  color: #111;
}

.sec-page--light .sec-page__intro {
  border-bottom-color: rgba(0, 0, 0, 0.1);
}

.sec-page--light .sec-page__lead {
  color: rgba(0, 0, 0, 0.58);
}

.sec-page--light .sec-block__title {
  color: rgba(0, 0, 0, 0.92);
}

.sec-page--light .sec-block__text {
  color: rgba(0, 0, 0, 0.62);
}

.sec-page--light .sec-list {
  color: rgba(0, 0, 0, 0.62);
}

.sec-page--light .sec-list strong {
  color: rgba(0, 0, 0, 0.78);
}

.sec-page--light .sec-block__text strong,
.sec-page--light .sec-block__text b,
.sec-page--light .sec-faq__answer strong,
.sec-page--light .sec-footnote strong {
  color: rgba(0, 0, 0, 0.82);
}

.sec-page--light .sec-pgp {
  border-color: rgba(0, 0, 0, 0.12);
  background: rgba(0, 0, 0, 0.04);
  color: rgba(0, 0, 0, 0.65);
}

.sec-page--light .sec-inline-link {
  color: rgba(0, 0, 0, 0.68);
}

.sec-page--light .sec-inline-link:hover {
  color: #000;
}

.sec-page--light .sec-inline-link:focus-visible {
  outline-color: rgba(0, 0, 0, 0.35);
}

.sec-page--light .sec-faq__item {
  border-color: rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.02);
}

.sec-page--light .sec-faq__summary {
  color: rgba(0, 0, 0, 0.78);
}

.sec-page--light .sec-faq__summary::after {
  border-right-color: rgba(0, 0, 0, 0.35);
  border-bottom-color: rgba(0, 0, 0, 0.35);
}

.sec-page--light .sec-faq__answer {
  color: rgba(0, 0, 0, 0.58);
}

.sec-page--light .sec-footnote {
  color: rgba(0, 0, 0, 0.45);
}

</style>
