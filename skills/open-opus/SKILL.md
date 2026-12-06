# Open Opus (classical composers and works)

Find classical composers by name or period and list their works by genre.

- **Category:** media
- **Website:** https://openopus.org
- **API:** https://api.openopus.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search composers by name

`media.open_opus_music.get` · `GET /composer/list/search/{nameFile}` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `nameFile` | yes | string | `"bach.json"` |

Example:

```json
{
  "action": "media.open_opus_music.get",
  "inputs": {
    "nameFile": "bach.json"
  }
}
```

### List a composer's works in a genre

`media.open_opus_music2.get` · `GET /work/list/composer/{composerId}/genre/{genreFile}` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `composerId` | yes | integer | `87` |
| `genreFile` | yes | string | `"Keyboard.json"` |

Example:

```json
{
  "action": "media.open_opus_music2.get",
  "inputs": {
    "composerId": 87,
    "genreFile": "Keyboard.json"
  }
}
```

## Site map

Crawled 2 page(s) on https://openopus.org.

