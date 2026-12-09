# Ada Çetin Sigorta: Insurance Info

Read-only Turkish insurance guides, glossary and FAQs from Ada Çetin Sigorta. No sign-in.

Hosted MCP server `https://www.adacetinsigorta.com/mcp`, listed in the official MCP registry as `com.adacetinsigorta/site`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kurum bilgisi** (`tools.site_site_info.get`): Ada Çetin Sigorta acentesinin künyesi: unvan, levha kayıt numarası, adres, telefon, e-posta, çalışma saatleri ve aracılık edilen sigorta şirketleri.
- **Sayfalar** (`tools.site_list_pages.get`): Sitedeki yayımlanmış sayfaların listesi: başlık, adres, Markdown adresi, açıklama ve güncelleme tarihi.
- **Sayfa metni** (`tools.site_get_page.get`): Tek bir adresin tam metni (Markdown): sayfa, blog yazısı, sözlük terimi, kısa cevap ya da durum. Adresi bilmiyorsanız önce search; toplu liste için list_pages, list_posts, glossary ya da quick_answers. "slug" adrestir: "kasko", "blog/<adres>", "sozluk/<terim>", "kisa-cevaplar/<soru>", "durum/<adres>", "araclar/zorunlu-sigortalar" (hangi sigorta kime zorunlu: bütün sonuçlar), "araclar/kasko-degeri" (kasko değeri aracının tanıtımı; değer yok); ana sayfa için boş bırakın. Tam adres de verilebilir.
- **Blog yazıları** (`tools.site_list_posts.get`): Blog yazılarının listesi (yeniden eskiye): başlık, adres, kategori, tarih ve özet. Tam metin için get_page ile "blog/<adres>".
- **Sitede ara** (`tools.site_search.search`): Sayfalarda, blog yazılarında, sigortalarda, kısa cevaplarda, sözlükte ve durumlarda arar (Türkçe karakter duyarsız). En ilgili sonuçları döner.
- **Güncel rakamlar** (`tools.site_current_figures.get`): Tek tek güncel tutarlar (trafik sigortası limitleri, DASK azami teminatı, tahkim sınırları…): her biri için değer, yürürlük, son kontrol tarihi ve resmî kaynak. Satırlı tablolar (basamaklar, tarifeler) burada yok; onlar için data_views ve data_view.
