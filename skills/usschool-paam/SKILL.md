# Provincetown Art Association and Museum

The official website of Provincetown Art Association and Museum: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://paam.org
- **API:** https://paam.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Provincetown Art Association and Museum

`education.usschool_paam_news.search` · `GET /posts` · passed 3/3 live tests, ~1993 ms

Latest news, announcements and notices published on the official website of Provincetown Art Association and Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_paam_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Provincetown Art Association and Museum

`education.usschool_paam_pages.search` · `GET /pages` · passed 3/3 live tests, ~4274 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Provincetown Art Association and Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_paam_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Provincetown Art Association and…

`education.usschool_paam_search.search` · `GET /search` · passed 3/3 live tests, ~1089 ms

Search all news and pages on the official website of Provincetown Art Association and Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"members"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_paam_search.search",
  "inputs": {
    "search": "members",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://paam.org.

