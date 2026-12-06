# Potter League for Animals

The official website of Potter League for Animals: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://potterleague.org
- **API:** https://potterleague.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Potter League for Animals

`social.usnonprofit_potterle_news.search` · `GET /posts` · passed 3/3 live tests, ~2609 ms

Latest news, announcements and notices published on the official website of Potter League for Animals, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_potterle_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Potter League for Animals

`social.usnonprofit_potterle_pages.search` · `GET /pages` · passed 3/3 live tests, ~2984 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Potter League for Animals.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_potterle_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Potter League for Animals

`social.usnonprofit_potterle_search.search` · `GET /search` · passed 3/3 live tests, ~2886 ms

Search all news and pages on the official website of Potter League for Animals and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"extreme"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_potterle_search.search",
  "inputs": {
    "search": "extreme",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://potterleague.org.

