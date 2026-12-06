# Antwerp Township

The official website of Antwerp Township (Mattawan, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.antwerptownshipmi.gov
- **API:** https://www.antwerptownshipmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Antwerp Township

`government.usgov_antwerptownshi_pages.search` · `GET /pages` · passed 3/3 live tests, ~2474 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Antwerp Township (Mattawan, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_antwerptownshi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.antwerptownshipmi.gov.

## Not used

- `/posts`: failed live test: HTTP 403
- `/search`: failed live test: HTTP 403

