# Handwrytten

This is the Handwrytten API for sending cards written in the handwriting of your choice. Using this api, you can send cards to users. You can also customize cards with logos, which can be saved and then used like any other card in the system. For a "sandbox" account, please contact contact@handwrytt

- **Category:** text
- **Website:** https://handwrytten.com
- **API:** https://api.handwrytten.com/v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lists the countries to which Handwritten can mail, their associated country I…

`text.handwrytten_countries.get` · `GET /countries/list` · passed 3/3 live tests, ~271 ms

Lists the countries to which Handwritten can mail, their associated country ID and any costs

Example:

```json
{
  "action": "text.handwrytten_countries.get",
  "inputs": {}
}
```

### Lists Handwryting styles available for use

`text.handwrytten_fonts.get` · `GET /fonts/list` · passed 3/3 live tests, ~289 ms

Example:

```json
{
  "action": "text.handwrytten_fonts.get",
  "inputs": {}
}
```

### Lists fonts available for use with the card customizer

`text.handwrytten_customizer.get` · `GET /fonts/listForCustomizer` · passed 3/3 live tests, ~177 ms

Example:

```json
{
  "action": "text.handwrytten_customizer.get",
  "inputs": {}
}
```

### List template categories

`text.handwrytten_templates.get` · `GET /templateCategories/list` · passed 3/3 live tests, ~175 ms

Lists the common template categories of all users. As you are not logged in, this is what you are limited to.

Example:

```json
{
  "action": "text.handwrytten_templates.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://handwrytten.com.
Forms found: 3 (0 search).

## Not used

- `/cards/list`: failed live test: response exceeds 1000000 bytes
- `/giftCards/view`: failed live test: HTTP 404
- `/templates/list`: failed live test: HTTP 440

