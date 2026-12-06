# Gezegen Solar

Solar shop (TR): live prices, stock, specs; PV/battery/inverter compatibility and system sizing.

Hosted MCP server `https://www.gezegensolar.com/mcp`, listed in the official MCP registry as `com.gezegensolar/gunes-enerjisi`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kategori ağacı** (`shopping.gunes_enerjisi_kategoriler.get`): Ürün kategorilerini alt kategorileri ve yayındaki ürün sayılarıyla listeler.
- **İnverter listesi** (`shopping.gunes_enerjisi_inverter_listesi.get`): Sistem tipine göre satıştaki inverterler: güç, faz, MPPT sayısı ve aralığı, azami DC gerilim, akü tipi/gerilimi, canlı fiyat, datasheet. uyumlu_urunler ve sistem_dogrula için inverter_id buradan alınır.
- **Firma bilgisi** (`shopping.gunes_enerjisi_firma_bilgisi.get`): Gezegen Solar iletişim bilgileri (adres, telefon, WhatsApp, e-posta, çalışma saatleri) ve kargo, iade, garanti, kurulum koşulları sayfaları.
