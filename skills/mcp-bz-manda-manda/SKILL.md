# MANDA

Search Japan's M&A marketplace MANDA - public business-for-sale listings (read-only, no auth)

Hosted MCP server `https://manda.bz/mcp`, listed in the official MCP registry as `bz.manda/manda`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **地域マスタ一覧** (`shopping.manda_list_areas.get`): 地域マスタ(地方・都道府県)の一覧を返す。search_deals の areaId にはここで得た ID を指定する。
- **業種マスタ一覧** (`shopping.manda_list_industries.get`): 業種マスタの一覧を返す。search_deals に業種IDフィルタはないため、絞り込みたい場合はここで得た業種名を query のキーワードとして使う。
- **売り案件を検索** (`shopping.manda_search_deals.search`): MANDA の公開中の売り案件(M&A・事業承継)をキーワード・地域・売上規模・譲渡額などで検索する。結果は1ページ20件。
