export type MetaTag = {
  name: string;
  content: string;
};

export type BookingScriptOptions = {
  formId: string;
  submitButtonSelector?: string;
  captchaSiteKey?: string;
  endpointToken?: string;
  successHtml?: string;
  failureMessage?: string;
  apiBaseExpression?: string;
  bodyExpression: string;
};

export type RendererShellOptions = {
  lang?: string;
  title: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  extraMeta?: MetaTag[];
  previewExpiresAt?: string;
  headExtras?: string;
  css?: string;
  bodyHtml: string;
  scripts?: string[];
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderMeta(options: RendererShellOptions): string {
  const tags: string[] = [
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1" />',
    `<title>${escapeHtml(options.title)}</title>`,
    `<meta name="description" content="${escapeHtml(options.description || '')}" />`,
  ];

  if (options.keywords) {
    tags.push(`<meta name="keywords" content="${escapeHtml(options.keywords)}" />`);
  }

  if (options.ogTitle || options.ogDescription) {
    tags.push(`<meta property="og:title" content="${escapeHtml(options.ogTitle || options.title)}" />`);
    tags.push(`<meta property="og:description" content="${escapeHtml(options.ogDescription || options.description || '')}" />`);
  }

  for (const meta of options.extraMeta || []) {
    tags.push(`<meta name="${escapeHtml(meta.name)}" content="${escapeHtml(meta.content)}" />`);
  }

  if (options.previewExpiresAt) {
    tags.push(`<meta name="modelweb-preview-expires-at" content="${escapeHtml(options.previewExpiresAt)}" />`);
  }

  return tags.join('\n  ');
}

export function renderPreviewBanner(previewExpiresAt?: string): string {
  if (!previewExpiresAt) {
    return '';
  }

  return `
  <div class="preview-banner" id="preview-banner">
    <span><strong>Preview</strong> · This link will auto-expire in <span class="preview-banner-timer" id="preview-timer">48:00:00</span>.</span>
  </div>`;
}

export function renderPreviewStyles(): string {
  return `
    .preview-banner {
      position: sticky;
      top: 0;
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.9rem 1.5rem;
      background: #f97316;
      color: #111827;
      font-size: 0.875rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.14);
    }

    .preview-banner strong {
      font-weight: 600;
    }

    .preview-banner-timer {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
  `;
}

export function renderPreviewScript(previewExpiresAt?: string): string {
  if (!previewExpiresAt) {
    return '';
  }

  return `
  <script>
    (function() {
      var meta = document.querySelector('meta[name="modelweb-preview-expires-at"]');
      if (!meta) return;
      var expiresAt = new Date(meta.content).getTime();
      if (isNaN(expiresAt)) return;

      function update() {
        var now = Date.now();
        var diff = Math.floor((expiresAt - now) / 1000);
        var banner = document.getElementById('preview-banner');
        var timerEl = document.getElementById('preview-timer');
        if (!banner || !timerEl) return;

        if (diff <= 0) {
          document.body.innerHTML = '<main style="max-width:960px;margin:4rem auto;font-family:system-ui,sans-serif;text-align:center;"><h1>Preview expired</h1><p>This preview link is no longer available. Please generate a new preview from your ModelWeb dashboard.</p></main>';
          return;
        }

        var h = Math.floor(diff / 3600);
        var m = Math.floor((diff % 3600) / 60);
        var s = diff % 60;
        timerEl.textContent =
          String(h).padStart(2, '0') + ':' +
          String(m).padStart(2, '0') + ':' +
          String(s).padStart(2, '0');
      }

      update();
      setInterval(update, 1000);
    })();
  </script>`;
}

export function renderBookingScript(options: BookingScriptOptions): string {
  const submitButtonSelector = options.submitButtonSelector || 'button[type="submit"]';
  const successHtml = options.successHtml || '<p>Request sent.</p>';
  const failureMessage = options.failureMessage || 'Something went wrong. Try again.';
  const apiBaseExpression = options.apiBaseExpression || "window.__API_BASE__ || (window.location.origin.includes('localhost') ? 'http://localhost:8210' : '')";

  return `
  <script>
    (function() {
      var form = document.getElementById('${escapeHtml(options.formId)}');
      if (!form) return;

      form.addEventListener('submit', async function(e) {
        e.preventDefault();
        var submitButton = form.querySelector('${escapeHtml(submitButtonSelector)}');
        var captchaEl = document.querySelector('[name="cf-turnstile-response"]');
        var captchaToken = captchaEl ? captchaEl.value : null;

        if ('${escapeHtml(options.captchaSiteKey || '')}' && !captchaToken) {
          alert('Please complete the security check.');
          return;
        }

        if (submitButton) {
          submitButton.disabled = true;
        }

        try {
          var apiBase = ${apiBaseExpression};
          var body = ${options.bodyExpression};
          if (captchaToken) body.captchaToken = captchaToken;

          var res = await fetch(apiBase + '/api/r/${escapeHtml(options.endpointToken || '')}', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
          });

          if (res.ok) {
            form.innerHTML = ${JSON.stringify(successHtml)};
            return;
          }

          throw new Error('request_failed');
        } catch (err) {
          if (submitButton) {
            submitButton.disabled = false;
          }
          alert(${JSON.stringify(failureMessage)});
        }
      });
    })();
  </script>`;
}

export function renderDocument(options: RendererShellOptions): string {
  const lang = options.lang || 'en';
  const css = [renderPreviewStyles(), options.css || ''].join('\n');
  const scripts = [renderPreviewScript(options.previewExpiresAt), ...(options.scripts || [])]
    .filter(Boolean)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="${escapeHtml(lang)}">
<head>
  ${renderMeta(options)}
  ${options.headExtras || ''}
  <style>
${css}
  </style>
</head>
<body>
  ${renderPreviewBanner(options.previewExpiresAt)}
  ${options.bodyHtml}
  ${scripts}
</body>
</html>`;
}

export function renderIndexHtml(html: string) {
  return {
    files: [{ path: 'index.html', content: Buffer.from(html, 'utf-8') }],
  };
}
