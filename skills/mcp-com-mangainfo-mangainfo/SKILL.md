# Mangainfo

English manga release dates, volumes, ISBNs and new licenses. Read only, no sign in.

Hosted MCP server `https://mangainfo.com/mcp`, listed in the official MCP registry as `com.mangainfo/mangainfo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search manga series** (`tools.mangainfo_search_series.search`): Find manga series on Mangainfo by any title: English, romaji, Japanese or another name. Returns up to 20 series per page, an exact title first, each with its slug, how many volumes are out in English and in Japan, and the next English volume with its date.
- **English manga releases by date** (`tools.mangainfo_get_releases.get`): The English manga volumes Mangainfo lists for a window of dates, at most 62 days: series, volume, edition, publisher, ISBN and date. A volume dated only to a month shows when the month overlaps the window. Defaults to the next 7 days from today (UTC).
- **New manga licenses in English by year** (`tools.mangainfo_get_new_licenses.get`): Manga series whose first English edition comes out in a year: English publisher, first volume, its date and status in Japan, in date order. A series counts in the year its first English book holding volume 1 comes out. The date is that book's release date, not the day a license was announced. Defaults to this year.
- **English Manga Report: release statistics** (`tools.mangainfo_get_report.get`): Statistics of English manga for a year, or one month of it: new English volumes released per month and per publisher, the median and average months from the Japanese release to the first English edition per publisher, the fastest and slowest series, and the series that started and finished in English. A volume counts once, in the month of its first English edition. Defaults to the latest year.
