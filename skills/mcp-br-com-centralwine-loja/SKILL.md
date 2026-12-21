# Central Wine

Vinhos e empório (Cotia-SP): preço e estoque reais, pedido aprovado pelo cliente. Só maiores de 18.

Hosted MCP server `https://centralwine.com.br/mcp/site`, listed in the official MCP registry as `br.com.centralwine/loja`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gift kits** (`tools.loja_kits.get`): Kits e presentes montados pela Central Wine.
- **Capabilities** (`tools.loja_capacidades.get`): O que este MCP faz: cada ferramenta com requer_login e os escopos, o OAuth (a descoberta, o registro, a revogação) e as formas de pagamento
- **Store info** (`tools.loja_descobrir_loja.get`): A loja: Central Wine (a dona, a URL do MCP, os domínios), a retirada em Cotia, a entrega pelo CEP e as moedas (BRL e USD)
- **Catalog** (`tools.loja_catalogo.get`): O catálogo da Central Wine com estoque, por categoria (a busca é opcional), com o preço e o link
