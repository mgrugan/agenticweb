# Dudley Street Neighborhood Charter School (District)

The official website of Dudley Street Neighborhood Charter School (District) (Boston, MA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.dudleystreetschool.org
- **API:** https://www.dudleystreetschool.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dudley Street Neighborhood Charter School …

`education.usk12_dudleystreetsc_news.search` · `GET /posts` · passed 3/3 live tests, ~3281 ms

Latest news, announcements and notices published on the official website of Dudley Street Neighborhood Charter School (District) (Boston, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_dudleystreetsc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dudley Street Neighborhood Charter Scho…

`education.usk12_dudleystreetsc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1779 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dudley Street Neighborhood Charter School (District) (Boston, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_dudleystreetsc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dudley Street Neighborhood Chart…

`education.usk12_dudleystreetsc_search.search` · `GET /search` · passed 3/3 live tests, ~767 ms

Search all news and pages on the official website of Dudley Street Neighborhood Charter School (District) (Boston, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"launching"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_dudleystreetsc_search.search",
  "inputs": {
    "search": "launching",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dudleystreetschool.org.

