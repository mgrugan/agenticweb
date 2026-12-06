# American Society for Photobiology

The official website of American Society for Photobiology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.photobiology.org
- **API:** https://www.photobiology.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Society for Photobiology

`social.usnonprofit_photobio_news.search` · `GET /posts` · passed 3/3 live tests, ~1263 ms

Latest news, announcements and notices published on the official website of American Society for Photobiology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_photobio_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Society for Photobiology

`social.usnonprofit_photobio_pages.search` · `GET /pages` · passed 3/3 live tests, ~555 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Society for Photobiology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_photobio_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Society for Photobiology

`social.usnonprofit_photobio_search.search` · `GET /search` · passed 3/3 live tests, ~570 ms

Search all news and pages on the official website of American Society for Photobiology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"webinars"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_photobio_search.search",
  "inputs": {
    "search": "webinars",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.photobiology.org.

