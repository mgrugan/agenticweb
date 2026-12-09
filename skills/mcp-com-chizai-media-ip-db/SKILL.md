# 知育特許事務所の知財データベース

日本の知財データを探す：侵害訴訟で裁判所が認定したロイヤルティ料率と経産省調査の統計（ライセンス料・価値評価に）、拒絶理由・無効理由への反論が認められた／退けられた判決・審決（意見書・審判に）

Hosted MCP server `https://mcp.chizai-media.com/mcp`, listed in the official MCP registry as `com.chizai-media/ip-db`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **料率を探す（判決・経産省調査）** (`tools.ip_db_royalty_search.search`): 知財ロイヤルティ料率データベース（侵害訴訟の判決290件）から、裁判所が認定した料率を条件で探し、統計（件数・平均・中央値）と、同じ権利の種類の経済産業省アンケート調査（2025年公表）の統計を返します。keyword は事件番号・対象の製品や技術・業種・料率の書き方・判決要旨（当所が判決文から作成）から探します（空白で区切ると全部を含むもの）。該当が多いときは page で続きを読めます。判決の料率は損害額の算定のために裁判所が認定した率で、当事者が交渉で合意した料率ではありません。統計はサイトと同じく in_site_statistics が true の判決だけで計算します。
- **進歩性の反論の切り口を一覧する** (`tools.ip_db_hanrei_list_angles.get`): 知財の反論 判例データベース（特許・進歩性。判決 約6,700件・拒絶査定不服審判の審決 約6万5千件）の切り口（「阻害要因がある」「動機付けがない」など）の一覧を返します。各切り口の点検の観点（check_points）、反論が認められた理由（P コード）と退けられた理由（N コード）、それぞれの判決・審決の件数が入っています。拒絶理由の論理に当たる切り口とコードを選び、hanrei_search で探してください。
- **進歩性の判決・審決を探す** (`tools.ip_db_hanrei_search.search`): 知財の反論 判例データベースの全件（判決・審決）から、語・切り口・理由コード・反論の結果・技術分野・年で探します。条件はどれも省略でき、組み合わせると全部を満たすものです。keyword は技術分野・事実の要約・判決文や審決文の抜き書き（quote）から探します（空白で区切ると全部を含むもの。1語は2文字以上）。並びは判決が先、それぞれ新しい順で、1ページ20件。total が全件の数なので、多すぎるときは条件を足して絞ってください。判決の方が上位の判断なので、判決を先に見て、審決は補いとして使ってください。quote は本文からの抜き書きです。
