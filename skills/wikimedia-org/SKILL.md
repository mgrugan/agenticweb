# Wikimedia

This API provides cacheable and straightforward access to Wikimedia content and data, in machine-readable formats. ### Global Rules - Limit your clients to no more than 200 requests/s to this API. Each API endpoint's documentation may detail more specific usage limits. - Set a unique `User-Agent` or

- **Category:** media
- **Website:** http://mediawiki.org/wiki/REST_API
- **API:** https://wikimedia.org/api/rest_v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Gets availability of featured feed content for the apps by wiki domain

`media.wikimedia_feed_content_availability.get` · `GET /feed/availability` · passed 3/3 live tests, ~40 ms

Gets availability of featured feed content for the apps by wiki domain. Stability: [experimental](https://www.mediawiki.org/wiki/API_versioning#Experimental)

Example:

```json
{
  "action": "media.wikimedia_feed_content_availability.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on http://mediawiki.org.
Forms found: 2 (2 search).
OpenSearch: https://www.mediawiki.org/w/rest.php/v1/search

## Not used

- `/media/math/formula/{hash}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/media/math/render/{format}/{hash}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/metrics/bytes-difference/absolute/aggregate/{project}/{editor-type}/{page-type}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/bytes-difference/absolute/per-page/{project}/{page-title}/{editor-type}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/bytes-difference/net/aggregate/{project}/{editor-type}/{page-type}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/bytes-difference/net/per-page/{project}/{page-title}/{editor-type}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/edited-pages/aggregate/{project}/{editor-type}/{page-type}/{activity-level}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/edited-pages/new/{project}/{editor-type}/{page-type}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/edited-pages/top-by-absolute-bytes-difference/{project}/{editor-type}/{page-type}/{year}/{month}/{day}`: needs too many specific identifiers
- `/metrics/edited-pages/top-by-edits/{project}/{editor-type}/{page-type}/{year}/{month}/{day}`: needs too many specific identifiers
- `/metrics/edited-pages/top-by-net-bytes-difference/{project}/{editor-type}/{page-type}/{year}/{month}/{day}`: needs too many specific identifiers
- `/metrics/editors/aggregate/{project}/{editor-type}/{page-type}/{activity-level}/{granularity}/{start}/{end}`: needs too many specific identifiers
- `/metrics/editors/top-by-absolute-bytes-difference/{project}/{editor-type}/{page-type}/{year}/{month}/{day}`: needs too many specific identifiers
- `/metrics/editors/top-by-edits/{project}/{editor-type}/{page-type}/{year}/{month}/{day}`: needs too many specific identifiers
- `/metrics/editors/top-by-net-bytes-difference/{project}/{editor-type}/{page-type}/{year}/{month}/{day}`: needs too many specific identifiers
- …and 16 more

