# ADR 0002: Armazenamento colunar como base; banco de grafos só com ganho medido

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Milhões de arestas de citação cabem em Parquet e arrays esparsos; um banco de grafos traz custo operacional.

## Decisão

Tabela de arestas com IDs inteiros densos, CSR para citados e CSC/CSR invertido para citantes, DuckDB e SciPy. Neo4j só se o benchmark E10 mostrar ganho.

## Consequências

Reprodutível localmente; consultas exploratórias complexas ficam mais trabalhosas no começo.
