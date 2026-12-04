# Rijksmuseum Collection

Find artworks in the Dutch national museum by title or artist and get links to each object's full record.

- **Category:** media
- **Website:** https://data.rijksmuseum.nl/docs/search
- **API:** https://data.rijksmuseum.nl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find artworks by artist name

`media.rijksmuseum_collecti_museum.get` · `GET /search/collection` · passed 3/3 live tests, ~250 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `creator` | yes | string | `"Rembrandt van Rijn"` |

Example:

```json
{
  "action": "media.rijksmuseum_collecti_museum.get",
  "inputs": {
    "creator": "Rembrandt van Rijn"
  }
}
```

### Find artworks by title

`media.rijksmuseum_collecti_museum2.get` · `GET /search/collection` · passed 3/3 live tests, ~156 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | yes | string | `"nachtwacht"` |

Example:

```json
{
  "action": "media.rijksmuseum_collecti_museum2.get",
  "inputs": {
    "title": "nachtwacht"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.rijksmuseum.nl.

