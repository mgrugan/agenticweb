# Achievement Standards Network (ASN)

Get US learning standards documents, such as the Common Core State Standards, as linked data with the title, subject, jurisdiction, year and top-level statements.

- **Category:** education
- **Website:** http://www.achievementstandards.org
- **API:** https://asn.desire2learn.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a standards document's description and top-level statements

`education.us_achievement_stand_standards.get` · `GET /resources/{documentFile}` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `documentFile` | yes | string | `"D10003FB.json"` |

Example:

```json
{
  "action": "education.us_achievement_stand_standards.get",
  "inputs": {
    "documentFile": "D10003FB.json"
  }
}
```

## Site map

Crawled 0 page(s) on http://www.achievementstandards.org.

