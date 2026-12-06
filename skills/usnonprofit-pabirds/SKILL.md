# Pennsylvania Society for Ornithology

The official website of Pennsylvania Society for Ornithology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pabirds.org
- **API:** https://pabirds.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pennsylvania Society for Ornithology

`social.usnonprofit_pabirds_news.search` · `GET /posts` · passed 3/3 live tests, ~1840 ms

Latest news, announcements and notices published on the official website of Pennsylvania Society for Ornithology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pabirds_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pennsylvania Society for Ornithology

`social.usnonprofit_pabirds_pages.search` · `GET /pages` · passed 3/3 live tests, ~1448 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pennsylvania Society for Ornithology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pabirds_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pennsylvania Society for Ornitho…

`social.usnonprofit_pabirds_search.search` · `GET /search` · passed 3/3 live tests, ~1602 ms

Search all news and pages on the official website of Pennsylvania Society for Ornithology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"northern"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pabirds_search.search",
  "inputs": {
    "search": "northern",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pabirds.org.

