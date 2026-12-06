# Uss Bowfin Submarine Museum & Park

The official website of Uss Bowfin Submarine Museum & Park (Honolulu, HI): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.bowfin.org
- **API:** https://www.bowfin.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Uss Bowfin Submarine Museum & Park

`places.usmuseum_bowfin_news.search` · `GET /posts` · passed 3/3 live tests, ~5733 ms

Latest news, announcements and notices published on the official website of Uss Bowfin Submarine Museum & Park (Honolulu, HI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bowfin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Uss Bowfin Submarine Museum & Park

`places.usmuseum_bowfin_pages.search` · `GET /pages` · passed 3/3 live tests, ~3944 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Uss Bowfin Submarine Museum & Park (Honolulu, HI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bowfin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bowfin.org.

## Not used

- `/search`: failed live test: HTTP 403

