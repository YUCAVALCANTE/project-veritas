# Roadmap

Plano de desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2028**, depois da v1.0 do Project Daedalus
(dez/2027). Os prazos são estimativas, não promessa: dependem de licenças, capacidade de anotação e dos resultados anteriores.
Mudanças de pergunta, dados, divisão, métricas ou arquitetura são registradas em ADR/RFC antes do teste final.

<p align="center"><img src="docs/figuras/roadmap.png" alt="Cronograma de 12 meses" width="85%"></p>

| Mês do projeto | Calendário |
|---|---|
| 1–2 | jan – fev 2028 |
| 3–5 | mar – mai 2028 |
| 6–9 | jun – set 2028 |
| 10–12 | out – dez 2028 |

## Releases

### v0.1 Foundation · jan – fev 2028

**Critério de aceite:** Protocolo, licenças, fontes e amostra real.

- [ ] Protocolo de pesquisa registrado e versionado
- [ ] Auditoria de licenças por fonte
- [ ] Amostra de viabilidade: até 500 retratações com manifesto, hash e seed
- [ ] Matriz de evidências da literatura

### v0.2 Data Engine · jan – mar 2028

**Critério de aceite:** Modelo canônico, ingestão e identidade.

- [ ] Conectores Retraction Watch, Crossref e OpenAlex com manifesto
- [ ] Modelo canônico em Parquet (bronze/silver)
- [ ] Resolução DOI/PMID/PMCID em camadas, com aliases e quarentena
- [ ] Fusões reversíveis com evidência registrada

### v0.3 Temporal Graph · mar – mai 2028

**Critério de aceite:** TEG e consulta de relações e status.

- [ ] Grafo de citações em CSR/CSC com índice reverso
- [ ] Status editorial como projeção de log de eventos (as_of, known_at)
- [ ] Classificação pré/pós-retratação por intervalos de data
- [ ] Testes de propriedade: idempotência, deduplicação, travessia limitada

### v0.4 Citation Intelligence · abr – jul 2028

**Critério de aceite:** SCA, corpus anotado e baselines.

- [ ] Parser JATS seguro (sem entidades externas) e extração de contextos
- [ ] Manual de anotação e 100 contextos de calibração
- [ ] Baselines B0–B3 (regra, TF-IDF, encoder científico, multitarefa)
- [ ] Calibração e curva risco-cobertura

### v0.5 Review Engine · jun – ago 2028

**Critério de aceite:** EPE, ranking e validação humana.

- [ ] Fila de revisão com razões explícitas
- [ ] Heurística de prioridade e segundo salto exploratório
- [ ] Precision@K e nDCG com revisores
- [ ] Contestação e histórico de decisões

### v0.6 Verified Retrieval · jul – set 2028

**Critério de aceite:** V-RAG, política editorial e benchmark.

- [ ] Busca híbrida BM25 + vetores + grafo com RRF
- [ ] Política editorial antes e depois da geração
- [ ] Saída JSON com evidence_ids verificados e abstenção
- [ ] Benchmark E09: RAG padrão × V-RAG

### v0.7 Developer Platform · out – nov 2028

**Critério de aceite:** CLI, API e SDK.

- [ ] SDK Python e CLI
- [ ] API FastAPI versionada (OpenAPI)
- [ ] Servidor MCP somente leitura

### v0.8 Workbench · nov – dez 2028

**Critério de aceite:** Interface de revisão.

- [ ] Evidence Workbench (React + Cytoscape.js)
- [ ] Tabela alternativa ao grafo, teclado e contraste
- [ ] Registro de decisão com justificativa

### v1.0 Research Release · dez 2028

**Critério de aceite:** Experimentos, código e relatório.

- [ ] Teste final 2024–2025
- [ ] Relatório reproduzível e artigo
- [ ] Release no PyPI e documentação

## Research Sprint 01 (jan – fev 2028)

**Pergunta:** qual a cobertura de identificação e classificação temporal das citações diretas a uma coorte real de artigos
biomédicos retratados, e quanto texto autorizado está disponível para revisão?

| ID | Tarefa | Entregável |
|---|---|---|
| S01 | Registrar protocolo | Critérios versionados |
| S02 | Fixar CSV e amostra do Retraction Watch | Manifesto, hash e data |
| S03 | Mapear fontes | Dicionário e schemas |
| S04 | Resolver identificadores | Aliases e quarentena |
| S05 | Recuperar citantes | Arestas com fonte e cobertura |
| S06 | Classificar pré/pós-retratação | Teste de precisão de data |
| S07 | Verificar elegibilidade textual | Inventário de licença e ausência |
| S08 | Extrair contextos JATS | Trechos permitidos e posições |
| S09 | Revisar amostra | Consistência e erros |
| S10 | Publicar baseline | CLI, testes, manifesto e relatório |

**Definition of Done:** registros com fonte e snapshot, ambiguidades preservadas, denominadores explícitos e relatório que separa
relação bibliográfica de contexto interpretado. Nenhuma conclusão sobre intenção ou invalidade com base só no grafo.

## Publicações previstas

A natureza temporal do conhecimento científico · engenharia de dados para literatura científica · grafos de evidência bitemporais ·
o significado de uma citação · a matemática da priorização de revisão · incerteza e abstenção em NLP · RAG com integridade
editorial · benchmarking de grafos científicos · engenharia de contexto e proveniência · Veritas como infraestrutura aberta.

## Riscos principais

| Risco | Prob. / impacto | Mitigação |
|---|---|---|
| Cobertura incompleta | alta / alto | Combinar fontes e reportar denominadores |
| Fusão incorreta de registros | média / alto | Correspondência exata primeiro, revisão, reversibilidade |
| Texto indisponível | alta / alto | Fila de ausência; nunca inventar trecho |
| Falso alerta reputacional | média / crítico | Linguagem neutra, evidência e contestação |
| Licenças incompatíveis | média / alto | Filtro por versão e auditoria |
| Vazamento temporal | alta / crítico | Cortes, grupos, snapshots e protocolo |
| Rótulos inconsistentes | alta / alto | Manual, dupla anotação e adjudicação |
| Afirmação sem suporte no RAG | alta / alto | Validação, abstenção e evidência |
