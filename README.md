# Raja Magadh · official website

English and Hindi are complete static HTML documents. Serve this directory under the project Pages path. Relative media routes also support local preview. The site uses system fonts, browser-native film controls, local media, and no analytics. Credits and technical film provenance are in MEDIA.md.

## Availability

Leave publicGooglePlayListing empty during closed testing. Before enabling a download, verify the intended public production listing from a signed-out browser, its game and studio identity, and its public install action. Obtain unmodified current English and Hindi “Get it on Google Play” badge artwork from [Google Partner Marketing Hub](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/). Place the localized badges at media/google-play-en.png and media/google-play-hi.png. Respect the required clear space and minimum size. Set the single publicGooglePlayListing value in availability.js to the verified listing. Update the static fallback, FAQ and both localized page descriptions when production availability changes. Preview both languages with and without JavaScript before publishing. Android distribution is exclusively through Google Play.

## Maintenance

Publish only these static site files to the site repository. Keep English/Hindi navigation, metadata and credits paired. Preserve the exact external privacy-policy URL. When the project URL changes, update both canonical, alternate and social URLs. Preview with a local static server and verify that videos load on request and seek. Restore a previous published revision through a new revert commit when needed.

## Search discovery

The two canonical documents are the project root (English) and hi.html (Hindi). Both pages and sitemap.xml list reciprocal language variants. Keep the displayed game facts, video summaries and JSON-LD aligned with approved footage. Use verified publication dates only. Keep the existing media URLs stable.

After deploying, fetch sitemap.xml and inspect both canonical URLs. The studio owner can add the exact HTTPS project URL including its trailing slash as a URL-prefix property in Google Search Console. Use a supported ownership-verification method scoped to this project, then submit sitemap.xml and inspect both URLs. In Bing Webmaster Tools, import the verified property if offered or verify the same site, then submit the same sitemap. Review reported crawl errors and selected canonicals over time. Verification and submission do not guarantee indexing or video search features. Crawler rules belong at the hostname root. See [Google property setup](https://support.google.com/webmasters/answer/34592) and [Bing sitemap help](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed).
