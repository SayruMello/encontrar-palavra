# 📚 Exemplos de Uso e Cenários

## 🎯 Como o Algoritmo Funciona

### Conceito Base

1. **Entrada**: Uma palavra (ex: "GATO")
2. **Matriz Inicial**: 4x4 com **alfabeto em ordem**, diagonal principal = "GATO"
3. **Preenchimento Alfabético**: Fórmula: `matriz[i][j] = alfabeto[i * n + j]` (exceto na diagonal)
4. **Seleção**: Escolher colunas que têm as letras corretas
5. **Transformação**: Colunas viram linhas
6. **Diagonal**: Ler letra 0 da linha 0, letra 1 da linha 1, etc.
7. **Repetição**: Até chegar no resultado

### Exemplo Detalhado: GATO (4 letras)

**Fórmula de Preenchimento**: `matriz[linha][coluna] = alfabeto[linha * n + coluna]` (quando não é diagonal)

```
Alfabeto: A(0), B(1), C(2), D(3), E(4), F(5), G(6), H(7), ...

📍 MATRIZ INICIAL (4x4)
   0 1 2 3
 0 G B C D     G=diagonal, B=alf[1], C=alf[2], D=alf[3]
 1 E A J K     E=alf[4], A=diagonal, J=alf[9], K=alf[10]
 2 I F T L     I=alf[8], F=alf[5], T=diagonal, L=alf[11]
 3 M G N O     M=alf[12], G=alf[6], N=alf[13], O=diagonal

Diagonal atual: G + A + T + O = GATO ✅ ENCONTRADO!

Mas se a seleção for incorreta:
👉 Seleciona colunas: 0 1 2 3
   Coluna 0 vira linha 0: G, E, I, M
   Coluna 1 vira linha 1: B, A, F, G
   Coluna 2 vira linha 2: C, J, T, N
   Coluna 3 vira linha 3: D, K, L, O

📍 MATRIZ APÓS TRANSFORMAÇÃO (4x4)
   0 1 2 3
 0 G E I M
 1 B A F G
 2 C J T N
 3 D K L O

Diagonal: G + A + T + O = GATO ✅ (Mantém a palavra!)
```

### Exemplo: OLA (3 letras)

```
Alfabeto: A(0), B(1), C(2), D(3), E(4), ...

📍 MATRIZ INICIAL (3x3)
   0 1 2
 0 O B C     O=diagonal, B=alf[1], C=alf[2]
 1 D L E     D=alf[3], L=diagonal, E=alf[4]
 2 F G A     F=alf[5], G=alf[6], A=diagonal

Diagonal: O + L + A = OLA ✅ JÁ ESTÁ!

Padrão por coluna:
- Coluna 0: O, D, F (diagonal + alfabeto[3] + alfabeto[5])
- Coluna 1: B, L, G (alfabeto[1] + diagonal + alfabeto[6])
- Coluna 2: C, E, A (alfabeto[2] + alfabeto[4] + diagonal)
```

### Exemplo: HELLO (5 letras)

```
📍 MATRIZ INICIAL (5x5)
   0 1 2 3 4
 0 H B C D E
 1 F E L O P
 2 J K L M N
 3 O S R L T
 4 X Y Z U O

Diagonal: H + E + L + L + O = HELLO ✅
```

## 🎮 Exemplos de Entrada

### Palavras Recomendadas para Testes

| Palavra | Letras | Dificuldade | Descrição |
|---------|--------|-------------|-----------|
| GATO | 4 | ⭐ Fácil | Comum, 4 letras, 4 colunas |
| OLA | 3 | ⭐ Fácil | Rápido, 3 letras, 3 colunas |
| LIVRO | 5 | ⭐⭐ Médio | 5 letras, 5 colunas, mais combinações |
| COMPUTADOR | 10 | ⭐⭐⭐ Difícil | Muitas letras! |

### Padrões de Seleção

```typescript
// PADRÃO 1: Seleção em ordem
Entrada: 0 1 2 3
Significado: Tomar coluna 0, depois 1, depois 2, depois 3

// PADRÃO 2: Seleção com vírgula
Entrada: 0,1,2,3
Significado: Mesmo que acima, apenas separador diferente

// PADRÃO 3: Seleção parcial
Entrada: 0 2
Significado: Tomar apenas coluna 0 e 2 (pula colunas 1 e 3)

// PADRÃO 4: Seleção reordenada
Entrada: 3 1 0 2
Significado: Tomar coluna 3 como primeira linha, depois 1, 0, 2
```

## 🧠 Lógica Passo a Passo

### Step 1: Validação de Entrada

```typescript
Entrada: "0 1 2 3"
Validações:
  ✓ Não vazia?
  ✓ Número válido?
  ✓ Dentro dos limites da matriz?
```

### Step 2: Processamento de Colunas

```typescript
Matriz Original:
[
  [G, B, C, D],
  [E, A, J, K],
  [I, F, T, L],
  [M, G, N, O]
]

Seleção [0, 1, 2, 3]:

Extrai coluna 0: [G, E, I, M] → Linha 0 da nova matriz
Extrai coluna 1: [B, A, F, G] → Linha 1 da nova matriz
Extrai coluna 2: [C, J, T, N] → Linha 2 da nova matriz
Extrai coluna 3: [D, K, L, O] → Linha 3 da nova matriz

Resultado: Nova matriz com essas linhas
```

### Step 3: Leitura de Diagonal

```typescript
Matriz:
[
  [G, E, I, M],
  [B, A, F, G],
  [C, J, T, N],
  [D, K, L, O]
]

Lê posição [i][i] para cada linha:
[0][0] = G
[1][1] = A
[2][2] = T
[3][3] = O

Resultado: GATO ✅
```

## 💾 Casos de Uso

### Caso 1: Teste Rápido
```bash
Entrada: OLA (3 letras)
Saída: Matriz 3x3 com OLA na diagonal
Uso: Teste rápido (geralmente resolve em 1-2 iterações)
```

### Caso 2: Jogo Interativo
```bash
Entrada: HELLO (5 letras)
Saída: Matriz 5×5 com HELLO na diagonal
Uso: Entretenimento, exploração lógica
```

### Caso 3: Desafio Grande
```bash
Entrada: COMPUTADOR (10 letras)
Saída: Matriz 10×10 com COMPUTADOR na diagonal
Uso: Desafio de lógica e paciência
```

## 🔄 O Que Muda Entre Iterações

### Iteração 1
- Matriz: n×n com diagonal = palavra
- Diagonal: **Já mostra a palavra!** (preenchimento especial)
- Seleção: Qualquer combinação de n colunas
- Resultado: Nova matriz n×n

### Iteração 2+
- Matriz: Do tamanho da seleção anterior (geralmente n×n)
- Diagonal: Depende da seleção anterior
- Seleção: Para obter a palavra novamente
- Resultado: Eventualmente converge à palavra

## 📊 Padrão Alfabético 5×5

```
Para 5 colunas (padrão do usuário):

Coluna 0: A, F, K, P, U, Z (cada 5ª letra começando de A)
Coluna 1: B, G, L, Q, V     (cada 5ª letra começando de B)
Coluna 2: C, H, M, R, W     (cada 5ª letra começando de C)
Coluna 3: D, I, N, S, X     (cada 5ª letra começando de D)
Coluna 4: E, J, O, T, Y     (cada 5ª letra começando de E)
```

Isso é exatamente o padrão de preenchimento: cada coluna j recebe as letras nos índices `j, j+5, j+10, j+15, ...`

## 📊 Análise de Complexidade

```
n = número de letras da palavra

Espaço: O(n²) - matriz n x n
Tempo por iteração: O(n²) - processar cada célula
Iterações até convergência: Máximo O(n)

Complexidade Total: O(n³)
```

## 🎓 Conceitos Aprendidos

- ✅ Manipulação de matrizes
- ✅ Transformação de estruturas (colunas → linhas)
- ✅ Leitura diagonal
- ✅ Entrada/saída interativa
- ✅ Validação de entrada
- ✅ TypeScript e Node.js

---

**Divirta-se explorando!** 🚀
