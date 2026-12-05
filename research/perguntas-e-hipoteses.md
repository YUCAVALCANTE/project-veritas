# Perguntas e hipóteses

**Pergunta central:** em que medida uma arquitetura aberta de grafos temporais, processamento de linguagem e recuperação verificável
consegue identificar e priorizar dependências científicas que merecem revisão após mudanças editoriais, com dados reais e rastreáveis?

| ID | Pergunta secundária |
|---|---|
| RQ01 | Qual a cobertura e a concordância entre fontes de eventos editoriais? |
| RQ02 | Como reconstruir relações citante–citado e versões sem duplicação? |
| RQ03 | NLP melhora a identificação de dependência relevante em relação à regra de citação direta? |
| RQ04 | A modelagem temporal reduz erros de classificação pré/pós-retratação? |
| RQ05 | Propagar com evidência melhora a priorização em relação à distância no grafo? |
| RQ06 | RAG com verificação editorial reduz respostas sustentadas por fontes inadequadas? |
| RQ07 | Quais os custos, limites de cobertura, vieses e condições de transferência para outros domínios? |

| Hipótese | Teste |
|---|---|
| H1 | Reconciliação multifonte melhora a cobertura de eventos confirmados |
| H2 | Contexto textual melhora a Precision@K da fila de revisão |
| H3 | Propagação condicionada à evidência reduz alertas irrelevantes |
| H4 | Verificação editorial no RAG reduz o uso de fontes retratadas como suporte, sem suprimir o uso crítico |
| H5 | Classificação calibrada com abstenção melhora a precisão nos casos aceitos, com perda de cobertura medida |

## Benchmarks

| ID | Comparação | Resultado investigado |
|---|---|---|
| E01 | Retraction Watch × Crossref × união | Cobertura e conflitos |
| E02 | Exato × resolução probabilística | Recall e falsos merges |
| E03 | Grafo simples × temporal | Elegibilidade e data |
| E04 | Regra × TF-IDF × encoder | Classificação de contexto |
| E05 | Encoder simples × multitarefa | Ganho das tarefas auxiliares |
| E06 | Citação direta × ranking semântico | Precision@K de revisão |
| E07 | 1 salto × 2 saltos com evidência | Ganho e custo transitivo |
| E08 | BM25 × vetorial × híbrido | Recuperação |
| E09 | RAG padrão × V-RAG | Suporte, status e abstenção |
| E10 | DuckDB × CSR/CSC × banco de grafos | Tempo, RAM e escala |
| E11 | Corpus elegível × ocultação controlada | Sensibilidade à ausência |
| E12 | Domínio inicial × outro domínio | Generalização |

**Gates obrigatórios:** nenhum caso publicado sem fonte e versão; nenhuma afirmação com `evidence_id` inexistente; nenhuma
violação de licença ou temporalidade nos testes; artefatos reproduzíveis; relatório de cobertura e ausências. Metas de F1 e
latência são fixadas depois do piloto e antes do teste final. Resultado negativo também é publicado.
