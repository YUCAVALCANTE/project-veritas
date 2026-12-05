# Arquitetura

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura lógica" width="80%"></p>

A primeira implementação é um **monólito modular em Python**, com fronteiras de domínio e interfaces de armazenamento,
recuperação, classificação e política editorial. As interfaces gráficas usam as mesmas operações da CLI e do SDK. **Nenhum modelo
de linguagem altera registros editoriais ou decisões humanas.**

## Camadas de dados

<p align="center"><img src="docs/figuras/lakehouse.png" alt="Bronze, silver, gold e experimentos" width="60%"></p>

| Camada | Conteúdo |
|---|---|
| **Bronze** | XML, JSON e CSV originais, com hash, versão da fonte e licença |
| **Silver** | Modelo canônico: identidade, versões, eventos e contextos; registros em quarentena |
| **Gold** | Grafo temporal, contextos elegíveis, vetores, avaliações e filas de revisão |

Uma fonte indisponível não apaga o histórico nem vira "sem retratação": o sistema mostra a informação como desatualizada ou
desconhecida. Dados restritos (inclusive embeddings de textos com licença limitada) não são publicados por padrão.

## Módulos (`src/veritas/`)

| Módulo | Responsabilidade |
|---|---|
| `domain` | Entidades e contratos: Work, WorkVersion, Identifier, EditorialEvent, CitationEdge, CitationContext, Claim, Assessment, ReviewCase |
| `ingestion` | Conectores com manifesto, hash, licença e controle de taxa |
| `identity` | Resolução DOI/PMID/PMCID em camadas; SAME_WORK × IS_VERSION_OF; fusões reversíveis |
| `editorial` | Status editorial como projeção de um log de eventos, por `as_of` e `known_at` |
| `provenance` | Fonte, hash e transformação de cada artefato (modelo W3C PROV) |
| `temporal_graph` | **TEG**: grafo dirigido em CSR/CSC, índice reverso, travessia limitada |
| `citation_nlp` | **SCA**: parser JATS e classificação de contextos com calibração e abstenção |
| `propagation` | **EPE**: fila de revisão priorizada e caminhos auditáveis |
| `retrieval` · `verification` | **V-RAG**: busca híbrida, política editorial, verificação de afirmações |
| `evaluation` | Divisões, métricas, benchmarks E01–E12 e intervalos por bootstrap agrupado |
| `api` · `cli` · `mcp` | FastAPI, linha de comando e ferramentas MCP somente leitura |

## Decisões (ADRs)

| ADR | Decisão |
|---|---|
| [0001](docs/adr/0001-python-modular.md) | Python e monólito modular antes de microsserviços |
| [0002](docs/adr/0002-armazenamento-colunar.md) | Armazenamento colunar como base; banco de grafos só com ganho medido |
| [0003](docs/adr/0003-identidade-independente-do-nlp.md) | Identidade e status editorial independentes do NLP |
| [0004](docs/adr/0004-modelos-nao-geram-vereditos.md) | Modelos probabilísticos não geram vereditos |
| [0005](docs/adr/0005-dados-e-licencas-versionados.md) | Dados e licenças controlados por versão |
| [0006](docs/adr/0006-rag-somente-leitura.md) | RAG com ferramentas somente leitura e evidência citável |
| [0007](docs/adr/0007-otimizacao-so-com-perfil.md) | Nenhuma otimização compilada sem perfil de desempenho |

## Superfícies de produto

| Superfície | Para quem | Quando |
|---|---|---|
| **Core** (biblioteca) | Pesquisadores e desenvolvedores | v0.2 em diante |
| **CLI** | Processamento em lote | v0.2 em diante |
| **API / SDK / MCP** | Integrações, bibliotecas, editoras | v0.7 |
| **Evidence Workbench** | Revisão humana | v0.8 |

<p align="center"><img src="docs/figuras/workbench-conceitual.png" alt="Mockup conceitual do Evidence Workbench, sem resultados reais" width="75%"><br>
<sub>Mockup conceitual: entidades abstratas, nenhum resultado empírico.</sub></p>

### API candidata

| Endpoint | Contrato |
|---|---|
| `GET /v1/works/{id}/status` | Status, avisos, data, fontes, cobertura |
| `GET /v1/works/{id}/citations` | Arestas paginadas, direção, versão |
| `POST /v1/reviews/search` | Coorte, as_of, profundidade, orçamento |
| `GET /v1/reviews/{id}` | Caso, contexto, caminhos, limites |
| `POST /v1/reviews/{id}/decision` | Decisão humana autenticada e justificativa |
| `POST /v1/answers` | Pergunta, corpus, data, evidências e abstenção |
| `GET /v1/runs/{id}` | Manifesto, versões e métricas |

### SDK pretendido (ainda não existe)

```python
from veritas import EvidenceGraph

graph = EvidenceGraph.from_manifest("corpus-manifest.json")
report = graph.analyze(
    doi=doi_from_real_cohort,  # obtido da base real
    as_of="2025-12-31",
    max_depth=1,
    include_citation_context=True,
    policy="review-priority-v1",
)
report.export("review_report.json")
```

Ferramentas MCP previstas: `get_editorial_status`, `find_citing_works`, `get_citation_context`, `trace_evidence_path`,
`search_review_cases` e `verify_claim`. O agente não altera decisões humanas nem status editorial.

## Segurança

Parser XML sem DTD/entidades externas e com limites de tamanho e profundidade (XXE); conectores com allowlist, timeout e controle
de taxa (SSRF); conteúdo recuperado tratado como dado, nunca como instrução (prompt injection); segredos fora do repositório; logs
sem texto protegido.
