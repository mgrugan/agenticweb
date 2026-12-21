# Bongoponji — বাংলা পঞ্জিকা

Verified Bengali panjika: Kolkata tithi, sunrise, festivals, Bengali dates. Read-only, no auth.

Hosted MCP server `https://bongoponji.com/mcp`, listed in the official MCP registry as `com.bongoponji/bongoponji-panjika`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **দিনের বাংলা পঞ্জিকা — Bengali panjika for a date** (`tools.bongoponji_panjika_get_panjika_for_date.get`): আজ তিথি কী? Use for “ajke tithi ki” or “What is today’s tithi?” Give a local Gregorian date and optional city (Kolkata only, default). Returns verified sunrise tithi, paksha, nakshatra, yoga, karana, end times, sunrise and sunset, with a separate Bangladesh civil date. Coverage has gaps. No ritual timings.
- **বাংলা তারিখ রূপান্তর — Convert to a Bengali date** (`tools.bongoponji_panjika_convert_to_bengali_date.get`): আজকের বাংলা তারিখ কত? Use for “ajker bangla tarikh” or “What is the Bengali date today?” Give a Gregorian date and optional convention. Returns Bangabda day, month and year under Bangladesh’s rule-based civil calendar by default (2019-10-16 through 2099-12-31). West Bengal solar conversion is unavailable.
- **উৎসবের তারিখ — Bengali festival dates** (`tools.bongoponji_panjika_get_festival_date.get`): সরস্বতী পূজা কবে? Use for “ekadashi kobe” or “When is Durga Puja?” Give a name and Gregorian year. Returns approved West Bengal festival dates or Kolkata sunrise matches for Ekadashi, Purnima or Amavasya. Withheld festivals return no date. No fasting dates or worship times.
- **আসন্ন উৎসব ও তিথি — Upcoming festivals and sunrise tithis** (`tools.bongoponji_panjika_get_upcoming_observances.get`): আগামী সপ্তাহে কোন উৎসব আছে? Use for “samne purnima kobe” or “Which festivals are coming up?” Give a start date and 1–31 days. Returns published West Bengal festivals and Kolkata sunrise Ekadashi, Purnima and Amavasya separately, with coverage gaps. No ritual schedule.
- **সূর্যোদয় ও সূর্যাস্ত — Kolkata sunrise and sunset** (`tools.bongoponji_panjika_get_sunrise_sunset.get`): আজ সূর্যোদয় কখন? Use for “surjoday surjasto” or “When is sunset in Kolkata?” Give a Gregorian date and optional city (Kolkata only, default). Returns local sunrise and sunset times on verified days only. Other cities and gaps are unavailable.
