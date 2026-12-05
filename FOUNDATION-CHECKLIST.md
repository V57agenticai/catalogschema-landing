# CatalogSchema website — foundation and launch checklist

## Completed in this iteration
- Added canonical URLs and Open Graph / Twitter metadata to all seven public pages.
- Added `sitemap.xml` and `robots.txt`.
- Added conservative baseline response headers for a Cloudflare Pages deployment.
- Preserved the existing page structure, visual system, copy, pricing content, and cropped app screenshot.
- No production site, Shopify app, backend, DNS, or deployment was changed.

## Must be confirmed before public launch
1. Replace every `href="#"` install action with the approved Shopify App Store listing URL.
2. Confirm the exact Shopify App Store listing name and destination URL.
3. Complete the Privacy Policy from the actual app implementation: requested Shopify scopes,
   stored data, AI/service providers, hosting, analytics/logging, retention/deletion, and privacy webhooks.
4. Confirm the final approved Terms and Disclaimer text.
5. Confirm that `catalogschema.com` is the canonical production domain and that HTTPS redirects
   and `www` handling match the hosting configuration.
6. Confirm Cloudflare Pages is the actual hosting target before using `_headers` and
   `functions/api/contact.js`.
7. Configure the contact form's server-side secrets (`RESEND_API_KEY`,
   `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) and platform-level rate limiting.
8. Test the contact form end-to-end with a real support inbox before launch.
9. Verify all credit amounts, operation costs, and pack prices against the live app billing configuration.
10. Test every page at mobile, tablet, and desktop widths; verify keyboard focus and screen-reader labels.

## Important content/claim checks
- Do not promise improved rankings, guaranteed AI citations, or guaranteed discovery.
- Keep “High-Impact AI Discovery” framed as a positioning statement, not a guaranteed outcome.
- Do not describe a feature as live unless it is present in the current deployed app.
- Keep “No subscription” and “credits never expire while the app remains installed” only if those
  statements match the current billing implementation and applicable terms.

## Current status
This remains a standalone preview. The SEO files and headers are groundwork, not a launch approval.
