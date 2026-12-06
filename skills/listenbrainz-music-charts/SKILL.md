# ListenBrainz Music Charts

See which artists, songs and albums music fans listened to most this week, month or year, from the open ListenBrainz listening community.

- **Category:** media
- **Website:** https://listenbrainz.readthedocs.io/en/latest/users/api/statistics.html
- **API:** https://api.listenbrainz.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Most listened-to artists

`media.listenbrainz_music_c_music.list` · `GET /1/stats/sitewide/artists` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | no | integer | `5` |
| `range` | no | string |  |

Example:

```json
{
  "action": "media.listenbrainz_music_c_music.list",
  "inputs": {
    "count": 5
  }
}
```

### Most listened-to songs

`media.listenbrainz_music_c_music2.list` · `GET /1/stats/sitewide/recordings` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | no | integer | `5` |
| `range` | no | string |  |

Example:

```json
{
  "action": "media.listenbrainz_music_c_music2.list",
  "inputs": {
    "count": 5
  }
}
```

### Most listened-to albums

`media.listenbrainz_music_c_music3.list` · `GET /1/stats/sitewide/releases` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `count` | no | integer | `5` |
| `range` | no | string |  |

Example:

```json
{
  "action": "media.listenbrainz_music_c_music3.list",
  "inputs": {
    "count": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://listenbrainz.readthedocs.io.
Forms found: 3 (3 search).

