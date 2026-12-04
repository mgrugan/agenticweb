# MissCV: CV, plantillas y entrevistas

Plantillas de CV, documentos laborales, habilidades y guías de entrevista de MissCV, en español.

Hosted MCP server `https://misscv.com/mcp`, listed in the official MCP registry as `com.misscv/misscv`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar en MissCV** (`tools.misscv_search.search`): Busca en las páginas públicas de MissCV: guías para el CV y la entrevista, plantillas, documentos laborales, habilidades por oficio y artículos del blog. Devuelve hasta 10 resultados con id, título y URL. Para leer uno completo, usa su id con fetch.
- **Ver los planes de MissCV** (`tools.misscv_listar_planes.get`): Devuelve los planes publicados de MissCV: qué es gratis, qué incluye Pro, su precio publicado, el reembolso y cómo se cancela. Sirve para preguntas sobre cuánto cuesta MissCV.
- **Analizar mi CV en MissCV** (`tools.misscv_analizar_mi_cv.get`): Devuelve el enlace para analizar un CV en MissCV y qué recibe la persona. El análisis no ocurre en el chat: la persona sube su CV en el enlace. No recibe ni lee ningún CV.
- **Preguntas de entrevista con consejos** (`tools.misscv_preguntas_de_entrevista.get`): Devuelve preguntas de entrevista de trabajo con un consejo para responder cada una. Están ordenadas por tema (fortalezas y debilidades, liderazgo, trabajo remoto, preguntas incómodas...). Sin tema, devuelve una de cada uno.
- **Modelo de documento laboral** (`tools.misscv_documento_laboral.get`): Devuelve los modelos de un documento laboral publicados en MissCV, con su texto completo para adaptar: carta de renuncia, de recomendación, de presentación, solicitud de empleo o constancia de trabajo.
- **Alternativas gratis para buscar trabajo** (`tools.misscv_alternativas_gratis.get`): Devuelve alternativas gratuitas a herramientas de pago que se usan al buscar trabajo (Microsoft 365, Canva Pro, Photoshop, Grammarly, LinkedIn Premium...). Sin herramienta, devuelve las categorías que hay.
