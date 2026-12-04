# Pınar Eldem Hukuk & Danışmanlık

Turkish law (KVKK) pre-launch legal check for AI-built apps; Istanbul law office info.

Hosted MCP server `https://pinareldem.com/api/mcp`, listed in the official MCP registry as `com.pinareldem/hukuk`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **12 soruluk kontrol listesini getir** (`tools.hukuk_kontrol_listesi_getir.get`): Yapay zekâ ile geliştirilen web/mobil projeler için 'Yayına almadan önce 12 soru' hukuki ön kontrol listesini döndürür: sorular, mevzuat dayanakları, öneriler ve kod tabanında her soru için neye bakılacağı. Kullanıcının projesini incelemeden önce çağırın.
- **Büro ve iletişim bilgisi** (`tools.hukuk_buro_bilgisi.get`): Pınar Eldem Hukuk & Danışmanlık (İstanbul, Maltepe) hakkında bilgi: faaliyet alanları, yapay zekâ projelerine yönelik hizmetler, görüşme biçimleri ve iletişim kanalları.
- **Danışma talebi taslağı hazırla** (`tools.hukuk_danisma_talebi_taslagi.get`): Kullanıcı büroya danışmak istediğinde e-posta taslağı ve mailto bağlantısı hazırlar. Hiçbir şey göndermez; taslağı kullanıcıya gösterin, kullanıcı kendi e-posta uygulamasından gönderir. Hassas kişisel veri (T.C. no, sağlık bilgisi) eklemeyin.
