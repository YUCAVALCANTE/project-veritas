# ADR 0001: Python e monólito modular antes de microsserviços

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

O projeto é de pesquisa, com uma pessoa desenvolvendo; microsserviços adicionariam operação sem ganho.

## Decisão

Python 3.11+, um pacote com fronteiras de domínio e contratos tipados. Serviços separados só quando houver necessidade medida.

## Consequências

Iteração rápida e testes simples; as fronteiras permitem separar módulos depois.
