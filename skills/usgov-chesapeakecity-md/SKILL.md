# Town of Chesapeake City

The official website of Town of Chesapeake City (Chesapeake City, MD): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://chesapeakecity-md.gov
- **API:** https://chesapeakecity-md.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Town of Chesapeake City

`government.usgov_chesapeakecity_news.search` · `GET /posts` · passed 3/3 live tests, ~1278 ms

Latest news, announcements and notices published on the official website of Town of Chesapeake City (Chesapeake City, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_chesapeakecity_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Town of Chesapeake City

`government.usgov_chesapeakecity_pages.search` · `GET /pages` · passed 3/3 live tests, ~1272 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Town of Chesapeake City (Chesapeake City, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_chesapeakecity_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://chesapeakecity-md.gov.

## Not used

- `/search`: failed live test: HTTP 403

