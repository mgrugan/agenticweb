# Bungie.Net

These endpoints constitute the functionality exposed by Bungie.net, both for more traditional website functionality and for connectivity to Bungie video games and their related functionality.

- **Category:** media
- **Website:** https://github.com/Bungie-net/api
- **API:** https://www.bungie.net/Platform
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns the current version of the manifest as a json object

`media.bungie_destiny2.get` · `GET /Destiny2/Manifest/` · passed 3/3 live tests, ~83 ms

Returns the current version of the manifest as a json object.

Example:

```json
{
  "action": "media.bungie_destiny2.get",
  "inputs": {}
}
```

### List of available localization cultures

`media.bungie_item.list` · `GET /GetAvailableLocales/` · passed 3/3 live tests, ~208 ms

Example:

```json
{
  "action": "media.bungie_item.list",
  "inputs": {}
}
```

### Gets any active global alert for display in the forum banners, help pages, etc

`media.bungie_item2.list` · `GET /GlobalAlerts/` · passed 3/3 live tests, ~72 ms

Gets any active global alert for display in the forum banners, help pages, etc. Usually used for DOC alerts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `includestreaming` | no | boolean |  |

Example:

```json
{
  "action": "media.bungie_item2.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

## Not used

- `/App/ApiUsage/{applicationId}/`: requires authentication
- `/CommunityContent/Get/{sort}/{mediaFilter}/{page}/`: needs too many specific identifiers
- `/Content/GetContentById/{id}/{locale}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Content/GetContentByTagAndType/{tag}/{type}/{locale}/`: needs too many specific identifiers
- `/Content/GetContentType/{type}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Content/Rss/NewsArticles/{pageToken}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Content/SearchContentByTagAndType/{tag}/{type}/{locale}/`: needs too many specific identifiers
- `/Content/SearchHelpArticles/{searchtext}/{size}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Destiny2/Armory/Search/{type}/{searchTerm}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Destiny2/Awa/GetActionToken/{correlationId}/`: requires authentication
- `/Destiny2/Clan/{groupId}/WeeklyRewardState/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Destiny2/Manifest/{entityType}/{hashIdentifier}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Destiny2/Milestones/{milestoneHash}/Content/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Destiny2/Stats/AggregateClanStats/{groupId}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/Destiny2/Stats/Leaderboards/Clans/{groupId}/`: needs inputs we can't fill without guessing (e.g. a record ID)
- …and 35 more

