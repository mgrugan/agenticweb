# TheAudioDB

Music encyclopedia: artist biographies, genres and albums, and track details for songs.

- **Category:** music
- **Website:** https://www.theaudiodb.com/free_music_api
- **API:** https://www.theaudiodb.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Artist biography and details

`music.theaudiodb_music_artists.search` · `GET /api/v1/json/123/search.php` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | string | `"coldplay"` |

Example:

```json
{
  "action": "music.theaudiodb_music_artists.search",
  "inputs": {
    "s": "coldplay"
  }
}
```

### Albums by an artist

`music.theaudiodb_music_albums.search` · `GET /api/v1/json/123/searchalbum.php` · passed 3/3 live tests, ~122 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | string | `"coldplay"` |

Example:

```json
{
  "action": "music.theaudiodb_music_albums.search",
  "inputs": {
    "s": "coldplay"
  }
}
```

### Find a song by artist and title

`music.theaudiodb_music_tracks.search` · `GET /api/v1/json/123/searchtrack.php` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | string | `"coldplay"` |
| `t` | yes | string | `"yellow"` |

Example:

```json
{
  "action": "music.theaudiodb_music_tracks.search",
  "inputs": {
    "s": "coldplay",
    "t": "yellow"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.theaudiodb.com.
Forms found: 4 (0 search).

