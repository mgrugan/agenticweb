# TILT Institute for the Contemporary Image

The official website of TILT Institute for the Contemporary Image: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://tiltinstitute.org
- **API:** https://tiltinstitute.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from TILT Institute for the Contemporary Image

`social.usnonprofit_tiltinst_news.search` · `GET /posts` · passed 3/3 live tests, ~1429 ms

Latest news, announcements and notices published on the official website of TILT Institute for the Contemporary Image, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tiltinst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of TILT Institute for the Contemporary Image

`social.usnonprofit_tiltinst_pages.search` · `GET /pages` · passed 3/3 live tests, ~1032 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of TILT Institute for the Contemporary Image.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tiltinst_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of TILT Institute for the Contempor…

`social.usnonprofit_tiltinst_search.search` · `GET /search` · passed 3/3 live tests, ~1019 ms

Search all news and pages on the official website of TILT Institute for the Contemporary Image and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"corporate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_tiltinst_search.search",
  "inputs": {
    "search": "corporate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://tiltinstitute.org.

