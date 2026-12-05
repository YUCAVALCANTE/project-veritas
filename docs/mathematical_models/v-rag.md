# V-RAG: recuperação verificável

<p align="center"><img src="../figuras/v-rag.png" alt="Fluxo do V-RAG" width="65%"></p>

## Fusão

```
RRF(d) = Σ_i 1 / (K + rank_i(d))
```

Combina listas lexical (BM25), vetorial e do grafo sem exigir escores na mesma escala; `K` é ajustado na validação.

## Etapas

| Etapa | Regra |
|---|---|
| Consulta | Normalizar intenção; identificar data, domínio e se é pergunta histórica |
| Recuperação | BM25 + vetores + expansão limitada do grafo; deduplicar versões |
| Status | Buscar o evento editorial: atualidade, escopo, conflito, cobertura |
| Contexto | Evidência relevante dentro do orçamento de tokens; nenhuma fonte sem permissão |
| Geração | JSON tipado: afirmações, `evidence_ids`, limitações, abstenções |
| Verificação | IDs existentes, trecho correspondente, data, política e suporte semântico (NLI) |
| Resposta | Evidências e aviso editorial; ambíguos vão para revisão |

O objetivo não é esconder artigos retratados, e sim impedir que apareçam **silenciosamente** como evidência atual. Numa pergunta
sobre a história de uma retratação, o artigo e o aviso são fontes legítimas, com status explícito. Nada de recomendação clínica.
