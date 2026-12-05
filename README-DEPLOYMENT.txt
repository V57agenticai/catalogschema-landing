CATALOGSCHEMA MULTI-PAGE SITE — WORKING PREVIEW

Pages
- index.html: landing page and real dashboard proof
- features.html: capabilities and workflow
- pricing.html: credit packs and operation pricing
- contact.html: support contact form
- privacy.html, terms.html, disclaimer.html: direct-access legal pages; footer links open matching shared modals
- FAQ & Support plus all three legal notices are available as shared modals on every public page
- sitemap.xml and robots.txt: basic crawl/discovery files
- _headers: baseline Cloudflare Pages response headers
- FOUNDATION-CHECKLIST.md: launch blockers and verification register
- styles.css: shared existing site styles
- site-pages.css: shared page layout refinements
- functions/api/contact.js: Cloudflare Pages Function for private form delivery through Resend

Contact form deployment (Cloudflare Pages)
Set these server-side environment variables in Cloudflare Pages:
- RESEND_API_KEY
- CONTACT_TO_EMAIL (support@catalogschema.com)
- CONTACT_FROM_EMAIL (a verified sender address on your domain)

The Resend API key is never placed in browser code. The form posts to /api/contact.
Configure platform-level rate limiting / abuse protection before public launch. The function
includes input validation, same-origin checking, and a honeypot, but those are not a substitute
for rate limiting.

Important launch blockers
1. Privacy Policy contains [CONFIRM]/[DATE TO CONFIRM] placeholders. It must be completed
   against the actual Shopify scopes, data flows, AI providers, hosting, logs, analytics,
   retention/deletion logic, and privacy webhooks before publishing or submitting to Shopify.
2. The Install on Shopify links are placeholders (#); replace with the approved Shopify App Store
   listing URL.
3. Confirm that Cloudflare Pages is the intended hosting/deployment target. The contact handler
   uses Cloudflare Pages Functions conventions and Resend for email delivery.
4. Check the current legal text in terms.html and disclaimer.html with the approved final versions.

This is a standalone preview. No live site, app, backend, DNS, or deployment was changed.
