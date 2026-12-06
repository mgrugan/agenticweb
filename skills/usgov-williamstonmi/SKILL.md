# City of Williamston

The official website of City of Williamston (Williamston, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://williamstonmi.gov
- **API:** https://williamstonmi.gov/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Williamston

`government.usgov_williamstonmi_news.search` · `GET /posts` · passed 3/3 live tests, ~2099 ms

Latest news, announcements and notices published on the official website of City of Williamston (Williamston, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_williamstonmi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Williamston

`government.usgov_williamstonmi_pages.search` · `GET /pages` · passed 3/3 live tests, ~6232 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Williamston (Williamston, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_williamstonmi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://williamstonmi.gov.

## Not used

- `/search`: failed live test: not JSON

