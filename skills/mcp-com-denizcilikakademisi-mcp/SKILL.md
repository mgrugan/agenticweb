# Denizcilik Akademisi

Turkish seafarer (GASM) exam prep: search courses, course scope, plans and your wrong answers.

Hosted MCP server `https://api.denizcilikakademisi.com/mcp`, listed in the official MCP registry as `com.denizcilikakademisi/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **GASM yeterliliklerini ara** (`search.mcp_search_qualifications.search`): GASM yeterlilikleri ve kurslar arasında ada göre arama yapar. Girdi: query (kurs veya yeterlilik adı) ve isteğe bağlı limit. Çıktı: eşleşen kursların adı, konu sayısı, soru sayısı, sınav soru sayısı ve kurs sayfası bağlantısı. Kişisel test verisi içermez; kimlik doğrulama gerekmez.
- **Üyelik seçeneklerini göster** (`search.mcp_get_membership_options.get`): Denizcilik Akademisi üyelik paketlerini listeler. Girdi yoktur. Çıktı: paket adı, bölüm, aktif fiyat seçenekleri (başlık, süre ay olarak, fiyat, TRY), paketteki kurs sayısı ve satın alma sayfası bağlantısı. Kişisel veri içermez; kimlik doğrulama gerekmez.
