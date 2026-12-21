# The Color

Convert any colour between HEX, RGB, HSL and CMYK, get its name, and generate matching colour schemes for a brand palette.

- **Category:** media
- **Website:** https://www.thecolorapi.com/docs
- **API:** https://www.thecolorapi.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Name and all colour formats for a colour

`media.the_color_api_colour.get` · `GET /id` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hex` | yes | string | `"0047AB"` |

Example:

```json
{
  "action": "media.the_color_api_colour.get",
  "inputs": {
    "hex": "0047AB"
  }
}
```

### Generate a colour scheme from a starting colour

`media.the_color_api_colour2.get` · `GET /scheme` · passed 3/3 live tests, ~98 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `hex` | yes | string | `"0047AB"` |
| `mode` | no | string |  |
| `count` | no | integer | `5` |

Example:

```json
{
  "action": "media.the_color_api_colour2.get",
  "inputs": {
    "hex": "0047AB",
    "count": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.thecolorapi.com.

