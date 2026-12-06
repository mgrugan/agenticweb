# City of Mebane

The official website of City of Mebane (Mebane, NC): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://cityofmebanenc.gov
- **API:** https://cityofmebanenc.gov/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Mebane

`government.usgov_cityofmebanenc_news.search` · `GET /posts` · passed 3/3 live tests, ~1777 ms

Latest news, announcements and notices published on the official website of City of Mebane (Mebane, NC), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_cityofmebanenc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Mebane

`government.usgov_cityofmebanenc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2971 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Mebane (Mebane, NC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_cityofmebanenc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://cityofmebanenc.gov.

## Not used

- `/search`: failed live test: not JSON

