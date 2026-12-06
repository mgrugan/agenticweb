# American Bank & Trust Company, Inc.

The official website of American Bank & Trust Company, Inc. (Bowling Green, KY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.ambanking.com
- **API:** https://www.ambanking.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Bank & Trust Company, Inc

`finance.usbank_ambanking_news.search` · `GET /posts` · passed 3/3 live tests, ~2978 ms

Latest news, announcements and notices published on the official website of American Bank & Trust Company, Inc. (Bowling Green, KY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_ambanking_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Bank & Trust Company, Inc

`finance.usbank_ambanking_pages.search` · `GET /pages` · passed 3/3 live tests, ~1664 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Bank & Trust Company, Inc. (Bowling Green, KY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_ambanking_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Bank & Trust Company, Inc

`finance.usbank_ambanking_search.search` · `GET /search` · passed 3/3 live tests, ~3435 ms

Search all news and pages on the official website of American Bank & Trust Company, Inc. (Bowling Green, KY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"caring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_ambanking_search.search",
  "inputs": {
    "search": "caring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ambanking.com.

