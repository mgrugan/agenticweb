# City of Lakeside Park

The official website of City of Lakeside Park (Lakeside Park, KY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://lakesideparkky.gov
- **API:** https://lakesideparkky.gov/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Lakeside Park

`government.usgov_lakesideparkky_news.search` · `GET /posts` · passed 3/3 live tests, ~1601 ms

Latest news, announcements and notices published on the official website of City of Lakeside Park (Lakeside Park, KY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_lakesideparkky_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Lakeside Park

`government.usgov_lakesideparkky_search.search` · `GET /search` · passed 3/3 live tests, ~783 ms

Search all news and pages on the official website of City of Lakeside Park (Lakeside Park, KY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"postponed"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_lakesideparkky_search.search",
  "inputs": {
    "search": "postponed",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lakesideparkky.gov.

## Not used

- `/pages`: failed live test: timeout

