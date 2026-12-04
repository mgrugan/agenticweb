# Danish Parliament (Folketinget) Open Data

Danish parliament data: bills and other cases, votes and documents (in Danish).

- **Category:** government
- **Website:** https://www.ft.dk/da/dokumenter/aabne_data
- **API:** https://oda.ft.dk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List bills, motions and other cases before the Folketing

`government.folketinget_denmark_legislation.get` · `GET /api/Sag` · passed 3/3 live tests, ~221 ms

Example:

```json
{
  "action": "government.folketinget_denmark_legislation.get",
  "inputs": {}
}
```

### List votes held in the Folketing with their outcome

`government.folketinget_denmark_parliament.get` · `GET /api/Afstemning` · passed 3/3 live tests, ~132 ms

Example:

```json
{
  "action": "government.folketinget_denmark_parliament.get",
  "inputs": {}
}
```

### List parliamentary documents

`government.folketinget_denmark_parliament2.get` · `GET /api/Dokument` · passed 3/3 live tests, ~138 ms

Example:

```json
{
  "action": "government.folketinget_denmark_parliament2.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://www.ft.dk.

