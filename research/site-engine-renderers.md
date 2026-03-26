# Site Engine Renderer Analysis

Source files reviewed:
- `/Users/romanmelnyk/www/work/modelweb/site-engine/src/rendering/simple-renderer.ts`
- `/Users/romanmelnyk/www/work/modelweb/site-engine/src/rendering/story-renderer.ts`
- `/Users/romanmelnyk/www/work/modelweb/site-engine/src/rendering/will-renderer.ts`
- `/Users/romanmelnyk/www/work/modelweb/site-engine/src/rendering/style-renderer.ts`

## What repeats across renderers

All renderers follow the same high-level shape:

1. Read `input.config` and public media from `input.mediaManifest`.
2. Derive a small view-model:
   - `heroUrl`
   - `galleryItems`
   - `shareToken`
   - `turnstileSiteKey`
   - `previewExpiresAt`
   - theme/accent/display strings
3. Build one large `html` string with:
   - `<!DOCTYPE html>`
   - `<html lang="en">`
   - `<head>`
   - SEO/meta tags
   - optional preview expiry `<meta>`
   - external fonts/libs if needed
   - inline `<style>`
   - `<body>`
   - optional preview banner and timer script
   - template-specific content markup
   - optional booking form script
   - closing tags
4. Return a single file:
   - `index.html`

## What should be considered "shell" instead of template-specific HTML

This is the wrapper that should be extracted and reused:

### 1. Boilerplate document structure
- `<!DOCTYPE html>`
- opening and closing `<html>`, `<head>`, `<body>`
- charset and viewport

### 2. SEO/meta assembly
Shared logic exists in every renderer:
- `<title>`
- description meta
- optional keywords meta
- optional OG title/description
- optional custom meta array from `seoExtraMeta`
- optional preview expiry meta: `modelweb-preview-expires-at`

### 3. Common escaping
Each renderer duplicates the same `escapeHtml()` helper.

### 4. Preview mode wrapper
Repeated in `simple`, `story`, and `style`, with only tiny text differences:
- sticky orange banner at top
- countdown timer element
- script that reads `meta[name="modelweb-preview-expires-at"]`
- expired-state body replacement

This should be generated from one shared helper.

### 5. Booking submission behavior
The exact form fields differ, but the transport pattern is the same:
- prevent default submit
- collect form values
- optional Cloudflare Turnstile token
- POST to `/api/r/${shareToken}`
- success/failure UI handling

This should be a reusable helper script fed by config:
- form id
- field mapping
- success html/text
- captcha enabled flag

### 6. Return contract
Every renderer returns:

```ts
return {
  files: [{ path: 'index.html', content: Buffer.from(html, 'utf-8') }],
};
```

That part is also shell, not theme logic.

## What remains template-specific

This should stay inside each renderer implementation:
- body content markup for the chosen layout
- page-specific CSS rules
- external dependencies unique to the template
  - Google Fonts
  - Bootstrap
  - lightbox/gallery behavior
  - animations
- per-template field mapping from `config`
- special sections like measurements, nav, contact strip, chips, hero variants

## Practical split

For future renderer generation, the clean split is:

- `renderer-shell.ts`
  - escaping
  - meta generation
  - preview banner markup
  - preview timer script
  - booking submit script factory
  - final document assembly
- `template renderer`
  - derive view-model from `RenderInput`
  - provide `headExtras`, `css`, `bodyHtml`, and optional `scripts`
  - call shell builder

## Minimal renderer lifecycle for AI

1. Receive plain HTML layout or section structure.
2. Identify placeholders that should come from `RenderInput`.
3. Map raw HTML into `bodyHtml` only.
4. Move all document-level concerns into shared shell helpers.
5. Keep renderer return shape compatible with `site-engine`.

## Rule of thumb

If a piece is about document framing, SEO, preview mode, posting booking requests, or returning `index.html`, it belongs in the shared wrapper.
If a piece is about visual layout and section markup, it belongs in the specific renderer.
