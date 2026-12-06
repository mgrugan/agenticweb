# McKenzie County

The official website of McKenzie County (Watford City, ND): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://mckenziecountynd.gov
- **API:** https://mckenziecountynd.gov/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from McKenzie County

`government.usgov_mckenziecounty_news.search` · `GET /posts` · passed 3/3 live tests, ~2430 ms

Latest news, announcements and notices published on the official website of McKenzie County (Watford City, ND), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_mckenziecounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of McKenzie County

`government.usgov_mckenziecounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~3482 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of McKenzie County (Watford City, ND).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_mckenziecounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://mckenziecountynd.gov.

## Not used

- `/search`: failed live test: not JSON

