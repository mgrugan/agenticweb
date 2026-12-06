# Arthur D. Feiro Marin Laboratory

The official website of Arthur D. Feiro Marin Laboratory: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.feiromarinelifecenter.org
- **API:** https://www.feiromarinelifecenter.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Arthur D. Feiro Marin Laboratory

`places.usmuseum_feiromarine_pages.search` · `GET /pages` · passed 3/3 live tests, ~4099 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arthur D. Feiro Marin Laboratory.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_feiromarine_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.feiromarinelifecenter.org.

## Not used

- `/posts`: failed live test: HTTP 403
- `/search`: failed live test: HTTP 403

