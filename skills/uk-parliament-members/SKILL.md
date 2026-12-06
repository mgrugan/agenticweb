# UK Parliament Members

Find MPs and Lords, their party and constituency, and who represents a constituency.

- **Category:** government
- **Website:** https://members-api.parliament.uk/index.html
- **API:** https://members-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find an MP or Lord by name

`government.uk_parliament_member_members.get` · `GET /api/Members/Search` · passed 3/3 live tests, ~231 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Name` | yes | string | `"Starmer"` |
| `take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_member_members.get",
  "inputs": {
    "Name": "Starmer"
  }
}
```

### Find a constituency and its current MP

`government.uk_parliament_member_constituencies.get` · `GET /api/Location/Constituency/Search` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `searchText` | yes | string | `"Holborn"` |
| `take` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_member_constituencies.get",
  "inputs": {
    "searchText": "Holborn"
  }
}
```

## Site map

Crawled 1 page(s) on https://members-api.parliament.uk.

