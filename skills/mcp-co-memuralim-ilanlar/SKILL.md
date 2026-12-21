# Memur Kadro Bul

Türkiye’deki kamu personeli ilanlarını, başvuru koşullarını ve katalog güncelliğini incele.

Hosted MCP server `https://memuralim.co/mcp`, listed in the official MCP registry as `co.memuralim/ilanlar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **İlan ara** (`tools.ilanlar_search_listings.search`): Türkiye’deki kamu ilanlarını il, kurum, unvan ve başvuru durumuna göre bulmak için kullan. En yeni ilanları, tarihleri, örnek kadroları ve ayrıntı için listingId değerlerini döndürür. Kişisel bilgi iletme. Use for public vacancy searches. Returns a page of matching notices and a pagination offset.
- **Katalog durumunu denetle** (`tools.ilanlar_get_catalogue_status.get`): İlanların ne kadar güncel olduğu veya kaç ilan bulunduğu sorulduğunda kullan. Katalog üretim zamanını, eksik veri uyarısını ve filtrelenmemiş ilan sayısını döndürür. Use to check data freshness before interpreting results. Returns the catalogue timestamp, coverage and count, not vacancy details.
