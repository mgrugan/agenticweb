# Humane Society of Sonoma County

The official website of Humane Society of Sonoma County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://humanesocietysoco.org
- **API:** https://humanesocietysoco.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Humane Society of Sonoma County

`social.usnonprofit_humaneso_news.search` · `GET /posts` · passed 3/3 live tests, ~1606 ms

Latest news, announcements and notices published on the official website of Humane Society of Sonoma County, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_humaneso_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Humane Society of Sonoma County

`social.usnonprofit_humaneso_pages.search` · `GET /pages` · passed 3/3 live tests, ~1578 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Humane Society of Sonoma County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_humaneso_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Humane Society of Sonoma County

`social.usnonprofit_humaneso_search.search` · `GET /search` · passed 3/3 live tests, ~1978 ms

Search all news and pages on the official website of Humane Society of Sonoma County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bonded"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_humaneso_search.search",
  "inputs": {
    "search": "bonded",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://humanesocietysoco.org.
Publishes llms.txt.

