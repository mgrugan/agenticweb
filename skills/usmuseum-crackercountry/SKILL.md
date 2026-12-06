# Cracker Country Living History Museum

The official website of Cracker Country Living History Museum (Tampa, FL): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.crackercountry.org
- **API:** https://www.crackercountry.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cracker Country Living History Museum

`places.usmuseum_crackercoun_news.search` · `GET /posts` · passed 3/3 live tests, ~1359 ms

Latest news, announcements and notices published on the official website of Cracker Country Living History Museum (Tampa, FL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_crackercoun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cracker Country Living History Museum

`places.usmuseum_crackercoun_pages.search` · `GET /pages` · passed 3/3 live tests, ~5108 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cracker Country Living History Museum (Tampa, FL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_crackercoun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.crackercountry.org.
Publishes llms.txt.

## Not used

- `/search`: failed live test: not JSON

