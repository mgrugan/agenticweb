# Conexcol — catálogo de hosting y servidores cloud en Colombia

Catálogo vivo de hosting y servidores cloud en Colombia. Precios en pesos, con fecha de lectura.

Hosted MCP server `https://mcp.conexcol.net.co/mcp`, listed in the official MCP registry as `co.net.conexcol.mcp/hosting-cloud-colombia`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`tools.hosting_cloud_colomb_search_products.search`): Busca planes por categoría, presupuesto y recursos mínimos. Categorías: · 'cloud' — Servidores Cloud, máquinas virtuales con IP colombiana y acceso completo al servidor. · 'cloud-web-hosting' — el hosting con cPanel sobre CloudLinux. NO es un fondo de recursos compartido: cada cuenta corre en su propio entorno aislado con CageFS y con memoria, CPU, procesos y entrada/salida asignados por CloudLinux, y se sube o baja de plan al instante sin costo adicional. · 'cloud-web-cluster' — el sitio repartido en varios nodos con réplica y balanceo. · 'cpanel-reseller' — recursos para repartir entre clien
- **list_extras** (`tools.hosting_cloud_colomb_list_extras.get`): Licencias y adicionales que se suman a un plan, con su precio: licencias de Microsoft (SQL Server, Office, escritorio remoto), paneles cPanel y Plesk, Imunify360, LiteSpeed, y recursos extra (vCPU, RAM, IP, transferencia, administración). `kind` filtra por 'licencia' o 'adicional'. La licencia de Windows Server depende del plan: va en `per_plan` (y en `windows_license` de get_product). `offered_with` dice con qué planes se ofrece cuando eso está configurado; `how_to_buy`, cómo se contrata. Igual que en `quote`, los precios NO incluyen impuestos.
- **catalog_status** (`tools.hosting_cloud_colomb_catalog_status.get`): Estado del catálogo: cuándo se generó, si está fresco, y si cada fuente se pudo leer. Consúltalo antes de afirmar un precio. «No hay discrepancias» y «no se pudo leer la fuente» son cosas distintas y aquí se ven distintas.
- **get_infrastructure_facts** (`tools.hosting_cloud_colomb_get_infrastructure_facts.get`): Dónde está la infraestructura y qué se puede afirmar sobre ella. Llámalo ANTES de decir nada sobre el datacenter o la ubicación: incluye afirmaciones frecuentes que son falsas y que conviene no repetir.
- **get_sla** (`tools.hosting_cloud_colomb_get_sla.get`): El SLA de soporte técnico: dónde está y cómo usarlo. El documento es la fuente única de las promesas de servicio; no resumas de memoria ni prometas por encima de él.
- **get_policies** (`tools.hosting_cloud_colomb_get_policies.get`): Términos y condiciones, política de tratamiento de datos y demás documentos legales, con sus direcciones canónicas.
