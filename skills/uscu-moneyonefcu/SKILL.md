# Money One Credit Union

The official website of Money One Credit Union (Largo, MD): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.moneyonefcu.org
- **API:** https://www.moneyonefcu.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Money One Credit Union

`finance.uscu_moneyonefcu_news.search` · `GET /posts` · passed 3/3 live tests, ~135 ms

Latest news, announcements and notices published on the official website of Money One Credit Union (Largo, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_moneyonefcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Money One Credit Union

`finance.uscu_moneyonefcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~645 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Money One Credit Union (Largo, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_moneyonefcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Money One Credit Union

`finance.uscu_moneyonefcu_search.search` · `GET /search` · passed 3/3 live tests, ~31 ms

Search all news and pages on the official website of Money One Credit Union (Largo, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"shopping"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_moneyonefcu_search.search",
  "inputs": {
    "search": "shopping",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.moneyonefcu.org.

