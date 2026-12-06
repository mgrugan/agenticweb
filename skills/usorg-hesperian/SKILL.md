# Hesperian Health Guides

The official website of Hesperian Health Guides: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://hesperian.org
- **API:** https://hesperian.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hesperian Health Guides

`business.usorg_hesperian_news.search` · `GET /posts` · passed 3/3 live tests, ~1668 ms

Latest news, announcements and notices published on the official website of Hesperian Health Guides, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_hesperian_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hesperian Health Guides

`business.usorg_hesperian_pages.search` · `GET /pages` · passed 3/3 live tests, ~620 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hesperian Health Guides.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_hesperian_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hesperian Health Guides

`business.usorg_hesperian_search.search` · `GET /search` · passed 3/3 live tests, ~683 ms

Search all news and pages on the official website of Hesperian Health Guides and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transparency"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_hesperian_search.search",
  "inputs": {
    "search": "transparency",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hesperian.org.
Publishes llms.txt.

