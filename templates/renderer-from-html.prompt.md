# Prompt Template: Plain HTML -> ModelWeb Renderer

Use this prompt when asking any AI to generate a new renderer from a simple HTML template.

## Prompt

You are converting a plain HTML website template into a ModelWeb `site-engine` renderer.

Requirements:
- The renderer must export `async function renderX(input: RenderInput): Promise<RenderResult>`.
- The renderer must keep only template-specific markup inside `bodyHtml`.
- All document wrapper logic must use shared helpers from `renderer-shell.ts`.
- Do not duplicate `escapeHtml`, SEO/meta assembly, preview banner logic, preview timer script, or final `index.html` return boilerplate.
- Use only data from `input.config`, `input.mediaManifest`, `input.galleryIdsInOrder`, `input.shareToken`, `input.turnstileSiteKey`, and `input.previewExpiresAt`.
- Escape every interpolated value.
- Only use image URLs from `mediaManifest`.
- Guard optional sections like socials, booking, gallery, location, email, and phone.

Implementation steps:
1. Build a small view-model from `input`.
2. Convert the provided raw template into `bodyHtml` only.
3. Put global CSS into the `css` string.
4. Put template-only external dependencies into `headExtras`.
5. Add optional scripts only for behavior unique to this template.
6. Use `renderDocument(...)` and `renderIndexHtml(...)` from `renderer-shell.ts`.

Output format:
- Return one complete TypeScript renderer file.
- Do not output explanations.
- Do not include Markdown fences.

Shared helper to import:
- `escapeHtml`
- `renderDocument`
- `renderIndexHtml`
- `renderBookingScript` when the template includes a booking form

## Input HTML

Paste the raw HTML template here.

## Expected result style

- Similar contract to existing `simple-renderer`, `story-renderer`, `will-renderer`, `style-renderer`
- Cleaner separation between shell and content
- Single `index.html` output
