# Studio Ghibli

Every Studio Ghibli film with director, producer, release year, running time, Rotten Tomatoes score and synopsis.

- **Category:** entertainment
- **Website:** https://ghibliapi.vercel.app
- **API:** https://ghibliapi.vercel.app
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all Studio Ghibli films

`entertainment.studio_ghibli_films_films.list` · `GET /films` · passed 3/3 live tests, ~91 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fields` | no | string |  |

Example:

```json
{
  "action": "entertainment.studio_ghibli_films_films.list",
  "inputs": {}
}
```

### Details of one film

`entertainment.studio_ghibli_films_films.get` · `GET /films/{id}` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"58611129-2dbc-4a81-a72f-77ddfc1b1b49"` |

Example:

```json
{
  "action": "entertainment.studio_ghibli_films_films.get",
  "inputs": {
    "id": "58611129-2dbc-4a81-a72f-77ddfc1b1b49"
  }
}
```

## Site map

Crawled 1 page(s) on https://ghibliapi.vercel.app.

