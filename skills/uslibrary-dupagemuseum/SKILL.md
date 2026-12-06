# DuPage County Historical Museum

The official website of DuPage County Historical Museum: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://dupagemuseum.org
- **API:** https://dupagemuseum.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from DuPage County Historical Museum

`education.uslibrary_dupagemuse_news.search` · `GET /posts` · passed 3/3 live tests, ~990 ms

Latest news, announcements and notices published on the official website of DuPage County Historical Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_dupagemuse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of DuPage County Historical Museum

`education.uslibrary_dupagemuse_pages.search` · `GET /pages` · passed 3/3 live tests, ~681 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of DuPage County Historical Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_dupagemuse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of DuPage County Historical Museum

`education.uslibrary_dupagemuse_search.search` · `GET /search` · passed 3/3 live tests, ~644 ms

Search all news and pages on the official website of DuPage County Historical Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"curiosities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_dupagemuse_search.search",
  "inputs": {
    "search": "curiosities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://dupagemuseum.org.

