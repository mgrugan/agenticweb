# Habitat for Humanity of Lee and Hendry Counties, Florida

The official website of Habitat for Humanity of Lee and Hendry Counties, Florida: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.habitat4humanity.org
- **API:** https://www.habitat4humanity.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Habitat for Humanity of Lee and Hendry Cou…

`social.usnonprofit_habitat4_news.search` · `GET /posts` · passed 3/3 live tests, ~1565 ms

Latest news, announcements and notices published on the official website of Habitat for Humanity of Lee and Hendry Counties, Florida, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_habitat4_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Habitat for Humanity of Lee and Hendry …

`social.usnonprofit_habitat4_pages.search` · `GET /pages` · passed 3/3 live tests, ~3715 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Habitat for Humanity of Lee and Hendry Counties, Florida.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_habitat4_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Habitat for Humanity of Lee and …

`social.usnonprofit_habitat4_search.search` · `GET /search` · passed 3/3 live tests, ~1951 ms

Search all news and pages on the official website of Habitat for Humanity of Lee and Hendry Counties, Florida and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pellegrin"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_habitat4_search.search",
  "inputs": {
    "search": "pellegrin",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.habitat4humanity.org.
Publishes llms.txt.

