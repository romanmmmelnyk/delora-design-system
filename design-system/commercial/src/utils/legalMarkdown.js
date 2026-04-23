/**
 * Post-process HTML rendered from legal markdown for the commercial site:
 * relative .md links → in-app routes; absolute usedelora.com/legal/* → same routes.
 */

/** Drop duplicate H1; SupportArticleLayout already shows the page title. */
export function stripLeadingH1(html) {
  return html.replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, '');
}

/**
 * @param {string} html
 * @returns {string}
 */
export function rewriteLegalDocHtml(html) {
  let out = html;

  const hrefReplacements = [
    [/href="privacy-policy\.md"/gi, 'href="/legal/privacy"'],
    [/href="terms-of-service\.md"/gi, 'href="/legal/terms"'],
    [/href="refund-policy\.md"/gi, 'href="/legal/refund-policy"'],
    [/href="acceptable-use-policy\.md"/gi, 'href="/legal/acceptable-use-policy"'],
    [/href="cookie-policy\.md"/gi, 'href="/legal/cookies-policy"'],
    [/href="cookies-policy\.md"/gi, 'href="/legal/cookies-policy"'],
  ];

  for (const [re, to] of hrefReplacements) {
    out = out.replace(re, to);
  }

  const absoluteLegal = [
    [/https:\/\/usedelora\.com\/legal\/terms\b/g, '/legal/terms'],
    [/https:\/\/usedelora\.com\/legal\/cookies-policy\b/g, '/legal/cookies-policy'],
    [/https:\/\/usedelora\.com\/legal\/privacy\b/g, '/legal/privacy'],
    [/https:\/\/usedelora\.com\/legal\/privacy-policy\b/g, '/legal/privacy'],
    [/https:\/\/usedelora\.com\/legal\/refund-policy\b/g, '/legal/refund-policy'],
    [/https:\/\/usedelora\.com\/legal\/acceptable-use-policy\b/g, '/legal/acceptable-use-policy'],
  ];

  for (const [re, to] of absoluteLegal) {
    out = out.replace(re, to);
  }

  return out;
}
