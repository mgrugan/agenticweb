# Explore Center

The official website of Explore Center: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.exploreum.com
- **API:** https://www.exploreum.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Explore Center

`places.usmuseum_exploreum_news.search` · `GET /posts` · passed 3/3 live tests, ~116 ms

Latest news, announcements and notices published on the official website of Explore Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_exploreum_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Explore Center

`places.usmuseum_exploreum_pages.search` · `GET /pages` · passed 3/3 live tests, ~775 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Explore Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_exploreum_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Explore Center

`places.usmuseum_exploreum_search.search` · `GET /search` · passed 3/3 live tests, ~1163 ms

Search all news and pages on the official website of Explore Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"beginning"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_exploreum_search.search",
  "inputs": {
    "search": "beginning",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.exploreum.com.

