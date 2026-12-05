# ADR 0007: Nenhuma otimização compilada sem perfil de desempenho

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Reescrever em Rust antes de saber onde está o gargalo gasta tempo.

## Decisão

Migração via PyO3 só com profiler, benchmark reprodutível e teste de equivalência.

## Consequências

A versão Python continua como referência.
