# PARGORAF Paragraf Soru Bankası

Turkish reading-comprehension questions with solutions for TYT, AYT, KPSS, LGS, ALES and DGS.

Hosted MCP server `https://pargoraf.com/mcp`, listed in the official MCP registry as `com.pargoraf/soru-bankasi`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Soru ara** (`tools.soru_bankasi_soru_ara.get`): PARGORAF soru bankasında paragraf, cümle, sözcükte anlam, edebiyat, dil bilgisi ve yazım-noktalama sorularını kelime, konu ya da soru numarasıyla arar. Sınav (TYT, KPSS, LGS…) ve konu süzgeci isteğe bağlıdır.
- **Soruyu getir** (`tools.soru_bankasi_soru_getir.get`): Numarası verilen sorunun paragrafını, soru kökünü, seçeneklerini, doğru cevabını ve açıklamalı çözümünü döndürür.
- **Rastgele soru** (`tools.soru_bankasi_rastgele_soru.get`): İsteğe bağlı sınav ve konu süzgeciyle cevabı gizli rastgele bir soru verir; cevap için soru_getir kullanılır.
- **Konuları listele** (`tools.soru_bankasi_konulari_listele.get`): Sitedeki konuları (Paragrafta Anlam, Cümlede Anlam, Sözcükte Anlam, Edebiyat, Dil Bilgisi ve Yazım-Noktalama), soru sayılarını ve 12 sınavı (10 ana sınav) listeler.
