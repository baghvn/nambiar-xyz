# nambiar.xyz Rebuild Plan

Status: draft for review. Nothing here is live. Every external action (accounts, DNS, publishing, cancelling subscriptions) needs an explicit APPROVE first.

## Current scope (overrides the sections below where they conflict)

- Photography and images are deferred. The site shows a placeholder for the photography section ("Photography coming soon"). No galleries, no image uploads, no R2 buckets, no Instagram pipeline for now.
- MVP is now: home, essays (MDX with RSS and LinkedIn canonical links), About, Contact, Licensing placeholder, and a placeholder photography page.
- Later, when photography is ready: a hosted gallery service (SmugMug or Pixieset) linked from the site, or a custom gallery, decided at that point. Sections 5 and 6 on images apply when that work starts.
- Security scope now: domain and account security, HTTPS and headers, no trackers, secrets handling, branch protection, dependency updates, and backups of the repo. Image-specific controls (EXIF stripping, private originals) are kept as requirements for the future image phase.

## 1. Goals and success metrics

Goals
- One personal home for photography, long-form writing and lifestyle (watches, wine, dining, travel, audio).
- Own the content, the images and the domain. No vendor lock-in.
- Low monthly cost and low maintenance.
- Writing can be cross-posted to LinkedIn with a canonical link back to the site.

Success metrics (review at 30 and 90 days after launch)
- Monthly running cost under US$25, excluding Adobe Creative Cloud (which is a separate photo-workflow decision).
- Lighthouse performance score of 90+ on mobile for the home page and a gallery page.
- Zero publicly exposed EXIF GPS data on any image (checked by automated test).
- All old Adobe URLs that had search traffic redirect with a 301 (checked against Search Console).
- At least one published essay per month, with a LinkedIn link back in each post.

## 2. Audience and content model

Audiences: photography clients and peers, readers of essays on AI and technology operations, and general lifestyle readers.

Content types
- Galleries: a series (for example "Bangsar at dusk") contains images, a short note, camera and lens metadata, and a date. Images are sorted by series, not by a generic album.
- Essays: Markdown or MDX files with title, date, summary, tags, optional `canonical` URL and an `ai_assisted` flag.
- Lifestyle notes: short entries under watches, wine, dining, travel and audio. Same format as essays, with a lighter template.
- Pages: About, Contact, Licensing and Print (inquiry only).

Not on the site: anything from finance, health, credentials or work (G-Xchange, Mynt IPO). The site is public, so this is a hard rule.

## 3. Options compared (current pricing needs re-checking before any purchase)

| Option | Monthly cost (approx.) | Control | Maintenance | Notes |
|---|---|---|---|---|
| Keep Adobe Portfolio | Included in Creative Cloud plan | Low | Low | Cost is the real question, not Portfolio alone |
| Squarespace, Format, SmugMug, Pixieset | Roughly US$8 to 40 | Medium | Low | Vendor lock-in, tracking, less control over images |
| Self-hosted Next.js on Vercel (recommended) | Free to about US$20 | High | Medium | Repo already exists; Hobby tier is for non-commercial use |
| Astro or Hugo on Cloudflare Pages or Netlify | Free to about US$20 | High | Medium | Strong alternative if the Next.js build feels heavy |

Image storage: Cloudflare R2 (free tier covers early stage; no egress fees) versus Backblaze B2 (low per-TB price, some egress allowance). Recommendation: R2. Verify the current free-tier limits before setting up.

Pricing figures from research are not yet verified against vendor pages. Re-check each before a purchase.

## 4. Recommendation

Host the existing Next.js project on Vercel, serve images from Cloudflare R2, build a custom gallery grid, and add an MDX essay section. Keep Adobe active until the new site has run in parallel for 30 days.

Main alternative: Astro on Cloudflare Pages. It's simpler and faster for a writing-heavy site, but it means starting the front end again.

What would change the recommendation
- If commercial photography clients need a booking or shop flow, use a dedicated gallery service for those pages only.
- If the Vercel Hobby terms stop fitting (for example, paid client work), move to Vercel Pro or to Cloudflare Pages.
- If building the gallery grid takes more than about a week, switch to Astro.

## 5. Key features (MVP)

Must have
- Home with featured series and latest essay.
- Gallery pages per series, with responsive images (AVIF and WebP fallback), lazy loading and alt text.
- Essay and lifestyle sections with RSS feed.
- About, Contact (no form at MVP; a mailto link with an obfuscated address) and Licensing pages.
- SEO: sitemap, robots.txt, Open Graph and Twitter card tags, canonical links, structured data for articles.
- Dark and light themes.
- Redirect map for every old Adobe URL.

Should have (after launch)
- Search across essays.
- Print-sales inquiry form with spam protection.
- Series-level copyright notice and image licensing terms.

Could have
- Newsletter (only if you want to own a list; adds privacy obligations).
- Photo metadata display (camera, lens, settings) pulled from EXIF after GPS is stripped.

## 6. Security and privacy plan

Account security
- Hardware or app-based 2FA on the domain registrar, Vercel, Cloudflare, GitHub and any email account.
- Registrar lock and auto-renew enabled. Recovery contacts checked.
- Separate email alias for registrar and hosting accounts.
- Quarterly review of connected apps and tokens.

Domain and DNS
- DNS hosted on Cloudflare, with DNSSEC enabled if the registrar supports it.
- Lower DNS TTL to about 300 seconds during cutover, then restore.
- CAA record restricting certificate issuance to the chosen CA.

Transport and headers
- HTTPS only, with HSTS.
- Content Security Policy that allows only the site's own scripts and images. No third-party scripts.
- Other headers: X-Content-Type-Options, Referrer-Policy and Permissions-Policy.
- Serve a `security.txt` file with a contact address.

Images (highest privacy risk for a photographer)
- Strip GPS and other location metadata from every published image before upload. Keep original files private.
- Keep camera and lens metadata only if you choose to show it.
- Automated check in the build: fail the build if any published image has GPS EXIF tags.
- Originals stored in a private R2 bucket. Published derivatives in a public bucket or served through the site.
- Watermark option for low-resolution web versions. Decide before launch.

Code and secrets
- Repository on GitHub with branch protection on main, required CI checks and signed commits if you use them.
- Dependabot or equivalent for dependency updates, with a weekly review.
- No secrets in the repo. Store tokens in Vercel environment variables. Add a secret-scanning check to CI.
- Pin the Node version (already in `.nvmrc`).

Privacy and data protection
- No third-party trackers. If analytics are needed, use a privacy-friendly, cookieless option, and add a short privacy notice.
- No cookies beyond what the hosting platform sets for basic function.
- Contact address is not exposed as plain text in the HTML.
- Data handling aligned with Malaysia's PDPA and the Philippines' Data Privacy Act for personal data you collect. Scope this with a lawyer if you add forms or a newsletter.

Backups and recovery
- Git repository is the source of truth for the site. Keep a second copy off-platform.
- Original images backed up separately, with at least one offline copy.
- Vercel deployment history kept for rollback.

Monitoring
- Uptime check on the home page.
- Alert on failed builds and on certificate expiry.
- Review Search Console for crawl and security issues monthly.

## 7. Phased plan with milestones

Phase 0: decisions (about 2 days)
- Confirm hosting (Vercel), image storage (R2), and whether to keep Adobe Creative Cloud for Lightroom.
- Decide on watermarking, analytics, and whether the site will show camera metadata.
- Milestone: decision record in this file.
- Gate: APPROVE to proceed.

Phase 1: foundation (about 1 week)
- Clean up the existing Next.js project. Set up the app router layout, theme, and CI.
- Set up Vercel preview deployment from the repo (no public domain yet).
- Create R2 buckets (private and public) and a sample upload pipeline with EXIF stripping.
- Milestone: preview URL working; CI green; EXIF check passing.
- Gate: APPROVE to create Vercel and Cloudflare accounts or projects, if not already done.

Phase 2: galleries and pages (about 2 weeks)
- Gallery grid, series pages, responsive images, About, Contact, Licensing.
- Milestone: all gallery pages load under 2 seconds on mobile; Lighthouse 90+.

Phase 3: writing (about 1 week)
- Essay and lifestyle sections, RSS, canonical and LinkedIn cross-post template.
- First essay drafted and reviewed by you before publication.
- Milestone: first essay on the preview site.

Phase 4: migration (about 1 week)
- Export all content and images from Adobe Portfolio. Confirm the export includes full-resolution originals.
- Build the redirect map from old Adobe URLs to new URLs. Check against the Search Console URL list.
- Set up SEO: sitemap, robots, structured data. Verify in Search Console (ownership) before cutover.
- Milestone: full redirect map tested on the preview site.

Phase 5: cutover (one day, with rollback ready)
- Lower DNS TTL 24 hours before cutover.
- Point the domain at Vercel. Keep Adobe live in parallel.
- Milestone: site live, redirects working, no 404s on the top 50 URLs.
- Gate: APPROVE the DNS change. Gate: APPROVE the first public essay.

Phase 6: parallel run and downgrade (30 days)
- Monitor traffic, errors and search indexing.
- Only after 30 days stable: cancel or downgrade Adobe Portfolio. This does not affect Lightroom if you keep Creative Cloud for it.
- Gate: APPROVE the Adobe change.

## 8. Rollback

- Before cutover: nothing public has changed. Delete preview projects if needed.
- During cutover: revert DNS to Adobe. Adobe site remains live until Phase 6, so rollback is a DNS change back, with the TTL lowered in advance.
- After cutover: redeploy the last good Vercel build. Keep the Adobe export as an offline backup for 12 months.

## 9. Approval gates (summary)

Nothing below happens without a specific APPROVE from you:
1. Creating or changing accounts (Vercel, Cloudflare, GitHub settings).
2. Uploading any image to a public bucket.
3. Publishing any essay or gallery.
4. Changing DNS or the domain's registrar settings.
5. Cancelling or downgrading any subscription.
6. Adding analytics, forms or a newsletter.

## 10. Top risks

1. SEO and inbound link loss during migration. Mitigation: full redirect map, Search Console checks, 30-day parallel run.
2. Location data leaking through photos. Mitigation: EXIF stripping in the build, CI check that fails the build, private originals.
3. Scope creep and time: the gallery and writing work can expand. Mitigation: MVP only, with a one-week switch-to-Astro checkpoint.

Secondary risks: Vercel Hobby terms if the site becomes commercial; a dependency vulnerability in the Next.js stack; cost creep from R2 storage if originals are not pruned.

## 11. Open questions for you

- Watermarks on web images: yes or no?
- Show camera and lens metadata on galleries?
- Analytics: none, or a cookieless option?
- Keep Adobe Creative Cloud for Lightroom?
- Is print-sales inquiry needed at launch?
