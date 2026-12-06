# Botanical Garden At University Of California Berkeley

The official website of Botanical Garden At University Of California Berkeley: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://botanicalgarden.berkeley.edu
- **API:** https://botanicalgarden.berkeley.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Botanical Garden At University Of Californ…

`places.usmuseum_botanicalga_news.search` · `GET /posts` · passed 3/3 live tests, ~5409 ms

Latest news, announcements and notices published on the official website of Botanical Garden At University Of California Berkeley, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_botanicalga_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Botanical Garden At University Of Calif…

`places.usmuseum_botanicalga_pages.search` · `GET /pages` · passed 3/3 live tests, ~3850 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Botanical Garden At University Of California Berkeley.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_botanicalga_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Botanical Garden At University O…

`places.usmuseum_botanicalga_search.search` · `GET /search` · passed 3/3 live tests, ~2392 ms

Search all news and pages on the official website of Botanical Garden At University Of California Berkeley and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"twist"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_botanicalga_search.search",
  "inputs": {
    "search": "twist",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://botanicalgarden.berkeley.edu.

