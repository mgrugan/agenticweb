# National Museum Of Civil War Medicine

The official website of National Museum Of Civil War Medicine (Frederick, MD): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.civilwarmed.org
- **API:** https://www.civilwarmed.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 600s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Museum Of Civil War Medicine

`places.usmuseum_civilwarmed_news.search` · `GET /posts` · passed 3/3 live tests, ~2894 ms

Latest news, announcements and notices published on the official website of National Museum Of Civil War Medicine (Frederick, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_civilwarmed_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Museum Of Civil War Medicine

`places.usmuseum_civilwarmed_pages.search` · `GET /pages` · passed 3/3 live tests, ~4693 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Museum Of Civil War Medicine (Frederick, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_civilwarmed_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Museum Of Civil War Med…

`places.usmuseum_civilwarmed_search.search` · `GET /search` · passed 3/3 live tests, ~6607 ms

Search all news and pages on the official website of National Museum Of Civil War Medicine (Frederick, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mistreatment"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_civilwarmed_search.search",
  "inputs": {
    "search": "mistreatment",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.civilwarmed.org.

