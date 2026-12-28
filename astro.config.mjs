// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import siteConfig from './site.config.ts';
/**
 * Truthful `lastmod` for the sitemap, derived in `src/lib/lastmod.ts`.
 *
 * All of it lived in this file until 23 December 2026, when the eight composed
 * and hub pages that no content entry backs - `/`, `/about/`, `/privacy/`,
 * `/bootcamps/`, `/events/`, `/guides/`, `/team/`, `/testimonials/` - began
 * publishing `WebPage.dateModified` as well, and needed the same dates. Two
 * copies of these derivations would have drifted, and that is what backlog 219
 * said taking it must not do, so there is one module and two readers: this
 * sitemap and those eight pages.
 *
 * Every argument for how each date is derived moved with the code and is
 * written out there - why a passed cohort contributes its `endDate` rather than
 * a file edit nobody made, why consent gates a testimonial, and why all of them
 * understate rather than overstate. Read it before relying on any of them.
 *
 * This file no longer imports `src/lib/home.ts`, `about.ts` or `privacy.ts`
 * directly; `src/lib/lastmod.ts` does. The contract on those three constants is
 * unchanged and so is the reason for it: `scripts/indexnow-ping.mjs` maps each
 * to its one page, and maps both this file and the new module to the whole
 * site, so keeping them out of either is what lets a copy commit hint at one URL.
 */
import { contentLastmod } from './src/lib/lastmod.ts';

const lastmodByPath = contentLastmod();

/**
 * Routes that only exist when their feature flag is on (PRD §11). These are not
 * generated at all when the flag is off, so two things follow: they must stay
 * out of the sitemap, and nothing may redirect to them. Kept separate from the
 * noindex-only entries below, which are routes that do build.
 */
const flagGatedOffPrefixes = [
  !siteConfig.features.team && '/team',
  !siteConfig.features.testimonials && '/testimonials',
  !siteConfig.features.guides && '/guides',
].filter(Boolean);

/**
 * Routes kept out of the sitemap: the flag-gated ones above, which do not
 * exist, plus the ones below, which do exist but are noindex or reference-only.
 */
const flaggedOffPrefixes = [
  ...flagGatedOffPrefixes,
  // Reference-only design variants. They carry noindex as well, but keeping
  // them out of the sitemap means never inviting a crawler to a second
  // homepage in the first place. '/home-original' stays listed because a
  // redirect page still exists at that address.
  '/home-photos',
  '/home-original',
  // The application form is noindex and footer-only (23 Sept 2026).
  '/apply',
  // The voice bootcamp finder is noindex and unlinked (30 Sept 2026).
  '/find-your-bootcamp',
  // The voice office hours page is noindex and unlinked (30 Sept 2026).
  '/office-hours',
  // The CEO roundtable demand page is ad-only: noindex, nofollow, no sitemap entry.
  '/ceo-roundtable',
  // The Second Brain register-interest page is noindex, linked from the programme page (27 Oct 2026).
  '/second-brain-interest',
  // The one-to-one sessions pages are noindex and unlinked until Drummond links them (28 Dec 2026).
  '/one-to-one',
  // The First Workflow Picker lead-gen pages are ad-only: noindex, unlinked (9 Nov 2026).
  '/first-workflow-picker',
].filter(Boolean);

/**
 * Rename safety net (PRD §4). Slugs change; URLs must not break. Astro emits a
 * redirect page for each entry, which works on any host — no Netlify _redirects
 * or vercel.json to keep in sync. Add pairs to `redirects` in site.config.ts.
 *
 * A pair whose target is flagged off is dropped. Astro emits a redirect page for
 * every pair unconditionally, while the target route is conditional, so a
 * tombstone kept over a route that no longer builds would send visitors and
 * crawlers to a 404 by way of a redirect — strictly worse than the 404 the
 * tombstone exists to avoid, and a link pointing at a route that is not there.
 */
const redirects = Object.fromEntries(
  siteConfig.redirects
    .filter(({ to }) => !flagGatedOffPrefixes.some((prefix) => to.startsWith(`${prefix}/`)))
    .map(({ from, to }) => [from, to]),
);

export default defineConfig({
  site: siteConfig.brand.domain,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return !flaggedOffPrefixes.some((prefix) => pathname.startsWith(prefix));
      },
      serialize: (item) => {
        const date = lastmodByPath.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: date.toISOString() } : item;
      },
    }),
  ],
  image: {
    // Originals go in at any size; the build emits responsive AVIF/WebP.
    responsiveStyles: true,
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
});
