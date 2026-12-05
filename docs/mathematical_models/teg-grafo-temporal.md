# TEG: grafo temporal de evidências

```
G(t, k) = (V, E, X) filtrado por validade e conhecimento
```

`t` é a data de referência editorial e `k` o instante de conhecimento (ingestão). Se A cita B, a aresta aponta A → B; para achar
quem pode precisar de revisão depois de um evento em B, o motor percorre o **índice reverso**. Citar não implica depender.

| Relação | Semântica |
|---|---|
| `CITES` | Citação bibliográfica declarada |
| `HAS_VERSION` | Obra e versão (não é duplicata) |
| `UPDATES` / `RETRACTS` | Aviso editorial sobre a obra ou versão |
| `HAS_CONTEXT` | Ocorrência da citação no texto |
| `MENTIONS` / `USES_METHOD` | Rótulo semântico inferido ou revisado, com confiança |
| `SUPPORTS` / `CONTRASTS` | Relação entre afirmação e evidência; não prova verdade |
| `DERIVED_FROM` | Proveniência de artefatos (W3C PROV) |

## Travessia reversa limitada (pseudocódigo)

```python
def candidates(event, graph, as_of, max_depth=2):
    root = resolve_target(event)
    queue = deque([(root, 0, [])])
    visited = set()
    while queue:
        node, depth, path = queue.popleft()
        if depth >= max_depth or (node, depth) in visited:
            continue
        visited.add((node, depth))
        for edge in graph.incoming(node, as_of=as_of):
            new_path = path + [edge.id]
            yield edge.citing_id, new_path
            queue.append((edge.citing_id, depth + 1, new_path))
```

O grafo bibliográfico não é sempre um DAG (versões, citações recíprocas, erros de data): o conjunto de visitados por estado e o
limite de profundidade evitam laços.

| Operação | Custo |
|---|---|
| Construção da adjacência | `O(V + E)` após agrupamento; ordenação `O(E log E)` |
| BFS | `O(V_visitados + E_visitadas)` |
| Filtro por intervalo | Busca binária `O(log n + k)` |

## Datas como intervalos

Uma data com precisão anual é um intervalo, não 1º de janeiro. Citação **pós-retratação inequívoca** só se o limite inferior da
data do citante for maior que o limite superior do evento; sobreposição ou data ausente → **indeterminado**. Publicar depois da
retratação não prova que o autor sabia dela ao escrever.

## Status editorial

| Estado | Comportamento |
|---|---|
| Sem evento conhecido | Informar a cobertura; não afirmar ausência de problemas |
| Corrigido | Mostrar aviso e escopo; a obra não fica inválida |
| Expressão de preocupação | Sinalizar sem presumir desfecho |
| Retratado / parcial | Aviso, data, fonte e escopo |
| Reinstalado | Preservar a retratação histórica e a mudança |
| Conflitante / desconhecido | Não resolver sozinho; enviar para revisão |
