# EPE: priorização de revisão

<p align="center"><img src="../figuras/fluxo-epe.png" alt="Fluxo de um evento editorial até a revisão" width="55%"></p>

## Prioridade de um citante

```
S(c) = w_d · d(c) + w_a · a(c) + w_t · t(c) + w_e · e(c),   w ≥ 0,  Σ w = 1
```

* `d`: dependência material estimada
* `a`: ausência de reconhecimento observada
* `t`: elegibilidade temporal
* `e`: qualidade e escopo da evidência

`S` ordena inspeções; **não** é probabilidade de fraude nem medida de qualidade científica. Casos sem texto vão para uma fila
própria de incerteza.

## Caminhos mais longos (exploratório)

```
S(path) = γ^(k−1) · Π q(e_i),   0 ≤ γ ≤ 1
```

`k` é o número de arestas e `q` a relevância calibrada de cada dependência. O agregador usa o **máximo** entre caminhos (não a
soma), para não contar rotas correlacionadas várias vezes.

| Cenário | Tratamento |
|---|---|
| Citação crítica explícita | Mostrar status; não priorizar automaticamente |
| Método não afetado | Registrar escopo |
| Resultado retratado usado como evidência | Prioridade candidata alta, sujeita à revisão |
| Sem texto autorizado | Mostrar a relação e a ausência de contexto |
| Retratação posterior ao citante | Não é citação pós-retratação |
