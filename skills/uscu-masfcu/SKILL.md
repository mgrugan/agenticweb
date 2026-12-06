# Minot Area Schools Credit Union

The official website of Minot Area Schools Credit Union (Minot, ND): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://masfcu.org
- **API:** https://masfcu.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Minot Area Schools Credit Union

`finance.uscu_masfcu_news.search` · `GET /posts` · passed 3/3 live tests, ~863 ms

Latest news, announcements and notices published on the official website of Minot Area Schools Credit Union (Minot, ND), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_masfcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Minot Area Schools Credit Union

`finance.uscu_masfcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~2271 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Minot Area Schools Credit Union (Minot, ND).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_masfcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Minot Area Schools Credit Union

`finance.uscu_masfcu_search.search` · `GET /search` · passed 3/3 live tests, ~320 ms

Search all news and pages on the official website of Minot Area Schools Credit Union (Minot, ND) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_masfcu_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://masfcu.org.

