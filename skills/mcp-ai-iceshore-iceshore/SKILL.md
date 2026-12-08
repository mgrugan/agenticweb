# IceShore

Make your AI better at system maintenance. Prompts your AI to organize use cases behind each system.

Hosted MCP server `https://mcp.iceshore.ai/mcp`, listed in the official MCP registry as `ai.iceshore/iceshore`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check connection** (`tools.iceshore_auth_check.get`): IceShore への接続と認証の状態を返す。 入力: なし。 出力: 認証成功なら userId と所属組織一覧（organizations: workspace_id / name / role）、失敗（トークンの無効・失効など）なら error を含む文字列。 organizations[].workspace_id は、create_content / commit_uploaded_codes の登録先（workspace_id）や list_projects の絞り込みに使える値。 組織への登録ができるのは、role が admin または editor の組織。
- **List sample projects** (`tools.iceshore_list_samples.get`): 【認証不要】匿名（未ログイン）でも使える。サンプルのワークスペース（公式のサンプル・OSSのサンプルなど）の公開構成図の一覧を返す（ログイン時も同じ）。 用途: 新しい設計の参考事例、サンプルを土台にした作成。 list_projects との違い: list_projects は自分が閲覧権限を持つプロジェクト（サンプルを含まない）、本ツールはサンプルだけ。 ワークスペース: 既定はすべてのサンプルのワークスペース。workspace で1つに絞れる（一覧の先頭にサンプルのワークスペースの名前と id を出す）。 ページング: 既定は page=0 / itemperpage=24。 入力: page, itemperpage, workspace（すべて省略可）。 出力: 公開プロジェクトの id とタイトルの一覧。末尾に total / totalPages。
