import type { RenderInput, RenderResult } from '../../modelweb/site-engine/src/rendering/types';
import {
  escapeHtml,
  renderBookingScript,
  renderDocument,
  renderIndexHtml,
} from './renderer-shell';

export async function renderTemplate(input: RenderInput): Promise<RenderResult> {
  const c = input.config;
  const hero = c.heroImageId ? input.mediaManifest[c.heroImageId] : null;
  const heroUrl = hero?.url ?? '';
  const galleryItems = (input.galleryIdsInOrder || [])
    .map((id) => input.mediaManifest[id])
    .filter(Boolean) as Array<{ url: string }>;
  const shareToken = input.shareToken ?? '';
  const turnstileSiteKey = input.turnstileSiteKey ?? '';
  const previewExpiresAt = input.previewExpiresAt ?? '';
  const displayName = c.displayName || 'Your Name';
  const bio = c.bio || '';
  const locationStr = c.showLocation && c.location
    ? [c.location.city, c.location.country].filter(Boolean).join(', ')
    : '';

  const bodyHtml = `
  <main class="page-shell">
    <section class="hero-section">
      ${heroUrl ? `<img class="hero-image" src="${escapeHtml(heroUrl)}" alt="${escapeHtml(displayName)}" />` : ''}
      <div class="hero-copy">
        <p class="eyebrow">Portfolio</p>
        <h1>${escapeHtml(displayName)}</h1>
        ${locationStr ? `<p class="location">${escapeHtml(locationStr)}</p>` : ''}
        ${bio ? `<div class="bio">${escapeHtml(bio).replace(/\n/g, '<br/>')}</div>` : ''}
      </div>
    </section>

    ${galleryItems.length ? `
    <section class="gallery-section">
      ${galleryItems.map((item) => `<img src="${escapeHtml(item.url)}" alt="" loading="lazy" />`).join('')}
    </section>` : ''}

    ${c.enableBooking && shareToken ? `
    <section class="booking-section">
      <form id="booking-form">
        <input type="text" name="clientName" placeholder="Name" required />
        <input type="email" name="clientEmail" placeholder="Email" required />
        <input type="date" name="date" required />
        <input type="time" name="time" />
        ${turnstileSiteKey ? `<div class="cf-turnstile" data-sitekey="${escapeHtml(turnstileSiteKey)}"></div><script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>` : ''}
        <button type="submit">Request booking</button>
      </form>
    </section>` : ''}
  </main>`;

  const scripts: string[] = [];

  if (c.enableBooking && shareToken) {
    scripts.push(
      renderBookingScript({
        formId: 'booking-form',
        captchaSiteKey: turnstileSiteKey,
        endpointToken: shareToken,
        successHtml: '<p>Request sent. We will be in touch.</p>',
        bodyExpression: `({
          clientName: form.clientName.value,
          clientEmail: form.clientEmail.value,
          date: form.date.value,
          time: form.time.value || null
        })`,
      })
    );
  }

  const html = renderDocument({
    title: c.seoTitle || displayName || 'Site',
    description: c.seoDescription || bio,
    keywords: c.seoKeywords || '',
    ogTitle: c.seoOgTitle || '',
    ogDescription: c.seoOgDescription || '',
    extraMeta: c.seoExtraMeta || [],
    previewExpiresAt,
    headExtras: '',
    css: `
      :root {
        --bg: #ffffff;
        --text: #111827;
        --accent: ${escapeHtml(c.accentColor || '#111827')};
      }

      * { box-sizing: border-box; }

      body {
        margin: 0;
        font-family: system-ui, sans-serif;
        background: var(--bg);
        color: var(--text);
      }

      .page-shell {
        max-width: 1100px;
        margin: 0 auto;
        padding: 32px 20px 80px;
      }

      .hero-section {
        display: grid;
        gap: 24px;
      }

      .hero-image {
        width: 100%;
        max-height: 520px;
        object-fit: cover;
      }

      .eyebrow {
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--accent);
      }

      .bio {
        white-space: normal;
        line-height: 1.6;
      }

      .gallery-section {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
        margin-top: 32px;
      }

      .gallery-section img {
        width: 100%;
        aspect-ratio: 3 / 4;
        object-fit: cover;
      }

      .booking-section {
        margin-top: 40px;
      }

      .booking-section form {
        display: grid;
        gap: 12px;
        max-width: 420px;
      }
    `,
    bodyHtml,
    scripts,
  });

  return renderIndexHtml(html);
}
