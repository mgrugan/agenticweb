# Sidney Cox Library of Music and Dance

The official website of Sidney Cox Library of Music and Dance: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://music.library.cornell.edu
- **API:** https://music.library.cornell.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sidney Cox Library of Music and Dance

`education.uslibrary_music_libr_news.search` · `GET /posts` · passed 3/3 live tests, ~88 ms

Latest news, announcements and notices published on the official website of Sidney Cox Library of Music and Dance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_music_libr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sidney Cox Library of Music and Dance

`education.uslibrary_music_libr_pages.search` · `GET /pages` · passed 3/3 live tests, ~131 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sidney Cox Library of Music and Dance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_music_libr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sidney Cox Library of Music and …

`education.uslibrary_music_libr_search.search` · `GET /search` · passed 3/3 live tests, ~449 ms

Search all news and pages on the official website of Sidney Cox Library of Music and Dance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"installation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_music_libr_search.search",
  "inputs": {
    "search": "installation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://music.library.cornell.edu.

