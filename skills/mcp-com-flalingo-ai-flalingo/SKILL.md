# Flalingo

Find live English trial tutors with 48h open slots or take Flalingo's adaptive CEFR level test.

Hosted MCP server `https://ai.flalingo.com/mcp`, listed in the official MCP registry as `com.flalingo.ai/flalingo`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Available Flalingo English Trial Tutors** (`search.flalingo_search_tutors.search`): Find live available online English tutors on Flalingo with open 25-minute free trial lesson slots in the next 48 hours. Türkçe: Flalingo'da önümüzdeki 48 saat içinde ücretsiz 25 dakikalık deneme dersi müsaitliği olan canlı İngilizce öğretmenlerini listeler. Supports filtering by learning goal (general, ielts, toefl), teacher language preference (any, tr, native), and visitor IANA timezone (e.g. Europe/Istanbul). Read-only; returns tutor profiles, open slots, and direct booking links on start.flalingo.com.
- **Start Flalingo Free English Level Test** (`search.flalingo_open_level_test.get`): Generate a direct link to Flalingo's free 5-minute adaptive English level test (CEFR A1-C2 for adults, Kids English test, or Pronunciation & Accent check) on start.flalingo.com. Türkçe: Flalingo'nun ücretsiz 5 dakikalık İngilizce seviye testi (yetişkin CEFR A1-C2, çocuklar veya telaffuz/aksan testi) için doğrudan bağlantı döndürür ('İngilizce seviyemi ölç', 'ücretsiz seviye testi'). Read-only; no account or password required to start.
