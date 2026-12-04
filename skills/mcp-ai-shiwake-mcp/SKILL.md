# ISZ Shiwake AI (Japanese tax & accounting)

Japanese tax & accounting: year-end adjustment, account titles, invoice numbers, consumption tax.

Hosted MCP server `https://mcp.shiwake.ai/mcp`, listed in the official MCP registry as `ai.shiwake/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **年末調整の還付額・追加徴収額の試算（令和8年分）** (`tools.mcp_nencho_kanpu_shisan.get`): 年末調整の還付額（超過額）・追加徴収額（不足額）を試算します。令和8年分（2026年分）が既定で、令和7年分も計算できます。給与の収入金額・社会保険料・源泉徴収済みの税額と、配偶者・扶養親族・障害者・寡婦／ひとり親・勤労学生・生命保険料控除・地震保険料控除・小規模企業共済等掛金・住宅ローン控除・特定親族特別控除・所得金額調整控除から、給与所得控除後の金額、所得控除の内訳、課税給与所得金額、算出所得税額、年調年税額（復興特別所得税を含む・100円未満切捨て）と過不足を、国税庁「年末調整のしかた」の順序と端数処理で計算します。金額はすべて円（整数）。給与所得だけの人が対象です。出典: ISZ™ 仕訳AI（shiwake.ai） の無料ツール「年末調整 計算ツール」と同じ計算エンジン。 https://shiwake.ai/tools/nencho/
- **勘定科目・仕訳例の検索** (`tools.mcp_kanjo_kamoku_kensaku.get`): 取引の内容（例: タクシー代、ChatGPT の利用料、パソコンの購入、取引先との会食）から、使う勘定科目と仕訳例を探します。主な科目と条件によって使う別の科目、借方・貸方の仕訳例（金額・摘要つき）、消費税の税区分、要確認の点（金額・用途・相手で科目が変わるところ）、国税庁などの根拠を返します。日本の中小企業・個人事業主の一般的な処理で、155種類の取引を収録。ひらがな・カタカナ・全角半角の違いは吸収します。出典: ISZ™ 仕訳AI（shiwake.ai） の無料ツール「勘定科目・仕訳例かんたん検索」と同じデータ（2026-11-11 版）。 https://shiwake.ai/tools/kanjo-kamoku/
- **給与の源泉徴収税額（月額表 甲欄・乙欄）** (`tools.mcp_gensen_kyuyo_zeigaku.get`): 毎月の給与から天引きする所得税（源泉徴収税額。復興特別所得税を含む）を、国税庁「給与所得の源泉徴収税額表（月額表）」で求めます。令和7年分〜令和9年分に対応し、支給日で年分を決めます。入力は、その月の「社会保険料等控除後の給与等の金額」（総支給額 − 非課税の通勤手当 − 社会保険料）と扶養親族等の数。甲欄（扶養控除等申告書を出している人）は月額表または電算機計算の特例、乙欄（従たる給与）にも対応します。賞与・日額表・丙欄は対象外。金額は円（整数）。出典: ISZ™ 仕訳AI（shiwake.ai） の無料ツール「給与の源泉徴収税額 計算」と同じ計算エンジン。 https://shiwake.ai/tools/gensen-kyuyo/
- **給与の手取り額と社会保険料（協会けんぽ）** (`tools.mcp_kyuyo_tedori_keisan.get`): 月給の手取り額を計算します。総支給額・年齢・都道府県（協会けんぽ）から、健康保険料（40〜64歳は介護保険料を含む）・子ども・子育て支援金・厚生年金保険料・雇用保険料の本人負担と、源泉所得税（月額表）を求め、住民税を引いた手取り額を返します。会社が負担する社会保険料（法定福利費）と標準報酬月額もあわせて返します。健康保険料率は協会けんぽの令和8年度（2026年3月分〜2027年2月分）、雇用保険は一般の事業の料率。標準報酬月額は、指定がなければその月の総支給額＋通勤手当から求めます。賞与・健康保険組合の料率は対象外。金額は円（整数）。出典: ISZ™ 仕訳AI（shiwake.ai） の無料ツール「給与 手取り計算」・「社会保険料 計算」と同じ計算エンジン。 https://shiwake.ai/tools/kyuyo-tedori/ https://shiwake.ai/tools/shakai-hoken/
