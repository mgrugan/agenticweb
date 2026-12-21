# Internet Archive Search

Search the Internet Archive's millions of free books, images, audio and video, and read the details of any item.

- **Category:** media
- **Website:** https://archive.org/developers/
- **API:** https://archive.org
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Details and file list of one archive item

`media.internet_archive_sea_archive.get` · `GET /metadata/{identifier}` · passed 3/3 live tests, ~1764 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `identifier` | yes | string | `"nasa"` |

Example:

```json
{
  "action": "media.internet_archive_sea_archive.get",
  "inputs": {
    "identifier": "nasa"
  }
}
```

## Site map

Crawled 3 page(s) on https://archive.org.
Forms found: 6 (6 search).

## Not used

- `/advancedsearch.php`: input name "fl[]" is not a plain identifier

