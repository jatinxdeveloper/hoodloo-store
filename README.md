# HOODLOO — Independent Menswear

A complete coming-soon campaign built in the existing Next.js 16.5 App Router project. TypeScript, Tailwind CSS 4, GSAP/ScrollTrigger, Lenis, Lucide, Next Image, self-hosted Barlow Condensed and Inter, and a server-only Supabase waitlist integration.

## Run locally

```sh
npm install
cp .env.example .env.local
npm run dev
```

Open the Local URL printed by Next.js (normally http://localhost:3000; an already-running server may use 3001). This project requires a supported Node.js version for its installed Next.js release; Node.js 22 LTS or newer is recommended.

```sh
npm run build
npm start
npm run lint
npm run typecheck
npm test
```

Browser tests expect an already-running development server at http://localhost:3001. Set `TEST_BASE_URL=http://localhost:3000 npm test` to use another port. Tests use locally installed Google Chrome via Playwright. For CI, install Chrome with `npx playwright install chrome`, or change `channel` in `playwright.config.ts` to use installed Playwright Chromium. The default unconfigured-waitlist test expects no live database credentials. Do not point it at production.

## Configuration

Copy `.env.example` to `.env.local`. All optional public values start empty. Public values are embedded at build time: rebuild after changing them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Actual HTTPS production origin, without a path. Enables indexing, canonical URLs and the sitemap. Unconfigured previews are `noindex` and disallowed in robots.txt. |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Confirmed HTTPS instagram.com profile URL. Until set, Instagram links are omitted and the community CTA leads to the waitlist. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Real brand/privacy contact email. Shown in footer and legal pages; required before signup collection is enabled. |
| `NEXT_PUBLIC_LAUNCH_DATE` | Confirmed ISO-8601 date and time with `Z` or a timezone offset. Leave empty until confirmed. |
| `SUPABASE_URL` | Server-side Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only service role key. Never use a `NEXT_PUBLIC_` prefix. |

The central `LAUNCH_DATE` variable is in `lib/config.ts`. An empty or invalid date displays “GOOD THINGS TAKE TIME. DROP 01 — COMING SOON.” An elapsed date displays a neutral update rather than falsely claiming the store is live. No date is invented.

## Connect the waitlist

1. Create or select the brand's Supabase project.
2. Run `supabase/schema.sql` in its SQL editor.
3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in the server environment.
4. Configure a real `NEXT_PUBLIC_CONTACT_EMAIL` and production `NEXT_PUBLIC_SITE_URL`, then rebuild.
5. Review the supplied privacy/terms text against the actual business and retention practices. Configure an unsubscribe process in the email/WhatsApp service before sending promotional messages.
6. Submit a controlled test using an address you own. Confirm one row in `public.waitlist`, normalized email, optional `+91` number, consent version and timestamp. Repeat once to verify duplicate handling.

The form submits to `/api/waitlist`. Zod validates on both client and server; the database also enforces uniqueness, consent and field limits. The server inserts records, never exposes the service key, and returns success only after a successful database insertion. A duplicate produces an explicit already-registered message. Missing configuration or a database failure returns an honest error, retaining form inputs for retry.

Spam protection includes a honeypot, a minimum interaction interval, origin checks, a 4 KB streamed body cap and a bounded per-instance request limiter. The limiter assumes your hosting proxy sanitizes `x-forwarded-for`; on a multi-instance public deployment, add a trusted edge/distributed rate limit. No submitted details or raw database errors are logged. Supabase RLS is enabled, with no anonymous or authenticated-user table access.

This integration stores consented subscriptions. It does not send email or WhatsApp messages; connect the brand's chosen messaging service separately. Live Supabase persistence cannot be verified without credentials. Browser success/duplicate tests use intercepted API responses and are explicitly UI tests, while validation and disconnected-service tests exercise the real endpoint.

## Design and motion

- Full-viewport fashion campaign hero and a temporary typographic HOODLOO wordmark.
- Session-only introductory curtain under two seconds, with fabric texture and no fake loading percentage.
- GSAP masked headline reveal, image parallax, selective section reveals and desktop magnetic CTA.
- Lenis uses GSAP's ticker and ScrollTrigger's update callback; listeners and animations clean up on navigation.
- Desktop collection pins for horizontal scrolling; touch/tablet uses native swipe and scroll snap. Reduced-motion users get native scrolling and visible static content.
- Photographic wordmark transition into dark launch and early-access sections.
- Real privacy/terms routes, local favicon/social preview, Open Graph metadata, sitemap and robots.
- GSAP covers the requested motion; Framer Motion is unnecessary and is not added as a redundant runtime.

## Images and fonts

Original conceptual fashion images were generated with the built-in image-generation tool, then optimized as WebP. They are stored locally in `public/images/` and served with Next Image. The hero is preloaded; below-fold images are lazy loaded. No external image host or image API key is required.

| File | Use |
| --- | --- |
| `hero.webp` | Cinematic hero and black oversized tee collection panel |
| `hoodie.webp` | Ivory hoodie / manifesto |
| `sweatshirt.webp` | Charcoal crewneck collection panel |
| `essentials.webp` | Contemporary everyday menswear lifestyle panel |
| `fabric.webp` | Heavyweight cotton detail and introduction texture |
| `community.webp` | Group campaign and photographic wordmark |
| `social-preview.jpg` | 1200 × 630 campaign sharing preview |

The generated images illustrate art direction, not verified manufactured garments. Replace them with approved product/campaign photography before making claims about final product appearance. Keep the filenames or update references in `app/page.tsx`, `app/globals.css` and metadata in `app/layout.tsx`. Use at least 1536 px wide for landscape assets and 1024 × 1536 for portrait assets. Preserve clear left-side negative space in the hero, and check mobile crops. Update descriptive alt text and regenerate the sharing preview when replacing images.

The typefaces are self-hosted in `app/fonts/`, with their SIL Open Font License files. Replace the temporary wordmark in the navigation, introduction, signature and footer when an official brand asset is available.

## Generation prompts

Mode: built-in image generation, six separate original images. Optimized files are listed above.

Hero prompt: “Use case: photorealistic-natural. Create one premium fashion editorial photograph for HOODLOO menswear website hero, landscape 1536x1024. A confident handsome South Asian male model age 25, dark wavy hair, wearing a very heavyweight oversized plain black t-shirt and dark charcoal loose trousers, standing with relaxed hands in pockets in a monumental raw concrete brutalist corridor. Model placed in right half of image, framed mid-thigh up, head fully visible. Left 45 percent is dark empty textured concrete wall, spacious for white headline overlay. Directional daylight from upper right, beautiful hard architectural shadow, muted warm gray cinematic film grading, subtle fine film grain, natural skin pores, realistic thick cotton drape, luxury independent fashion magazine photography. Serious quietly confident expression, looking slightly left of camera. No jewelry, no graphics, no text, no logos, no watermark. Keep overall image dark but model and garment clearly discernible.”

Shared prefix for remaining prompts: “Use case: photorealistic-natural. Original HOODLOO premium independent Indian menswear campaign photography. Ultra realistic young adult South Asian male models, natural facial features and skin texture, relaxed editorial poses, beautiful realistic heavyweight cotton, desaturated warm stone and black grading, soft directional daylight, subtle fine film grain. No text, logos or watermarks.”

- Hoodie: “Portrait 1024x1536. One handsome male model wearing an oversized premium ivory pullover hoodie with hood down and black wide-leg trousers, in a pale warm gray brutalist concrete studio. Three-quarter body shot, full head visible, hands tucked in kangaroo pocket, calm confident expression. Minimal architecturally composed background.”
- Sweatshirt: “Portrait 1024x1536. One handsome male model with close cropped hair wearing a charcoal gray oversized crewneck sweatshirt and black loose trousers leaning casually against a raw concrete wall, framed knees up. Natural facial features, soft side lighting, minimalist fashion editorial.”
- Essentials: “Portrait 1024x1536. One handsome male model in an off-white oversized heavy cotton t-shirt and warm stone wide-leg trousers walking through a sunlit brutalist corridor. Full body, understated white sneakers, relaxed candid stride, long angular shadows, pale concrete, minimalist premium editorial.”
- Fabric: “Landscape 1536x1024. Extreme macro close-up of beautiful black heavyweight cotton jersey fabric in soft sculptural folds, finely visible thick weave and subtle stitching, dramatic raking light. Abstract tactile luxury textile still life, very dark black and charcoal.”
- Community: “Landscape 1536x1024. Three confident young adult South Asian male friends in premium oversized minimalist streetwear, one black heavyweight tee, one ivory hoodie, one charcoal sweatshirt, on a brutalist concrete rooftop. Natural relaxed candid poses, one seated on a low wall, two standing. Wide cinematic fashion editorial, full bodies, expansive concrete architecture, soft overcast sky, desaturated film grading, no graphics.”

## Technical references

The implementation follows the installed Next.js guides in `node_modules/next/dist/docs/`, the [official Lenis GSAP integration](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger), and [Supabase insert documentation](https://supabase.com/docs/reference/javascript/insert).

## Verification completed

- Production build, TypeScript and ESLint pass.
- 16 Playwright checks pass in desktop Chrome and mobile Chromium emulation, including 320 px phone, 768 px tablet and 1920 px desktop widths.
- Verified loaded images, no page/console errors during page traversal, no horizontal page overflow, early-access navigation, native gallery navigation, pinned collection progression, reduced motion, legal-page links, client/server validation, disconnected signup handling and mocked success/duplicate UI states.
- Axe WCAG A/AA checks pass for the default homepage on desktop and mobile.
- Desktop and mobile screenshots are generated under `test-results/` (gitignored) and were visually inspected.
- Live Supabase persistence and messaging delivery are not tested because no credentials or messaging provider were supplied.
