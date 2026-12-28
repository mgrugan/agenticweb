# Confere NFS-e

NFS-e Nacional (Brasil): rejeições, NT 009, NBS/cClassTrib/cIndOp e cálculo oficial da CBS e do IBS

Hosted MCP server `https://conferenfse.com.br/mcp`, listed in the official MCP registry as `br.com.conferenfse/confere-nfse`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **O que muda com a NT 009** (`tools.confere_nfse_restrita_vs_producao.get`): Compara as regras de rejeição do leiaute atual (Anexo I v1.01) com as da NT 009, em produção desde 08/12/2026: regras novas, alteradas e que deixam de valer. Sem argumentos, lista tudo; com 'codigo', mostra o texto dos dois leiautes; com 'grupo_ou_campo' (IBSCBS, vAjusteBC, Tomador…), filtra.
