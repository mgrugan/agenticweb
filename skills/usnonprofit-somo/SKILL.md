# Special Olympics Missouri

The official website of Special Olympics Missouri: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://somo.org
- **API:** https://somo.org/wp-json/wp/v2
- **robots.txt:** 18 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Special Olympics Missouri

`social.usnonprofit_somo_news.search` · `GET /posts` · passed 3/3 live tests, ~2232 ms

Latest news, announcements and notices published on the official website of Special Olympics Missouri, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_somo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Special Olympics Missouri

`social.usnonprofit_somo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2912 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Special Olympics Missouri.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_somo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Special Olympics Missouri

`social.usnonprofit_somo_search.search` · `GET /search` · passed 3/3 live tests, ~1939 ms

Search all news and pages on the official website of Special Olympics Missouri and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"banquet"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_somo_search.search",
  "inputs": {
    "search": "banquet",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://somo.org.
Publishes llms.txt.

