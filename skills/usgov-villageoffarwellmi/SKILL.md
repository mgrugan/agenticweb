# Village Of Farwell

The official website of Village Of Farwell (Farwell, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://villageoffarwellmi.gov
- **API:** https://villageoffarwellmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Village Of Farwell

`government.usgov_villageoffarwe_news.search` · `GET /posts` · passed 3/3 live tests, ~3097 ms

Latest news, announcements and notices published on the official website of Village Of Farwell (Farwell, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageoffarwe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://villageoffarwellmi.gov.

## Not used

- `/pages`: failed live test: timeout
- `/search`: failed live test: HTTP 403

