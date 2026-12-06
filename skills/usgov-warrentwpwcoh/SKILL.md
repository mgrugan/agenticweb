# Warren Township

The official website of Warren Township (Marietta, OH): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.warrentwpwcoh.gov
- **API:** https://www.warrentwpwcoh.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Warren Township

`government.usgov_warrentwpwcoh_news.search` · `GET /posts` · passed 3/3 live tests, ~7019 ms

Latest news, announcements and notices published on the official website of Warren Township (Marietta, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_warrentwpwcoh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Warren Township

`government.usgov_warrentwpwcoh_pages.search` · `GET /pages` · passed 3/3 live tests, ~2984 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Warren Township (Marietta, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_warrentwpwcoh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.warrentwpwcoh.gov.

## Not used

- `/search`: failed live test: HTTP 403

