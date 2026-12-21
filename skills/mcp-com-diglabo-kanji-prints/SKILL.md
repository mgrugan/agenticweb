# diglabo 漢字プリント

Kanji worksheets (elementary, Kanken 10-2, radicals, structure, antonyms). Review link, no login.

Hosted MCP server `https://api.diglabo.com/kanji/mcp-guest`, listed in the official MCP registry as `com.diglabo/kanji-prints`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **作れる範囲を調べる** (`tools.kanji_prints_check_available_kanji.get`): 作れる漢字プリントの範囲（教育漢字・漢検の級）、形式、指定した字の問題の数を返します。
- **学習クエスト原稿の条件を調べる** (`tools.kanji_prints_get_kanji_study_set_rules.get`): 複数ページの写真から範囲をまとめる原稿の条件・JSON作例を返します。接続なしの原稿貼付と同じ形式です。
- **漢字問題原稿の条件を調べる** (`tools.kanji_prints_get_kanji_manuscript_rules.get`): 小学校1〜6年の読み・書き取り・読み書きについて、問題原稿のデータ構造、字の配当、文字数・問数の上限、検査条件と短い作例を返します。形式の省略時は全問書き取りで、送りがなも解答に含めます。読み・混合は利用者が希望した場合だけ指定します。問題の生成はしません。
- **算数の単元を見る** (`tools.kanji_prints_list_math_units.get`): 学年（1〜6）の算数の単元を教科書の順に、単元ID・名前（日本語）・作れる型の数とともに返します。
