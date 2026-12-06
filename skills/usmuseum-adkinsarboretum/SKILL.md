# Adkins Arboretum

The official website of Adkins Arboretum (Ridgely, MD): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://adkinsarboretum.org
- **API:** https://adkinsarboretum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Adkins Arboretum

`places.usmuseum_adkinsarbor_news.search` · `GET /posts` · passed 3/3 live tests, ~3762 ms

Latest news, announcements and notices published on the official website of Adkins Arboretum (Ridgely, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_adkinsarbor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Adkins Arboretum

`places.usmuseum_adkinsarbor_pages.search` · `GET /pages` · passed 3/3 live tests, ~1931 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Adkins Arboretum (Ridgely, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_adkinsarbor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Adkins Arboretum

`places.usmuseum_adkinsarbor_search.search` · `GET /search` · passed 3/3 live tests, ~2542 ms

Search all news and pages on the official website of Adkins Arboretum (Ridgely, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_adkinsarbor_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://adkinsarboretum.org.

