# Renderer Writing Rules

Use these rules when converting a plain HTML template into a ModelWeb `site-engine` renderer.

## Goal

Given a plain HTML layout, produce a renderer file that:
- accepts `RenderInput`
- maps ModelWeb data into the page
- keeps all document-level wrapper logic in reusable shell helpers
- returns one `index.html`

## Non-negotiable split

### Put into shared shell
- `escapeHtml()`
- full document wrapper: `<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`
- SEO/meta generation
- preview expiry meta/banner/script
- generic booking submit script generator
- final `Buffer.from(html, 'utf-8')` return contract

### Keep in the specific renderer
- extracting values from `input.config`
- selecting hero image and gallery items from `mediaManifest`
- computing template-specific strings
- body markup for sections/components
- theme-specific CSS
- unique external dependencies for this theme

## Required renderer workflow

1. Import the site-engine types.
2. Import shared shell helpers.
3. Read `const c = input.config`.
4. Build a small view-model only from allowed data.
5. Create `bodyHtml` from the template's actual content.
6. Pass `title`, `description`, `headExtras`, `css`, `bodyHtml`, and scripts into the shell builder.
7. Return `index.html`.

## Data mapping rules

Use these conventions:
- Hero image:
  - `const hero = c.heroImageId ? input.mediaManifest[c.heroImageId] : null;`
  - `const heroUrl = hero?.url ?? '';`
- Gallery:
  - use `input.galleryIdsInOrder`
  - map through `input.mediaManifest`
  - filter falsy entries
- Optional fields:
  - always default to empty string, empty array, or boolean-safe fallback
- Public-only output:
  - renderer must only embed URLs already present in `mediaManifest`

## Escaping rules

Any text interpolated into HTML attributes or text nodes must be escaped.
Do not inline raw user content.

Always escape:
- names
- descriptions
- bio
- emails
- phones
- URLs inserted into attributes
- SEO/meta values
- social platform labels

## SEO rules

Title precedence:
- `c.seoTitle`
- fallback to display name plus template suffix if needed

Description precedence:
- `c.seoDescription`
- fallback to `c.bio`
- else empty string

Optional tags:
- keywords only when present
- OG tags only when at least one OG field exists
- custom extra meta from `c.seoExtraMeta`

## Preview mode rules

If `input.previewExpiresAt` exists:
- emit `<meta name="modelweb-preview-expires-at" ...>`
- render preview banner at top of body
- include timer script
- when expired, replace body with a simple expiration message

If `input.previewExpiresAt` is absent:
- do not emit preview markup or script

## Booking rules

If template supports booking and `shareToken` exists:
- render booking form markup in `bodyHtml`
- generate submit script through shared helper
- endpoint must be `/api/r/${shareToken}`
- send JSON
- optionally attach `captchaToken` when Turnstile is enabled

If no booking support:
- do not include booking script

## HTML conversion rules for AI

When AI receives raw HTML:
- keep only the inner content structure as `bodyHtml`
- move page-level `<html>`, `<head>`, meta, and closing tags into shell helpers
- move global scripts not tied to content into shared helpers where possible
- keep template-only JS beside the renderer only if it is visual behavior specific to that template

## Output shape

Preferred final shape:

```ts
export async function renderTemplate(input: RenderInput): Promise<RenderResult> {
  const c = input.config;
  const hero = c.heroImageId ? input.mediaManifest[c.heroImageId] : null;
  const heroUrl = hero?.url ?? '';

  const bodyHtml = `...template markup only...`;

  const html = renderDocument({
    title: c.seoTitle || c.displayName || 'Site',
    description: c.seoDescription || c.bio || '',
    keywords: c.seoKeywords || '',
    ogTitle: c.seoOgTitle || '',
    ogDescription: c.seoOgDescription || '',
    extraMeta: c.seoExtraMeta || [],
    previewExpiresAt: input.previewExpiresAt || '',
    headExtras: `...fonts or libs...`,
    css: `...template CSS...`,
    bodyHtml,
    scripts: [],
  });

  return renderIndexHtml(html);
}
```

## Quality bar

A renderer is correct only if:
- template content is isolated from the shell
- no repeated preview script logic is copied inline
- no repeated SEO/meta assembly is copied inline
- interpolation is escaped everywhere
- optional sections are guarded properly
- output still matches the existing `site-engine` renderer contract
