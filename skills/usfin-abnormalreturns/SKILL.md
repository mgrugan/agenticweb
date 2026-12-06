# Abnormal Returns

The official website of Abnormal Returns: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://abnormalreturns.com
- **API:** https://abnormalreturns.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Abnormal Returns

`finance.usfin_abnormalreturn_news.search` · `GET /posts` · passed 3/3 live tests, ~584 ms

Latest news, announcements and notices published on the official website of Abnormal Returns, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_abnormalreturn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Abnormal Returns

`finance.usfin_abnormalreturn_pages.search` · `GET /pages` · passed 3/3 live tests, ~797 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Abnormal Returns.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_abnormalreturn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Abnormal Returns

`finance.usfin_abnormalreturn_search.search` · `GET /search` · passed 3/3 live tests, ~716 ms

Search all news and pages on the official website of Abnormal Returns and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preternaturally"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_abnormalreturn_search.search",
  "inputs": {
    "search": "preternaturally",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://abnormalreturns.com.

