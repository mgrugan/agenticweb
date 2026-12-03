# XKCD

Webcomic of romance, sarcasm, math, and language.

- **Category:** media
- **Website:** https://xkcd.com
- **API:** https://xkcd.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Fetch current comic and metadata

`media.xkcd_info.get` · `GET /info.0.json` · passed 3/3 live tests, ~18 ms

Fetch current comic and metadata.

Example:

```json
{
  "action": "media.xkcd_info.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://xkcd.com.
Forms found: 2 (2 search).

## Not used

- `/{comicId}/info.0.json`: needs inputs we can't fill without guessing (e.g. a record ID)

