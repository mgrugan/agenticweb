# com.ainetcafe/netcafe-almanac

Chinese almanac: lunar calendar, BaZi 八字, daily 宜忌, lucky-day picker, public holidays.

Hosted MCP server `https://ainetcafe.com/mcp/almanac?s=registry`, listed in the official MCP registry as `com.ainetcafe/netcafe-almanac`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **公历转农历** (`tools.netcafe_almanac_lunar_calendar.get`): Chinese lunar calendar for any date: 农历、干支纪年、生肖、节气、节日、星座。date omitted = today.
- **今日黄历宜忌** (`tools.netcafe_almanac_huangli.get`): Chinese almanac for a date: 宜 (auspicious activities), 忌 (avoid), 冲煞, 彭祖百忌. date omitted = today.
- **中国法定节假日** (`tools.netcafe_almanac_cn_holiday.get`): Is a date a Chinese public holiday, weekend, or 调休 make-up workday? Plus the next holiday.
