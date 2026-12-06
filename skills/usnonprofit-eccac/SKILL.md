# Emerald Coast Children's Advocacy Center

The official website of Emerald Coast Children's Advocacy Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://eccac.org
- **API:** https://eccac.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Emerald Coast Children's Advocacy Center

`social.usnonprofit_eccac_news.search` · `GET /posts` · passed 3/3 live tests, ~2602 ms

Latest news, announcements and notices published on the official website of Emerald Coast Children's Advocacy Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_eccac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Emerald Coast Children's Advocacy Center

`social.usnonprofit_eccac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1975 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Emerald Coast Children's Advocacy Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_eccac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Emerald Coast Children's Advocac…

`social.usnonprofit_eccac_search.search` · `GET /search` · passed 3/3 live tests, ~1953 ms

Search all news and pages on the official website of Emerald Coast Children's Advocacy Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"prevention"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_eccac_search.search",
  "inputs": {
    "search": "prevention",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://eccac.org.

