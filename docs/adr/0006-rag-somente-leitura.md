# ADR 0006: RAG com ferramentas somente leitura e evidência citável

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Um RAG sobre literatura pode apresentar um artigo retratado como evidência atual e é alvo de prompt injection.

## Decisão

A LLM só usa ferramentas de leitura; a política editorial é aplicada antes e depois da geração; toda afirmação precisa de evidence_id existente e trecho correspondente.

## Consequências

Respostas mais curtas e mais abstenções, todas verificáveis.
