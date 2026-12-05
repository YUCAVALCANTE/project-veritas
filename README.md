<p align="center"><img src="docs/figuras/capa.png" alt="Grafo de evidências: um evento editorial, as citações que dependem dele, contextos, evidências e revisão" width="100%"></p>

<h1 align="center">Project Veritas</h1>

<p align="center"><b>Open Scientific Knowledge Integrity Engine</b><br>
Infraestrutura aberta para rastrear como retratações e correções se propagam pela literatura científica, com grafos temporais, NLP e RAG verificável.</p>

<p align="center">
<img alt="status" src="https://img.shields.io/badge/status-proposta%20de%20pesquisa-5856d6">
<img alt="início" src="https://img.shields.io/badge/in%C3%ADcio-jan%2F2028-007aff">
<img alt="v1.0" src="https://img.shields.io/badge/v1.0-dez%2F2028-34c759">
<img alt="licença" src="https://img.shields.io/badge/licen%C3%A7a-Apache%202.0-8e8e93">
</p>

<p align="center"><a href="https://yucavalcante.com/project-veritas/"><b>Página do projeto</b></a> · <a href="ROADMAP.md">Roadmap</a> · <a href="ARCHITECTURE.md">Arquitetura</a> · <a href="research/proposta/Project_Veritas_v0.1.docx">Proposta técnica (v0.1)</a></p>

> **Status: proposta de pesquisa (v0.1, dez/2026).** Este repositório guarda a concepção, a arquitetura e o plano. Ainda não há implementação, resultado experimental nem reivindicação de originalidade comprovada. O desenvolvimento começa em **janeiro de 2028**, depois da v1.0 do [Project Daedalus](https://github.com/YUCAVALCANTE/project-daedalus).

---

## O problema

Quando um artigo científico é retratado, as citações a ele não desaparecem. Outros trabalhos continuam a usá-lo, e a retratação não chega a todos os leitores, revisões e, hoje, sistemas de IA que respondem com base na literatura.

<p align="center"><img src="docs/figuras/reconhecimento-retratacao.png" alt="722 de 13.252 contextos de citação posteriores à retratação reconheceram a retratação, 5,4%" width="80%"><br>
<sub>Hsiao e Schneider (2022): em 13.252 contextos de citação escritos <b>depois</b> da retratação, só 722 (5,4%) mencionavam que o artigo citado tinha sido retratado. Biomedicina, dados até 2020; não é resultado do Veritas.</sub></p>

Mas nem toda citação a um artigo retratado é um problema: ela pode ser histórica, crítica ou sobre um método que não foi afetado. O desafio é **separar menção de dependência** e priorizar o que merece revisão humana.

> **Princípio central:** sinalizar necessidade de revisão não é afirmar falsidade, fraude, culpa individual ou invalidade de uma conclusão. O Veritas não emite selo de verdade científica.

## Pergunta central

> Em que medida uma arquitetura aberta de **grafos temporais**, **processamento de linguagem** e **recuperação verificável** consegue identificar e priorizar dependências científicas que merecem revisão após mudanças editoriais, com dados reais e rastreáveis?

| Hipótese | O que testar |
|---|---|
| **H1 · multifonte** | Reconciliar várias fontes aumenta a cobertura de eventos confirmados |
| **H2 · contexto** | O texto em volta da citação melhora a Precision@K da fila de revisão |
| **H3 · propagação** | Propagar só com evidência reduz alertas irrelevantes, comparado a percorrer o grafo inteiro |
| **H4 · RAG** | Verificar o status editorial no RAG reduz o uso de fontes retratadas como evidência, sem bloquear o uso crítico legítimo |
| **H5 · abstenção** | Classificação calibrada com abstenção melhora a precisão nos casos aceitos, com perda de cobertura medida |

As sete perguntas de pesquisa estão em [research/perguntas-e-hipoteses.md](research/perguntas-e-hipoteses.md).

## Os quatro motores

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura: Retraction Watch/Crossref, OpenAlex/OpenCitations e Europe PMC alimentam conectores, lakehouse e o grafo temporal de evidências; dele saem NLP de citações, motor de impacto e índice híbrido; tudo passa por verificação e chega a SDK/CLI, API/MCP e Research Workbench" width="80%"></p>

| Motor | O que faz | Pasta |
|---|---|---|
| **TEG** · Temporal Evidence Graph | Grafo dirigido de obras, versões, eventos editoriais e contextos, consultável por data de referência e data de conhecimento | [`temporal_graph/`](src/veritas/temporal_graph) |
| **SCA** · Semantic Citation Analysis | Extrai cada ocorrência de citação do XML (JATS) e classifica intenção, posição, reconhecimento da retratação e dependência, com abstenção | [`citation_nlp/`](src/veritas/citation_nlp) |
| **EPE** · Editorial Propagation Engine | Transforma um evento editorial numa fila de revisão auditável: prioriza contextos, não pessoas | [`propagation/`](src/veritas/propagation) |
| **V-RAG** · Verifiable GraphRAG | Busca híbrida (BM25 + vetores + grafo) com política editorial: toda afirmação aponta para um trecho; sem evidência, o sistema se abstém | [`retrieval/`](src/veritas/retrieval) · [`verification/`](src/veritas/verification) |

A matemática de cada motor está em [docs/mathematical_models/](docs/mathematical_models) e as decisões de arquitetura em [docs/adr/](docs/adr).

## Roadmap e prazos

Desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2028**. As etapas se sobrepõem e podem ser replanejadas; cada release só fecha quando cumpre o critério de aceite. O MVP de metadados e grafo já é útil antes do NLP e do RAG.

| Período | Release | Critério de aceite |
|---|---|---|
| jan – fev 2028 | **v0.1 Foundation** | Protocolo, licenças, fontes e amostra real |
| jan – mar 2028 | **v0.2 Data Engine** | Modelo canônico, ingestão e resolução de identidade |
| mar – mai 2028 | **v0.3 Temporal Graph** | Grafo temporal e consulta de relações e status |
| abr – jul 2028 | **v0.4 Citation Intelligence** | Classificação de contextos, corpus anotado e baselines |
| jun – ago 2028 | **v0.5 Review Engine** | Fila de revisão, ranking e validação humana |
| jul – set 2028 | **v0.6 Verified Retrieval** | V-RAG, política editorial e benchmark |
| out – nov 2028 | **v0.7 Developer Platform** | CLI, API e SDK |
| nov – dez 2028 | **v0.8 Workbench** | Interface de revisão |
| dez 2028 | **v1.0 Research Release** | Experimentos, código e relatório |

Detalhes, entregáveis e o primeiro sprint em [ROADMAP.md](ROADMAP.md). Cada release é um *milestone* no GitHub.

### Primeira entrega (Research Sprint 01, jan–fev 2028)

> Qual a cobertura de identificação e classificação temporal das citações diretas a uma coorte real de artigos biomédicos retratados, e quanto texto autorizado existe para revisão?

Até 500 retratações do Retraction Watch, com identificadores resolvidos, citantes recuperados no OpenAlex, classificação pré/pós-retratação e inventário de texto integral com licença. Sem NLP e sem RAG ainda: primeiro o grafo precisa ser confiável.

## Dados

| Fonte | Papel |
|---|---|
| [Retraction Watch / Crossref](https://gitlab.com/crossref/retraction-watch-data) | Coorte de eventos editoriais (CSV público, CC0) |
| [Crossref REST](https://api.crossref.org/works) | DOIs, relações de atualização e datas |
| [OpenAlex](https://help.openalex.org/access/snapshot/) | Grafo de citações (snapshot trimestral, CC0) |
| [OpenCitations](https://download.opencitations.net/) | Cobertura cruzada de citações |
| [Europe PMC](https://dev.europepmc.org/RestfulWebService) e [PMC OA](https://pmc.ncbi.nlm.nih.gov/tools/openftlist/) | Texto integral autorizado (XML JATS) para os contextos |

Escopo inicial: **literatura biomédica no PubMed, em inglês**, eventos de 2015–2022 e citantes até 2025. Só dados reais; textos filtrados por licença, sem contornar paywall. Dicionário em [docs/data_dictionary/](docs/data_dictionary).

## Validação

<p align="center"><img src="docs/figuras/protocolo-validacao.png" alt="Treino até 2022, validação 2023, teste 2024–2025" width="70%"></p>

* **Divisão temporal e por grupos**: treino até 2022, validação 2023, teste 2024–2025; obras e versões da mesma família nunca ficam em lados diferentes.
* **Corpus anotado**: 100 contextos para calibrar o manual, meta de 1.000–2.000 contextos reais, dois avaliadores e adjudicação.
* **Doze benchmarks (E01–E12)**: de fontes e identidade a RAG padrão × V-RAG e escala (10 mil a 1 milhão de arestas reais).
* **Métricas**: macro-F1, calibração (Brier, ECE), curva risco-cobertura, Precision@K, nDCG, suporte de afirmações e precisão de citações.

## Princípios

1. **Evidência localizável**: todo caso tem fonte, versão, hash e trecho; nenhuma afirmação com `evidence_id` inexistente.
2. **Contextos, não pessoas**: sem ranking de autores, instituições ou periódicos; linguagem neutra, contestação e correção.
3. **O modelo não dá veredito** ([ADR 0004](docs/adr/0004-modelos-nao-geram-vereditos.md)): probabilidades priorizam revisão humana; abstenção quando falta confiança.
4. **Tempo é parte do dado**: status editorial é um log de eventos consultado por data, não um campo verdadeiro/falso.
5. **Simples antes de complexo**: Python, Parquet, DuckDB e arrays esparsos; banco de grafos só com ganho medido.

## Estrutura

```
project-veritas/
├── research/          # pergunta, hipóteses, protocolo, revisão de literatura, proposta técnica
├── docs/              # arquitetura, ADRs, modelos matemáticos, dicionário, guia de anotação, página
├── configs/           # fontes, modelos e políticas editoriais (declarativo)
├── src/veritas/       # pacote Python, um subpacote por domínio (ainda só a estrutura)
│   ├── domain/  ingestion/  identity/  editorial/  provenance/
│   ├── temporal_graph/  citation_nlp/  propagation/  retrieval/  verification/
│   └── evaluation/  api/  cli/  mcp/
├── notebooks/  benchmarks/  apps/evidence_workbench/
├── tests/             # unit, integration, property_based, regression
└── data/              # fora do Git; só manifestos
```

## Stack prevista

Python · DuckDB · Polars · PyArrow/Parquet · SciPy (CSR/CSC) · NetworkX · lxml (seguro) · scikit-learn · PyTorch · Transformers (SciBERT/PubMedBERT) · BM25 · FAISS/pgvector · FastAPI · Pydantic · MLflow · Hypothesis · React · Cytoscape.js · MCP · Docker · GitHub Actions

## Como citar

Veja [CITATION.cff](CITATION.cff). Título científico preliminar: *Veritas: An Open, Temporal Evidence Graph Framework for Retraction-Aware Citation Analysis and Verifiable Scientific Retrieval.*

## Referências principais

* Hsiao e Schneider (2022). [Continued use of retracted papers](https://doi.org/10.1162/qss_a_00155). *Quantitative Science Studies*.
* Bar-Ilan e Halevi (2017). [Post retraction citations in context](https://doi.org/10.1007/s11192-017-2242-0). *Scientometrics*.
* Cohan et al. (2019). [Structural Scaffolds for Citation Intent Classification](https://aclanthology.org/N19-1361/). *NAACL*.
* Wadden et al. (2020). [Fact or Fiction: Verifying Scientific Claims](https://aclanthology.org/2020.emnlp-main.609/). *EMNLP*.
* Edge et al. (2024). [From Local to Global: A Graph RAG Approach](https://arxiv.org/abs/2404.16130).

Lista completa e protocolo de revisão em [research/revisao-literatura.md](research/revisao-literatura.md).

---

Apache 2.0 (código próprio; dados e dependências têm licenças próprias) · Yury Cavalcante · [yucavalcante.com](https://yucavalcante.com) · [LinkedIn](https://www.linkedin.com/in/yucavalcante/)
