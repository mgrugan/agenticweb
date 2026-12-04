# Dosyai

Turkish company compliance: likely filings, deadlines and official document guides. Read-only.

Hosted MCP server `https://dosyai.ai/mcp`, listed in the official MCP registry as `ai.dosyai/dosyai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Yükümlülük ön değerlendirmesi / Check company obligations** (`tools.dosyai_check_obligations.get`): Estimates which Turkish regulatory filings and registrations likely apply to a company (tax, social security, industry registry, capacity report, software, KVKK/data protection, sector-specific), ranked by priority, with reason, next due date, institution and official source. Şirket özelliklerine göre olası resmî yükümlülükleri öncelik sırasıyla listeler. All fields optional; unknown fields are treated as not provided.
- **Belge bilgisi / Document info** (`tools.dosyai_get_document_info.get`): Details for one Turkish official document Dosyai helps prepare: summary, institution, deadline, whether mandatory, where to apply, step-by-step process, official sources and the Dosyai page. Desteklenen belgeler: sanayi-sicil-belgesi, yillik-isletme-cetveli, yazilim-yetki-belgesi, kapasite-raporu, telif-belgesi, verbis-kaydi, verbis-guncelleme, gercek-faydalanici-bildirimi, vergi-levhasi, arge-merkezi-faaliyet-raporu, teknopark-aylik-bildirim, sanayi-sicil-degisiklik-bildirimi, kapasite-raporu-degisikligi, kisisel-veri-ihlali-bildirimi, kisisel-veri-isleme-envanteri, saklama-ve-imha-politikasi
- **Yaklaşan son tarihler / Upcoming deadlines** (`tools.dosyai_list_upcoming_deadlines.get`): Lists upcoming due dates of common Turkish company obligations within the next N days (default 60, max 365), optionally filtered by category. Monthly obligations are listed separately without a fixed date. Önümüzdeki günlerdeki resmî son tarihleri listeler.
