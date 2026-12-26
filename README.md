# Very Good Plumber — updated static website

This package contains the fully revised website files. The original pre-revision copy is in `backup/` if you need to compare.

## What changed in this revision

### Navigation & structure
- Renamed tabs: **Services & Call** (default), **JoCo Inflow (Free)**, **Industry News**
- Deep-link hashes: `#services`, `#inflow`, `#news` (shareable; browser back/forward friendly)
- Sticky mobile call/text bar on small screens
- Clearer first-screen service-area copy naming Overland Park, Olathe, Shawnee, Lenexa, Leawood, Prairie Village

### News feed reliability
- Every category now has offline **fallback articles** (including Water Filtration)
- **localStorage cache** (6-hour TTL) so returning visitors still see recent headlines when the RSS proxy is down
- Dual rss2json endpoints + 8s timeout
- Consistent "Refresh News" labeling and clearer loading / offline messages
- Search continues to work against whichever dataset is active (live, cache, or fallback)

### Accessibility & motion
- Canvas animation **pauses** when `prefers-reduced-motion: reduce` is set
- Fewer particles on mobile; lower DPR under reduced motion
- `aria-current="page"` updates when switching tabs
- Visible `:focus-visible` rings on nav and controls
- Flush overlay exposes a live status message for screen readers

### SEO / meta
- JSON-LD is an `@graph`: one `Plumber` entity plus five linked `Service` nodes (repairs, water heaters, filtration, sump/drainage, JoCo Inflow work)
- Each service uses `provider` → `#plumber` and `areaServed`; catalog listed via `hasOfferCatalog`
- City-only `PostalAddress` (Overland Park, KS, US) for Google LocalBusiness eligibility — **no street address**
- `contactPoint` for the published phone number
- `sameAs` points at the Google Maps place URL already used on the site
- Still no invented street, hours, ratings, or social profiles

- Expanded meta description and Open Graph / Twitter copy with city names
- JSON-LD `Plumber` schema now lists major Johnson County cities under `areaServed`
- `og:locale` added
- Sitemap includes hash deep links for the three main views
- `robots.txt` unchanged (Allow all + sitemap pointer)

### CSS cleanup
- Removed unused logo-star-pixel rules
- Safe-area padding for the mobile call bar
- Focus and small-screen logo tweaks

## Files

- `index.html` — homepage, metadata, structured data, content
- `css/styles.css` — site styles
- `js/app.js` — canvas, page switching, news engine with fallbacks + cache
- `assets/` — images and favicons
- `robots.txt`, `sitemap.xml`
- `backup/` — original package retained unchanged

## Deploying

Upload the **contents** of this folder to the website document root (preserve `assets/`, `css/`, `js/`). Do not upload the outer ZIP as the live site unless your host supports ZIP deployment.

Canonical URL: `https://verygoodplumber.com/` (non-www). Keep the host redirect from www → non-www. If the live domain differs, update canonical, Open Graph, Twitter, JSON-LD, sitemap, and robots before publishing.

## Checks after deployment

1. Homepage opens on **Services & Call**; mobile shows the sticky call bar.
2. Call and text links work.
3. Switch to JoCo Inflow and Industry News; confirm hash URLs update.
4. On News, confirm fallback cards appear even if the live RSS proxy fails; click Refresh News.
5. Open `/robots.txt` and `/sitemap.xml`.
6. Validate structured data (Google Rich Results / Schema Markup Validator).
7. Optional: request indexing in Google Search Console and submit the sitemap.

## Notes

- Tailwind is still loaded from its CDN (same as the original package). For production, generating a purged CSS build is recommended.
- News still depends on third-party RSS → JSON proxies; the fallback + cache layer is the reliability safety net.
- No street address or opening hours were invented in schema or copy.
