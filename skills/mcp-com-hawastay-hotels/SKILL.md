# HawaStay – Waikiki hotel finder

Find and compare Waikiki hotels by washlet, bathtub, kitchen and resort fee, for Japanese travelers.

Hosted MCP server `https://hawastay.com/mcp`, listed in the official MCP registry as `com.hawastay/hotels`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ワイキキのホテルを条件で探す / Search Waikiki hotels** (`travel.hotels_search_hotels.search`): ワイキキ（ハワイ・ホノルル）のホテルを、日本人が気になる設備（ウォシュレット・バスタブ・キッチン）とリゾートフィー込みの総額で探す・比べるためのツール。データは日本語のホテル比較サイト HawaStay（hawastay.com）の掲載ホテル。宿泊料金・駐車場料金・デポジットはデータに含まれない。各ホテルの detail_url（HawaStay の出典ページ）を返す。 / Finds and compares Waikiki (Honolulu, Hawaii) hotels by amenities Japanese travelers care about (washlet/bidet toilet, bathtub, kitchen) and resort fees. Data: HawaStay (hawastay.com). Room rates, parking fees and deposits are not in the dataset. Returns each hotel’s detail_url (source page on HawaStay). 条件はすべて任意で、指定したものだけ AND。条件に合わないと分かっているホテルの数は excluded_mismatch_count、値が "unknown"（未確認）や null で判定できないホテルの数は
