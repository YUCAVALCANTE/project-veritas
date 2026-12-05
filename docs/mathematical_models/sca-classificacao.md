# SCA: classificação semântica de citações

<p align="center"><img src="../figuras/pipeline-sca.png" alt="Pipeline do SCA" width="75%"></p>

A unidade é a **ocorrência** da citação (elemento `xref ref-type="bibr"` do JATS), não o par de obras.

| Dimensão | Rótulos |
|---|---|
| Função retórica | contextualização, uso de método, comparação de resultado, outra, indeterminada |
| Posição | apoio, contraste/crítica, menção neutra, indeterminada |
| Reconhecimento do evento | explícito, não observado no contexto, indeterminado |
| Dependência | material para a conclusão, possível, não material, indeterminada |

"Não observado" não significa que o autor desconhecia a retratação.

## Perda multitarefa

```
L = Σ_j λ_j · CE(y_j, p_j) · m_j
```

Cada tarefa `j` tem peso `λ_j`, entropia cruzada e máscara `m_j` para exemplos sem anotação daquela dimensão.

| Baseline | Informação |
|---|---|
| B0 · regra | Citação direta + relação temporal, sem NLP |
| B1 · TF-IDF + regressão logística | Texto local, seção, indicadores explícitos |
| B2 · encoder científico (SciBERT/PubMedBERT) | Trecho, seção e título citado |
| B3 · encoder multitarefa | Intenção, reconhecimento e dependência em cabeças distintas |
| B4 · com grafo | Vizinhança disponível no corte temporal |
| B5 · LLM com saída estruturada | Comparação exploratória, com custo e auditoria |

Probabilidades calibradas (temperature scaling ou isotônica); abaixo do limiar, **abstenção** e revisão. Relatar curva
risco-cobertura, não só F1.
