/**
 * IndexNow ping — tells Bing-family engines which URLs changed, immediately,
 * instead of waiting to be re-crawled. Bing feeds ChatGPT's web answers, so
 * this is a GEO lever as much as an indexing one (cycle 41).
 *
 * Runs in the deploy workflow after a successful publish. It maps the files
 * changed in the pushed commits to page URLs:
 *
 *   src/content/guides/x.md      -> /guides/<slug>/ and /guides/
 *   src/content/events/x.md      -> every URL in the sitemap, because the header
 *                                   CTA and the footer print the next cohort's
 *                                   date on every page; but /events/<slug>/,
 *                                   /events/, /bootcamps/ and / alone when the
 *                                   push changed only fields that render on that
 *                                   event's own page (see EVENT_PAGE_LOCAL_KEYS)
 *   src/content/programmes/x.md  -> /bootcamps/<slug>/, /bootcamps/, / and every
 *                                   guide naming it in `relatedProgrammes`
 *   src/content/team/x.md        -> /team/<slug>/ and /team/, plus /about/ if
 *                                   that file is the host's
 *   src/content/testimonials/x.md -> /testimonials/, /, the quote's programme
 *                                   page, and every event page in the sitemap
 *   src/pages/a/b.astro (static) -> /a/b/, if it is in the sitemap
 *   src/pages/x/[slug].astro     -> every /x/... URL in the sitemap, for the four
 *                                   routes whose output is confined to one prefix
 *   any template/config/style change -> every URL in the sitemap, since every
 *   page was rebuilt
 *
 * Pass --dry-run to print the mapping and exit without submitting anything. The
 * two mappings above were wrong from cycle 41 until 22 Oct 2026 and no cycle
 * caught it, because checking meant pinging production. Now it does not.
 *
 * The key file (public/<KEY>.txt, containing the key) proves domain ownership
 * per the IndexNow protocol. A ping failure NEVER fails the deploy — the site
 * being live matters more than an indexing hint, and a third-party outage must
 * not turn this pipeline red (same principle as keeping external link checks
 * out of CI).
 *
 * Usage: node scripts/indexnow-ping.mjs <changed-file>...
 *        (no args: submit the full sitemap, used for manual runs)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'oxfordagentic.com';
const KEY = 'a41f6f2cd0be48f2b1b2c69d7e3d51c4';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const changed = args.filter((a) => a !== '--dry-run');
const urls = new Set();

/** Frontmatter slug of a content file, if it still exists (deleted files skip). */
function slugOf(file) {
  try {
    return fs.readFileSync(file, 'utf8').match(/^slug:\s*"?([a-z0-9-]+)"?\s*$/m)?.[1] ?? null;
  } catch {
    return null;
  }
}

/**
 * Whether a team file is the host's. The Organization node's `founder` edge and
 * the `Person` node on `/about/` are both sourced from whichever team entry
 * carries `isHost: true`, so that one file moves a page no other team file
 * touches. Read the same way as `slugOf` above - a regex over the frontmatter,
 * tolerant of a file the commit deleted - rather than by parsing YAML, because
 * the field is a plain boolean and this script deliberately has no dependencies.
 */
function isHostFile(file) {
  try {
    return /^isHost:\s*true\s*$/m.test(fs.readFileSync(file, 'utf8'));
  } catch {
    return false;
  }
}

/**
 * The programme a testimonial names, as a collection id. Read the same way as
 * `slugOf` and `isHostFile` above - a regex over the frontmatter, tolerant of a
 * file the commit deleted - because this script deliberately has no
 * dependencies. A testimonial carries no `slug` of its own, so `slugOf` returns
 * null on one and cannot stand in for this.
 */
function programmeOf(file) {
  try {
    return fs.readFileSync(file, 'utf8').match(/^programme:[ \t]*"?([a-z0-9-]+)"?[ \t]*$/m)?.[1] ?? null;
  } catch {
    return null;
  }
}

/**
 * The frontmatter keys of an event file that render NOWHERE but that event's own
 * page, each one measured rather than reasoned about. An event edit confined to
 * these is the only case in which the whole-site bucket below is wrong.
 *
 * Measured 29 December 2026 by editing one key at a time on
 * `src/content/events/oxford-agentic-bootcamp-cohort-5.md` and rebuilding against
 * a sha256 snapshot of all 240 built files:
 *
 *   faqs        2 files - the event page and llms-full.txt, which is not a
 *               sitemap URL. Nothing else moved, either sitemap included.
 *   metaPitch   1 file  - the event page alone. It is that page's own meta
 *               description and nothing else reads it.
 *   agenda      2 files - the event page and llms-full.txt, as `faqs`.
 *   updatedDate 5 files - adds `/`, `/events/`, `/bootcamps/` and the two
 *               sitemaps to whichever of the above moved. All three pages are
 *               byte-identical once the timestamp is normalised: the only
 *               difference is a `dateModified` in JSON-LD, nothing a reader can
 *               see. Those three are submitted anyway, on the same reasoning the
 *               `/team/` branch below gives - a hint for a page that barely moved
 *               costs nothing - and they are the whole reason this list carries a
 *               key that renders no copy.
 *
 * `summary` is deliberately NOT here, and backlog 242 named it as page-local in
 * error. Measured the same way it moves 7 files and moves them materially: the
 * event page, `/`, `/events/`, `/bootcamps/oxford-agentic-bootcamp/`, `/404.html`,
 * `/home-photos/` and llms.txt - it is the card text every surface that lists a
 * cohort prints. Nothing goes on this list that has not been measured one key at
 * a time, because the cost of a wrong entry is silent under-submission, which is
 * the failure every comment in this file forbids.
 */
const EVENT_PAGE_LOCAL_KEYS = new Set(['faqs', 'metaPitch', 'agenda', 'updatedDate']);

/** The top-level frontmatter key each line of a content file belongs to. */
function keyByLine(text) {
  const lines = text.split('\n');
  const keys = [];
  let inFrontmatter = false;
  let current = null;
  for (const line of lines) {
    if (/^---\s*$/.test(line)) {
      if (!inFrontmatter) inFrontmatter = true;
      else inFrontmatter = false;
      keys.push(null);
      continue;
    }
    if (inFrontmatter) {
      const key = line.match(/^([A-Za-z][A-Za-z0-9_]*):/);
      if (key) current = key[1];
      keys.push(current);
    } else {
      // Body prose, and anything after the closing `---`. Not a frontmatter key,
      // so it never satisfies the whitelist and falls to the whole-site bucket.
      keys.push(null);
    }
  }
  return keys;
}

/**
 * Whether every line this push changed in `file` belongs to a frontmatter key in
 * `allowed`. Reads the push's own diff, which the deploy workflow has: it checks
 * out with `fetch-depth: 2` precisely so `git diff HEAD^ HEAD` resolves.
 *
 * Returns false - the whole-site answer - whenever the question cannot be
 * answered: no git, a shallow checkout with no `HEAD^`, a file added or deleted
 * by this push, an unparseable diff, or a changed line that belongs to no key.
 * Every one of those is the safe direction, the same direction a route renamed
 * without touching `ROUTE_PREFIXES` falls in.
 */
function changesConfinedTo(file, allowed) {
  let diff;
  let before;
  let after;
  try {
    diff = execFileSync('git', ['diff', '--unified=0', 'HEAD^', 'HEAD', '--', file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    before = execFileSync('git', ['show', `HEAD^:${file}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    after = fs.readFileSync(file, 'utf8');
  } catch {
    return false;
  }
  if (!diff.trim()) return false;
  const beforeKeys = keyByLine(before);
  const afterKeys = keyByLine(after);
  let sawHunk = false;
  for (const line of diff.split('\n')) {
    const hunk = line.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (!hunk) continue;
    sawHunk = true;
    const oldStart = Number(hunk[1]);
    const oldCount = hunk[2] === undefined ? 1 : Number(hunk[2]);
    const newStart = Number(hunk[3]);
    const newCount = hunk[4] === undefined ? 1 : Number(hunk[4]);
    // `--unified=0` gives the changed lines and nothing else. A pure insertion
    // reports oldCount 0 and a pure deletion newCount 0, so each side is checked
    // against the file it exists in.
    for (let i = 0; i < oldCount; i += 1) {
      const key = beforeKeys[oldStart - 1 + i];
      if (!key || !allowed.has(key)) return false;
    }
    for (let i = 0; i < newCount; i += 1) {
      const key = afterKeys[newStart - 1 + i];
      if (!key || !allowed.has(key)) return false;
    }
  }
  return sawHunk;
}

/**
 * Guide slugs naming a programme in `relatedProgrammes`. Each of those pages
 * renders the programme's card, so a programme edit rebuilds them. Reads the
 * whole guides directory rather than the changed files: the pages that moved
 * are the ones pointing at what changed, not the ones that changed.
 */
function guidesForProgramme(programmeSlug) {
  const dir = path.join('src', 'content', 'guides');
  let files;
  try {
    files = fs.readdirSync(dir);
  } catch {
    return [];
  }
  return files
    .filter((file) => file.endsWith('.md'))
    .filter((file) => {
      const block = fs
        .readFileSync(path.join(dir, file), 'utf8')
        .match(/^relatedProgrammes:[ \t]*\n((?:[ \t]*-[ \t]*[a-z0-9-]+[ \t]*\n)+)/m);
      if (!block) return false;
      return [...block[1].matchAll(/-[ \t]*([a-z0-9-]+)/g)].some((m) => m[1] === programmeSlug);
    })
    .map((file) => slugOf(path.join(dir, file)))
    .filter(Boolean);
}

/**
 * Whole-site submissions read the LIVE sitemap: this runs right after a deploy,
 * so the published sitemap is already current — no rebuild needed in CI. Local
 * dist/ is the fallback for manual runs.
 */
async function allSitemapUrls() {
  try {
    const res = await fetch(`https://${HOST}/sitemap-0.xml`);
    if (res.ok) {
      const xml = await res.text();
      return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    }
  } catch {
    /* fall through to local dist */
  }
  const xml = fs.readFileSync(path.join('dist', 'sitemap-0.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

let wholeSite = changed.length === 0;

// A static page file (no [param] in its path) builds exactly one URL, so it
// maps to that URL rather than the whole site. Only URLs in the sitemap are
// kept, so noindex pages such as /home-photos/ are never submitted.
const pageCandidates = new Set();

// Shared sources that feed only one public page. HomeSections also renders
// /home-photos/, but that page is noindex and out of the sitemap.
const SINGLE_PAGE_SOURCES = new Map([
  ['src/lib/home.ts', '/'],
  ['src/components/HomeSections.astro', '/'],
  ['src/components/Homepage.astro', '/'],
  ['src/components/HomeHeader.astro', '/'],
  ['src/lib/homepage.ts', '/'],
  // The About page's own `lastmod` constant, added 25 Nov 2026. It is a module
  // of its own precisely so this line can exist: the contract is to bump it in
  // the same commit as an About-copy edit, and `src/pages/about.astro` already
  // maps to `/about/` by the page regex below, so both files in that commit
  // point at the one URL. Left in `astro.config.mjs` it would have submitted
  // all 58, the way `homepageCopyLastmod` did before 8 November.
  ['src/lib/about.ts', '/about/'],
  // The Privacy page's own `lastmod` constant, added 18 December 2026, for the
  // same contract and in its own module for the same reason. `src/pages/privacy.astro`
  // already maps to `/privacy/` by the page regex below, so a commit that edits the
  // copy and bumps the date points at the one URL.
  ['src/lib/privacy.ts', '/privacy/'],
  // The one dynamic route in src/pages/ that builds exactly one page: its
  // getStaticPaths returns a single entry with `slug: undefined`, so it emits
  // /testimonials/ and nothing else. The page regex below cannot match a
  // filename containing `[...slug]`, so before this line it fell through to the
  // whole-site branch. Measured 15 Nov 2026 on this cycle's own change: 56 URLs
  // submitted for a change that moves 1 page. Every other dynamic route
  // (guides, events, team, bootcamps, first-workflow-picker) builds many pages,
  // so the whole-site bucket is right for those and they are left alone.
  ['src/pages/testimonials/[...slug].astro', '/testimonials/'],
]);

/**
 * The dynamic routes whose output is confined to one URL prefix. A change to one
 * of these template files rebuilds only the pages that route builds, so the
 * whole-site bucket over-submits by the whole rest of the site. `withIndex` says
 * whether the route also builds the section's own index page: the two `[...slug]`
 * routes emit it from the entry their getStaticPaths returns with no slug, and
 * the two `[slug]` routes do not, because `events/index.astro` and
 * `bootcamps/index.astro` are separate files that map to those URLs themselves.
 *
 * Measured 16 December 2026 by appending a comment to each template in turn and
 * rebuilding against a sha256 snapshot of all 236 built files. Files that differ,
 * against 61 sitemap URLs submitted before this map existed:
 *
 *   events/[slug].astro      9  - the 9 event pages, and /events/ byte-identical
 *   bootcamps/[slug].astro   4  - the 4 programme pages, /bootcamps/ identical
 *   guides/[...slug].astro  33  - the 32 guides and /guides/
 *   team/[...slug].astro     9  - the 8 profiles and /team/
 *
 * No route moved llms.txt, llms-full.txt or either sitemap, which is the other
 * half of the measurement: a template cannot change what the content files say.
 *
 * Keys are exact paths on purpose, as in `SINGLE_PAGE_SOURCES` above. A route
 * renamed without touching this map falls through to the whole-site bucket,
 * which over-submits rather than submitting nothing - the safe direction, and
 * the reason this is a map of literals rather than a pattern over src/pages.
 */
const ROUTE_PREFIXES = new Map([
  ['src/pages/events/[slug].astro', { prefix: '/events/', withIndex: false }],
  ['src/pages/bootcamps/[slug].astro', { prefix: '/bootcamps/', withIndex: false }],
  ['src/pages/guides/[...slug].astro', { prefix: '/guides/', withIndex: true }],
  ['src/pages/team/[...slug].astro', { prefix: '/team/', withIndex: true }],
]);

// Prefixes collected from this push, resolved against the sitemap once below.
const prefixCandidates = [];

for (const file of changed) {
  if (SINGLE_PAGE_SOURCES.has(file)) {
    pageCandidates.add(`https://${HOST}${SINGLE_PAGE_SOURCES.get(file)}`);
    continue;
  }
  if (ROUTE_PREFIXES.has(file)) {
    prefixCandidates.push(ROUTE_PREFIXES.get(file));
    continue;
  }
  const page = file.match(/^src\/pages\/((?:[a-z0-9-]+\/)*)([a-z0-9-]+)\.astro$/);
  if (page) {
    const [, dir, name] = page;
    pageCandidates.add(`https://${HOST}/${name === 'index' ? dir : `${dir}${name}/`}`);
    continue;
  }
  const content = file.match(/^src\/content\/(guides|events|programmes|team|testimonials)\/([^/]+)\.md$/);
  if (!content) {
    // Docs, outreach, CI and the scripts that only read or check things never
    // change a page; anything else rebuilt the site. `fetch-search-console` is
    // in this list for the same reason as the check scripts: it writes into
    // seo-data/ and is never imported by the build, so a change to it cannot
    // move a single byte of dist. Left out, it fell to the branch below and
    // would have submitted all 55 sitemap URLs on a commit that changed no page.
    //
    // The last two are a different case from the rest, and the distinction is
    // worth keeping straight. They DO publish real files — /llms.txt,
    // /llms-full.txt and /rss.xml — but none of those three is in the sitemap,
    // and IndexNow submits sitemap URLs, so the honest submission for a change
    // to either is nothing at all. `SINGLE_PAGE_SOURCES` above maps a shared
    // source to one URL; this is its neighbour, a source that maps to no URL.
    // `src/lib/llms.ts` is imported by exactly two things, `src/pages/llms.txt.ts`
    // and `src/pages/llms-full.txt.ts`, and `src/pages/rss.xml.ts` builds only
    // /rss.xml — the feed's `<link rel="alternate">` in BaseHead.astro is a
    // static href, so neither file can move a byte of any HTML page. Measured
    // 9 Nov 2026: before this line each mapped to all 55 sitemap URLs.
    //
    // All seven route files are named individually on purpose. Do NOT widen
    // this to `src/pages/*.ts`: a pattern loose enough to catch every `.ts`
    // route is one `.astro` typo away from silently submitting nothing when a
    // real page changes, which is much worse than the over-submission it would
    // save. The six added on 10 Nov 2026 are the remainder backlog 82 recorded,
    // and they are the same case as rss.xml.ts, measured one file at a time:
    // each builds exactly one published file, none of those files is in the
    // sitemap, and none of the six is imported by anything (grepped, not
    // assumed). /favicon.svg and /apple-touch-icon.png are referenced from
    // BaseHead.astro by static href and /logo.svg from schema.ts by a static
    // string, so none of the three can move a byte of any HTML page either.
    // Measured before the change: all six returned 55.
    //
    // Three more added 20 December 2026, each confined by STRUCTURE rather than
    // by a setting, and each measured by appending a comment and rebuilding
    // against a sha256 snapshot of all 236 built files:
    //
    //   src/pages/og/[key].png.ts   0 files differ. The route emits only
    //                               dist/og/*.png - 0 of the 61 sitemap URLs
    //                               are under /og/ - so no edit to it can ever
    //                               move a sitemap page. It imports
    //                               `renderOgImage` from src/lib/og.ts and
    //                               nothing imports it; src/lib/og.ts itself is
    //                               imported by eleven pages for `ogPathFor`
    //                               and so is deliberately NOT listed here.
    //   src/lib/mic.ts              0 files differ. Imported by exactly two
    //                               pages, grepped: find-your-bootcamp.astro
    //                               and office-hours.astro.
    //   src/components/MicHelp.astro 2 files differ, and they are those same
    //                               two pages. Both are noindex and out of the
    //                               sitemap by standing decision (STATE.md),
    //                               so 2 pages moved and 0 sitemap URLs.
    //
    // `src/components/Assistant.astro` also measures 0 and is deliberately NOT
    // listed. Its confinement is a flag, not a shape: `features.assistant` is
    // false, so the component renders nothing today, and the day Drummond turns
    // it back on it would move every page while this list still said none. That
    // is the silent-nothing failure the paragraph above forbids, and a measured
    // zero is not on its own a reason to add a file here.
    if (!/^(IMPROVEMENTS|STATE|README)\.md$|^outreach\/|^seo-data\/|^\.github\/|^scripts\/(check-[a-z-]+|indexnow-ping|fetch-search-console)\.mjs$|^src\/lib\/(llms|mic)\.ts$|^src\/components\/MicHelp\.astro$|^src\/pages\/og\/\[key\]\.png\.ts$|^src\/pages\/(rss\.xml|llms\.txt|llms-full\.txt|robots\.txt|favicon\.svg|logo\.svg|apple-touch-icon\.png)\.ts$/.test(file)) wholeSite = true;
    continue;
  }
  const [, kind] = content;
  const slug = slugOf(file);
  if (kind === 'guides') {
    if (slug) urls.add(`https://${HOST}/guides/${slug}/`);
    urls.add(`https://${HOST}/guides/`);
  } else if (kind === 'events') {
    // The whole site, and this is not the lazy answer. The header CTA and the
    // footer both print the next cohort's date on every page, and an event file
    // is the only thing that can move them. Measured 22 Oct 2026 by shifting
    // Cohort 3 from 19 to 20 November and rebuilding: 61 of 63 pages differ,
    // plus llms.txt, llms-full.txt and the sitemap. This branch submitted three
    // - the event, /events/ and / - so a date change, a venue change or a
    // past-tense sweep left 58 changed pages with no hint that they had moved.
    //
    // UNLESS the push touched none of the fields that reach another page. The
    // paragraph above is right about a date, a venue or a status, and wrong about
    // `faqs` - which is most of what the improvement loop edits on an event file,
    // and which moves the event page and nothing else a reader can see. Measured
    // 29 December 2026 on a one-FAQ edit to the Cohort 5 file: 2 of 240 built
    // files differ, 1 of them a sitemap URL, against 61 submitted. Adding the
    // `updatedDate` bump that always travels with it: 7 of 240, of which 4 are
    // sitemap URLs and 3 of those 4 differ only by a JSON-LD timestamp. The keys
    // this covers, each measured one at a time, are listed on
    // `EVENT_PAGE_LOCAL_KEYS` above; anything else, this file's own body prose
    // included, falls through to the whole site.
    if (slug && changesConfinedTo(file, EVENT_PAGE_LOCAL_KEYS)) {
      pageCandidates.add(`https://${HOST}/events/${slug}/`);
      // The three index pages whose `lastmod` and `dateModified` move with
      // `updatedDate`. See the note on `EVENT_PAGE_LOCAL_KEYS`.
      pageCandidates.add(`https://${HOST}/events/`);
      pageCandidates.add(`https://${HOST}/bootcamps/`);
      pageCandidates.add(`https://${HOST}/`);
    } else {
      wholeSite = true;
    }
  } else if (kind === 'programmes') {
    if (slug) urls.add(`https://${HOST}/bootcamps/${slug}/`);
    // /bootcamps/ prints every programme's name, shortPitch and next cohort
    // date, and each guide tagged to a programme carries the same card.
    // Measured the same day on second-brain-bootcamp's shortPitch: 13 sitemap
    // pages differ - the programme page, /bootcamps/, / and the 10 guides that
    // name it in `relatedProgrammes`. This branch submitted two. Not whole-site
    // like events above, because the 50 pages that do not name the programme
    // genuinely do not change.
    urls.add(`https://${HOST}/bootcamps/`);
    urls.add(`https://${HOST}/`);
    if (slug) for (const guide of guidesForProgramme(slug)) urls.add(`https://${HOST}/guides/${guide}/`);
  } else if (kind === 'team') {
    // The person's own profile page, which is the page that actually changed and
    // was the one URL this branch omitted. Measured 25 Oct 2026 on
    // nicolai-thomson.md: editing the body prose moves exactly one file in dist,
    // `team/<slug>/index.html`, and `/team/` is byte-identical, so the branch
    // submitted one URL and it was the wrong one. Editing frontmatter moves two
    // sitemap pages, the profile and `/team/` (plus llms.txt, llms-full.txt and
    // the OG image, which are not sitemap URLs). `/team/` stays in the set for
    // that second case: telling frontmatter from body means parsing the file,
    // and a hint for a page that did not move costs nothing.
    if (slug) urls.add(`https://${HOST}/team/${slug}/`);
    urls.add(`https://${HOST}/team/`);
    // And `/about/`, for the host only. That page publishes the host's `Person`
    // node - name, `jobTitle`, `description` from the bio, `sameAs` from the
    // links - via `personSchema`, and since 25 Nov 2026 its sitemap `lastmod`
    // takes the host file's `updatedDate` as a term, so the one commit that
    // moves the date is the one this branch said nothing about. Measured
    // 25 Nov 2026 by editing this file's `bio` and `updatedDate` and
    // rebuilding: 5 of 209 built files differ - `/about/`, the profile,
    // llms-full.txt and the two sitemaps - and `/about/`'s `lastmod` became
    // exactly that `updatedDate`. `dist/team/index.html` was byte-identical, so
    // the branch submitted two URLs, one of which had not moved, and omitted
    // the one that had. `/team/` stays for the reason given above.
    if (isHostFile(file)) urls.add(`https://${HOST}/about/`);
  } else if (kind === 'testimonials') {
    // A quote renders in up to four places, and which ones depends both on its
    // own `outcomesOnly` flag and on which cohorts are still upcoming. This maps
    // to the measured superset of those places rather than to a flag read at
    // ping time, for the reason given at the end of this comment.
    //
    // Measured 21 December 2026 by editing one frontmatter field and rebuilding
    // against a sha256 snapshot of all 236 built files:
    //
    //   zeynep-hizir.md (`outcomesOnly` absent)   6 files differ, 4 of them
    //       sitemap URLs: `/`, `/bootcamps/oxford-agentic-bootcamp/`,
    //       `/events/oxford-agentic-bootcamp-cohort-5/` and `/testimonials/`.
    //       `/home-photos/` is noindex and out of the sitemap, and llms-full.txt
    //       is not a sitemap URL, so neither is submitted.
    //   gareth-english.md (`outcomesOnly: true`)  4 files differ, 1 of them a
    //       sitemap URL: `/testimonials/`. `getTestimonials` leaves those quotes
    //       out unless the caller asks for them, and only the Outcomes page does.
    //
    // Before this branch both returned all 61, because the content regex above
    // named four collections and `testimonials` is the fifth. `src/content/photos/`
    // is the sixth and is still in the whole-site bucket: measured the same way on
    // one `alt` in photos.json, it moves 3 files and 2 sitemap URLs
    // (`/events/oxford-agentic-bootcamp-cohort-1/` and `.../cohort-5/`). It is
    // left for its own commit and its own measurement, because which pages a photo
    // moves depends on its `tags` and one entry is one data point.
    //
    // Only Cohort 5's event page moved, because only an upcoming cohort renders the
    // testimonial band, so the event pages are taken as a prefix over the live
    // sitemap rather than named one by one - the set then stays right when the next
    // cohort goes on sale. Reading `outcomesOnly` here would cut seven of the ten
    // files from 12 URLs to 1, and is deliberately NOT done: a regex that read it
    // wrongly would submit one URL where four pages moved, and silent
    // under-submission is the failure this file's own comments forbid. Twelve of 61
    // is the safe direction.
    urls.add(`https://${HOST}/testimonials/`);
    urls.add(`https://${HOST}/`);
    const programmeId = programmeOf(file);
    const programmeSlug = programmeId
      ? slugOf(path.join('src', 'content', 'programmes', `${programmeId}.md`))
      : null;
    // A quote whose programme cannot be resolved - a renamed or deleted programme
    // file - falls back to the whole site rather than to a guess, which is the same
    // safe direction as a route renamed without touching `ROUTE_PREFIXES`.
    if (programmeSlug) urls.add(`https://${HOST}/bootcamps/${programmeSlug}/`);
    else wholeSite = true;
    prefixCandidates.push({ prefix: '/events/', withIndex: false });
  }
}

if (!wholeSite && (pageCandidates.size > 0 || prefixCandidates.length > 0)) {
  const sitemap = await allSitemapUrls();
  const inSitemap = new Set(sitemap);
  for (const url of pageCandidates) if (inSitemap.has(url)) urls.add(url);
  for (const { prefix, withIndex } of prefixCandidates) {
    const base = `https://${HOST}${prefix}`;
    for (const url of sitemap) {
      if (url === base) {
        if (withIndex) urls.add(url);
      } else if (url.startsWith(base)) {
        urls.add(url);
      }
    }
  }
}

const urlList = wholeSite ? await allSitemapUrls() : [...urls];

if (urlList.length === 0) {
  console.log('indexnow: no page URLs affected by this push; nothing to submit');
  process.exit(0);
}

if (dryRun) {
  console.log(`indexnow (dry run): would submit ${urlList.length} URL(s)`);
  for (const url of urlList.slice().sort()) console.log(`  ${url}`);
  process.exit(0);
}

const body = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList,
};

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  console.log(`indexnow: submitted ${urlList.length} URL(s), status ${res.status}`);
} catch (err) {
  // Never fail the deploy over an indexing hint.
  console.log(`indexnow: ping failed (${err.message}) — ignored`);
}
