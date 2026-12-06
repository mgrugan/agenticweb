# Community State Bank of Missouri

The official website of Community State Bank of Missouri (Bowling Green, MO): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.c-s-b.com
- **API:** https://www.c-s-b.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community State Bank of Missouri

`finance.usbank_c_s_b_news.search` · `GET /posts` · passed 3/3 live tests, ~1398 ms

Latest news, announcements and notices published on the official website of Community State Bank of Missouri (Bowling Green, MO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_c_s_b_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community State Bank of Missouri

`finance.usbank_c_s_b_pages.search` · `GET /pages` · passed 3/3 live tests, ~3044 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community State Bank of Missouri (Bowling Green, MO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_c_s_b_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community State Bank of Missouri

`finance.usbank_c_s_b_search.search` · `GET /search` · passed 3/3 live tests, ~3713 ms

Search all news and pages on the official website of Community State Bank of Missouri (Bowling Green, MO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"identity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_c_s_b_search.search",
  "inputs": {
    "search": "identity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.c-s-b.com.

