# Pieces of History (US National Archives)

Search the US National Archives' history blog for stories behind documents, photographs and records in the nation's archives.

- **Category:** media
- **Website:** https://prologue.blogs.archives.gov
- **API:** https://prologue.blogs.archives.gov
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search articles by keyword (titles and links)

`media.us_national_archives_news.search` · `GET /wp-json/wp/v2/search` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"suffrage"` |
| `per_page` | no | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_national_archives_news.search",
  "inputs": {
    "search": "suffrage",
    "per_page": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://prologue.blogs.archives.gov.
Forms found: 7 (3 search).

