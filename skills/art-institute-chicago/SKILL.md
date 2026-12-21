# Art Institute of Chicago

Search the Art Institute of Chicago's collection of paintings and artworks: titles, artists, dates and image IDs.

- **Category:** entertainment
- **Website:** https://api.artic.edu/docs/
- **API:** https://api.artic.edu
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search artworks by keyword

`entertainment.art_institute_chicag_artworks.search` · `GET /api/v1/artworks/search` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"water lilies"` |
| `limit` | no | integer | `5` |
| `fields` | no | string |  |

Example:

```json
{
  "action": "entertainment.art_institute_chicag_artworks.search",
  "inputs": {
    "q": "water lilies",
    "limit": 5
  }
}
```

### Details of one artwork

`entertainment.art_institute_chicag_artworks.get` · `GET /api/v1/artworks/{id}` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `27992` |
| `fields` | no | string |  |

Example:

```json
{
  "action": "entertainment.art_institute_chicag_artworks.get",
  "inputs": {
    "id": 27992
  }
}
```

## Site map

Crawled 3 page(s) on https://api.artic.edu.

