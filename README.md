# 🎯 Encontrar Palavra - TypeScript

Um jogo interativo em TypeScript onde você encontra uma palavra selecionando colunas de uma matriz!

## 📋 Como Funciona

1. **Entrada**: Você digita a palavra que quer encontrar
2. **Geração de Matriz**: Uma matriz é criada com o alfabeto organizado em ordem
3. **Seleção de Colunas**: Você seleciona as colunas que contêm as letras em ordem
4. **Transformação**: As colunas selecionadas viram linhas
5. **Leitura Diagonal**: O resultado é lido na diagonal (1ª letra 1ª linha, 2ª letra 2ª linha, etc)
6. **Repetição**: O processo se repete até encontrar a palavra

## 🚀 Instalação

```bash
# Instalar dependências
npm install

# Compilar TypeScript
npm run build

# Ou rodar diretamente com ts-node
npm run dev
```

## 💾 Estrutura do Projeto

```
encontrar-palavra/
├── src/
│   └── app.ts          # Código principal
├── dist/               # Código compilado (após npm run build)
├── package.json        # Dependências
├── tsconfig.json       # Configuração TypeScript
└── README.md          # Este arquivo
```

## 📖 Exemplo de Uso

```
🎯 Palavra para encontrar: GATO
📏 Número de letras: 4

╔═════════════════════════════╗
║ MATRIZ ATUAL:               ║
║   │ 0 1 2 3                 ║
║───┼─────────────────────────║
║ 0 │ G A T O                 ║
║ 1 │ X G O A                 ║
║ 2 │ M O G T                 ║
║ 3 │ B Z P G                 ║
╚═════════════════════════════╝

📍 Diagonal lida: GXMB
📌 Selecione as colunas (ex: 0 1 2 ou 0,1,2): 0 1 2 3
```

## 🔧 Tecnologias

- **TypeScript 5.0+**
- **Node.js**
- **Readline (entrada/saída no terminal)**

## 📝 Notas Técnicas

- O programa funciona com palavras de qualquer tamanho
- As colunas selecionadas são transformadas em linhas
- A leitura é diagonal (do topo-esquerdo para baixo-direita)
- O programa continua até encontrar a palavra correta na diagonal

## 🎮 Exemplos de Entrada

- Separadas por espaço: `0 1 2 3`
- Separadas por vírgula: `0,1,2,3`

---

**Criado em TypeScript para explorar algoritmos e interação com terminal!**
