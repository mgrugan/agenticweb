# Namaz Vakitleri

Prayer times for any town: what is on now, timetables, Ramadan, qibla and Hijri dates.

Hosted MCP server `https://namaz-vakitleri.app/api/mcp`, listed in the official MCP registry as `app.namaz-vakitleri/namaz-vakitleri-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Eid and Islamic dates** (`tools.namaz_vakitleri_app_list_islamic_dates.get`): Lists the ten main days of the Islamic year with their expected dates: Ramadan, Eid al-Fitr, Eid al-Adha, Arafah, Ashura, Mawlid, Shab-e-Barat, Isra and Mi'raj, Laylat al-Qadr and the New Year. With a town it adds the hours in which the Eid prayer may be prayed.
- **Hijri date converter** (`tools.namaz_vakitleri_app_convert_islamic_date.get`): Converts a Gregorian date to the Islamic (Hijri) calendar or a Hijri date to the Gregorian one, for the years 1900 to 2076. Without a date it gives today's Hijri date.
- **Namaz rakat chart** (`tools.namaz_vakitleri_app_show_rakat_chart.get`): Shows how many rakats each of the five daily prayers has, farz, sunnat, nafl and witr in the order they are prayed, for the Hanafi or the Shafi and Hanbali schools, at home or on a journey. Returns the chart as a PDF.
