# Preventive Cardiovascular Nurses Association

The official website of Preventive Cardiovascular Nurses Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pcna.net
- **API:** https://pcna.net/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Preventive Cardiovascular Nurses Association

`social.usnonprofit_pcna_news.search` · `GET /posts` · passed 3/3 live tests, ~1476 ms

Latest news, announcements and notices published on the official website of Preventive Cardiovascular Nurses Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pcna_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Preventive Cardiovascular Nurses Associ…

`social.usnonprofit_pcna_pages.search` · `GET /pages` · passed 3/3 live tests, ~1411 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Preventive Cardiovascular Nurses Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pcna_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Preventive Cardiovascular Nurses…

`social.usnonprofit_pcna_search.search` · `GET /search` · passed 3/3 live tests, ~1975 ms

Search all news and pages on the official website of Preventive Cardiovascular Nurses Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"research"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pcna_search.search",
  "inputs": {
    "search": "research",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pcna.net.

