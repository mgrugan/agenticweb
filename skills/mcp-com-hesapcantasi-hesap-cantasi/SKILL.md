# Hesap Çantası

Turkish salary, severance, tax, rent, loan and pension calculators using official rates.

Hosted MCP server `https://hesapcantasi.com/mcp`, listed in the official MCP registry as `com.hesapcantasi/hesap-cantasi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Brüt maaştan net maaşı hesaplar ** (`tools.hesap_cantasi_maas_brutten_nete.get`): Brüt maaştan net maaşı hesaplar (Türkiye, 2026). 12 aylık bordro: SGK %14, işsizlik %1, kümülatif gelir vergisi, damga vergisi, asgari ücret istisnası, işveren maliyeti.
- **İstenen net maaşa karşılık gelen brüt maaşı bulur ** (`tools.hesap_cantasi_maas_netten_brute.get`): İstenen net maaşa karşılık gelen brüt maaşı bulur (Türkiye, 2026).
- **Hesaplamalarda kullanılan güncel resmî parametreleri döndürür** (`tools.hesap_cantasi_guncel_oranlar.get`): Hesaplamalarda kullanılan güncel resmî parametreleri döndürür: asgari ücret, gelir vergisi dilimleri, SGK oranları, kıdem tavanı, kira artış oranı, stopaj, kira geliri istisnası, MTV yılı ve güncelleme tarihi.
- **Resmî metinden veya en az iki bağımsız güvenilir kaynaktan doğrulanmış kısa bilgiler ** (`tools.hesap_cantasi_dogrulanmis_bilgiler.get`): Resmî metinden veya en az iki bağımsız güvenilir kaynaktan doğrulanmış kısa bilgiler (ihbar süreleri ve kesintileri, MTV ödeme zamanı ve artış kuralları, yeniden değerleme oranı). Her bilgi kaynak bağlantıları ve son kontrol tarihiyle döner. konu verilmezse liste döner.
