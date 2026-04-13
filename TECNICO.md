# 🏗️ Arquitetura e Documentação Técnica

## 📐 Arquitetura do Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    ENTRADA DO USUÁRIO                    │
│              (Palavra + Seleção de Colunas)              │
└──────────────────────┬──────────────────────────────────┘
                       │
           ┌───────────▼────────────┐
           │ GERADOR DE MATRIZ      │
           │ (Alfabeto + Diagonal)  │
           └───────────┬────────────┘
                       │
           ┌───────────▼────────────┐
           │ EXIBIÇÃO DA MATRIZ     │
           │ (Console Formatado)    │
           └───────────┬────────────┘
                       │
           ┌───────────▼────────────┐
           │ LEITURA DIAGONAL       │
           │ (Validação Win/Loss)   │
           └───────────┬────────────┘
                       │
        ┌──────────────┴──────────────┐
        │                             │
    [GANHOU?]                     [NÃO]
        │                             │
       YES                    ┌───────▼─────────┐
        │                     │ COLETA ENTRADA  │
        │                     │ (Seleção Cols)  │
        │                     └───────┬─────────┘
        │                             │
        │                     ┌───────▼─────────┐
        │                     │ PROCESSAMENTO   │
        │                     │ (Colunas→Linhas)│
        │                     └───────┬─────────┘
        │                             │
        │                         [LOOP]
        │                             │
        ▼                             ▼
   [RESULTADO]                   [Matriz 2]
```

## 🔌 Estrutura de Dados

### Matriz Principal
```typescript
type Matrix = string[][];

Exemplo (GATO - 4×4):
[
  ['G', 'B', 'C', 'D'],
  ['E', 'A', 'J', 'K'],
  ['I', 'F', 'T', 'L'],
  ['M', 'G', 'N', 'O']
]
```

### Seleção de Colunas
```typescript
type ColumnSelection = number[];

Exemplo:
[0, 1, 2, 3]  // Índices das colunas selecionadas
```

## 🔧 Funções Principais

### 1. `generateInitialMatrix(word: string): string[][]`

**Descrição**: Gera uma matriz n×n com a palavra na diagonal e alfabeto em ordem

**Entrada**: 
- `word`: string (ex: "GATO")

**Saída**:
- Matriz n×n onde n = word.length
- Diagonal principal contém a palavra
- Demais posições preenchidas com alfabeto em ordem

**Fórmula de Preenchimento**:
```typescript
Para cada linha i de 0 a n:
  Para cada coluna j de 0 a n:
    Se i == j:
      matriz[i][j] = word[i]  // Diagonal = palavra
    Senão:
      índice = (i * n + j) % 26
      matriz[i][j] = alfabeto[índice]  // Preenchimento alfabético ordenado
```

**Exemplo para GATO (n=4)**:
- matriz[0][1] = alfabeto[0*4+1] = alfabeto[1] = B
- matriz[1][0] = alfabeto[1*4+0] = alfabeto[4] = E
- matriz[2][3] = alfabeto[2*4+3] = alfabeto[11] = L

### 2. `processSelection(matrix: string[][], selectedColumns: number[]): string[][]`

**Descrição**: Transforma as colunas selecionadas em linhas

**Entrada**:
- `matrix`: Matriz atual
- `selectedColumns`: Índices das colunas a usar

**Saída**:
- Nova matriz com tamanho selectedColumns.length × original.length

**Lógica**:
```
novaMatriz = []
Para cada coluna em selectedColumns:
  novaLinha = []
  Para cada linha da matriz original:
    Extrair matriz[linha][coluna]
    Adicionar à novaLinha
  Adicionar novaLinha à novaMatriz
```

### 3. `readDiagonal(matrix: string[][]): string`

**Descrição**: Lê a diagonal principal da matriz

**Entrada**:
- `matrix`: Matriz atual

**Saída**:
- String com os elementos da diagonal

**Lógica**:
```
diagonal = ""
Para i de 0 a min(linhas, colunas):
  Se i < linhas E i < colunas[i].length:
    diagonal += matriz[i][i]
Retornar diagonal
```

### 4. `validateSelection(matrix: string[][], selectedColumns: number[]): boolean`

**Descrição**: Valida se a seleção de colunas é válida

**Validações**:
- ✓ Não pode estar vazia
- ✓ Não pode ter mais colunas que a matriz
- ✓ Os índices devem estar dentro dos limites

**Retorna**: true se válido, false caso contrário

## 🎯 Fluxo de Execução

```
1. main()
   ├─ Mostrar título
   ├─ Pedir palavra
   └─ playGame(palavra)

2. playGame(palabra)
   ├─ Gerar matriz
   ├─ Loop até encontrar:
   │  ├─ displayMatrix()
   │  ├─ readDiagonal()
   │  ├─ Se achou → Encerrar
   │  ├─ Senão:
   │  │  ├─ Pedir seleção de colunas
   │  │  ├─ Validar seleção
   │  │  └─ processSelection()
   │  └─ [volta ao loop]
   └─ Encerrar readline
```

## 📦 Dependências

```json
{
  "dependencies": {},
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "ts-node": "^10.0.0"
  }
}
```

### Explicação:
- **typescript**: Compilador TypeScript
- **@types/node**: Definições de tipos para Node.js
- **ts-node**: Executa TypeScript diretamente sem compilar

## 🔍 Tratamento de Erros

```typescript
1. Palavra vazia
   → Mostrar mensagem e encerrar

2. Seleção vazia
   → Pedir novamente

3. Índice fora dos limites
   → Mostrar erro e pedir novamente

4. Seleção resulta em matriz vazia
   → Detectar e pedir outra seleção

5. Leitura com matriz defeituosa
   → Validação de limites antes de acessar
```

## 🧪 Casos de Teste

### Teste 1: Palavra com 3 letras
```
Input: "OLA"
Esperado: Matriz 3x3, encontrar "OLA" na diagonal
```

### Teste 2: Palavra com 1 letra
```
Input: "A"
Esperado: Matriz 1x1, ganhar imediatamente
```

### Teste 3: Entrada inválida
```
Input: "" (vazio)
Esperado: Erro + encerramento
```

### Teste 4: Seleção inválida
```
Input: "100" (fora dos limites)
Esperado: Erro + pedir nova seleção
```

## 📈 Performance

### Análise de Complexidade

```
Generator: O(n²)
Display:   O(n²)
Processamento: O(n²)
Validação: O(n)

Por iteração: O(n²)
Total com k iterações: O(k·n²)

Tipicamente k ≈ 2-5 iterações
Logo: Prático para n até ~50
```

### Otimizações Possíveis

1. **Memoização**: Cachear operações repetidas
2. **Lazy Loading**: Gerar matriz sob demanda
3. **Paralelização**: Processar colunas em paralelo (complexo para este caso)

## 🔐 Segurança

- ✅ Validação de entrada obrigatória
- ✅ Limites de array verificados
- ✅ Sem acesso a filesystem
- ✅ Sem chamadas HTTP
- ✅ Sem injections possíveis

---

**Documentação Técnica Completa** 📚
