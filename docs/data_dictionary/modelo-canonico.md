# Modelo canônico

| Entidade | Chave e atributos essenciais |
|---|---|
| `Work` | work_id; título; domínio; tipo; data e precisão da data |
| `WorkVersion` | version_id; work_id; tipo de versão; hash; licença; fonte |
| `Identifier` | namespace; valor normalizado; obra; intervalo de validade |
| `EditorialEvent` | event_id; tipo; original_id; notice_id; data; precisão; fonte; status |
| `CitationEdge` | citing_id; cited_id; fonte; observado_em; data de publicação |
| `CitationContext` | context_id; citing_version; ref_id; seção; trecho permitido; offset |
| `Claim` | claim_id; contexto/versão; posição; texto permitido; tipo |
| `Assessment` | rótulos; probabilidade; modelo; versão; decisão humana |
| `Provenance` | source_uri; checksum; acquired_at; pipeline_version; licença |
| `ReviewCase` | caso; evento; caminhos; justificativa; status; histórico |

## Resolução de identidade em camadas

1. Correspondência exata DOI/PMID/PMCID e tabelas explícitas de equivalência.
2. Candidatos por título normalizado, ano e autor, quando necessário.
3. Pontuação com limiar de alta precisão, fila de ambiguidade e revisão.

Distinguir `SAME_WORK` de `IS_VERSION_OF`; o aviso editorial nunca é fundido com o artigo original. Toda fusão é reversível e
registra método, candidatos rejeitados e evidência. Nunca unir registros só por título parecido.

## Qualidade

| Controle | Critério |
|---|---|
| Identidade | Unicidade por namespace e alias; conflitos em quarentena |
| Temporal | Precisão explícita; ano desconhecido nunca vira data exata |
| Integridade | Arestas apontam para nós existentes ou stubs marcados |
| Licença | Permissão verificada antes de indexar e redistribuir |
| Proveniência | Fonte, hash e transformação em cada resultado |
| Idempotência | Reprocessar reproduz contagens; publicação atômica |
