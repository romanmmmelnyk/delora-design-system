<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Browsers &amp; performance"
    lead="Delora’s dashboard and marketing site work best in an up-to-date browser. Heavy features (gallery, PDF export, video) rely on modern graphics and storage APIs — older environments may feel slower or fail in edge cases."
  >
    <section class="sup-art-block" aria-labelledby="bp-rec-heading">
      <h2 id="bp-rec-heading" class="sup-art-block__title">What we recommend</h2>
      <ul class="sup-art-list">
        <li>
          <strong>Current versions</strong> of Chrome, Firefox, Safari, or Edge on a supported desktop or mobile OS.
        </li>
        <li>
          <strong>Stable network</strong> for uploads and large galleries — intermittent Wi‑Fi can look like “failed
          saves” when requests time out.
        </li>
        <li>
          <strong>Enough free disk / memory</strong> on your device for big image sets and in-browser PDF generation.
        </li>
      </ul>
    </section>

    <section class="sup-art-block" aria-labelledby="bp-issues-heading">
      <h2 id="bp-issues-heading" class="sup-art-block__title">If something feels broken</h2>
      <ul class="sup-art-list">
        <li>
          <strong>Hard refresh</strong> the page or sign out and back in — stale cached scripts occasionally cause odd
          UI after a release.
        </li>
        <li>
          <strong>Try another browser</strong> (or an incognito/private window) to rule out extensions that block
          cookies, scripts, or storage.
        </li>
        <li>
          <strong>Disable ad blockers or strict privacy extensions</strong> for the Delora domain if uploads or
          checkout fail silently.
        </li>
        <li>
          On <strong>mobile Safari</strong>, ensure iOS is reasonably current; very old versions lack APIs we rely on
          for some flows.
        </li>
      </ul>
    </section>

    <section class="sup-art-block" aria-labelledby="bp-perf-heading">
      <h2 id="bp-perf-heading" class="sup-art-block__title">Slowness vs bugs</h2>
      <p class="sup-art-block__text">
        Large galleries and PDF export are intentionally heavy: we process images in the browser to keep control of
        your files. If the UI is slow but eventually completes, that may be expected on older hardware. If it
        <strong>never</strong> finishes, spins forever, or shows a blank screen, treat it as a bug.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="bp-help-heading">
      <h2 id="bp-help-heading" class="sup-art-block__title">Report a technical issue</h2>
      <p class="sup-art-block__text">
        Use
        <router-link to="/support?reason=technical_bug" class="sup-art-inline">Support → Bug or technical issue</router-link>
        and include: what you clicked, the page URL, <strong>browser name and version</strong>, device (phone /
        desktop), and whether it happens in a clean browser profile. Screenshots help.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportBrowsersPerformanceView',
  components: { SupportArticleLayout },
};
</script>
