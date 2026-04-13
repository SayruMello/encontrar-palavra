# 🌐 Encontrar Palavra - Website Local

Um jogo interativo em website para encontrar palavras selecionando colunas de matrizes!

## 🚀 Como Usar

### Opção 1: Usando o Servidor Node.js (Recomendado)

```bash
# 1. Abra o terminal na pasta do projeto
cd c:\Users\TEMP.IFPI.002\Documents\encontrar\ palavra

# 2. Inicie o servidor
node server.js

# 3. Abra no navegador
# http://localhost:3000
```

### Opção 2: Abrir Diretamente (Sem Servidor)

Você pode abrir o arquivo `index.html` diretamente no navegador:
- Duplo-clique em `index.html`
- Ou arraste o arquivo para o navegador

## 📋 Estrutura dos Arquivos

```
encontrar-palavra/
├── index.html          ← Página do aplicativo
├── style.css           ← Estilos e design
├── script.js           ← Lógica do jogo
├── server.js           ← Servidor local Node.js
├── package.json        ← Dependências
├── README.md           ← Documentação
└── ...outros arquivos
```

## 🎮 Como Jogar

1. **Digite uma palavra** (ex: GATO, OLA, HELLO)
2. **Clique em "Começar Jogo"**
3. **Veja a matriz** com letras alfabéticas ordenadas
4. **Selecione as colunas** que contêm as letras corretas
5. **Clique em "Confirmar Seleção"**
6. **Leia a diagonal** - se for a palavra, você ganhou! 🎉

## 📝 Exemplo: GATO

```
Matriz 4×4:
   0 1 2 3
 0 G B C D
 1 E A J K
 2 I F T L
 3 M G N O

Diagonal lida: G + A + T + O = GATO ✅

Se selecionar [0, 1, 2, 3]:
   0 1 2 3
 0 G E I M
 1 B A F G
 2 C J T N
 3 D K L O

Diagonal: G + A + T + O = GATO ✅ (Found!)
```

## 🎨 Recursos Visuais

- ✅ Interface moderna e responsiva
- ✅ Cores intuitivas (diagonal em amarelo)
- ✅ Botões interativos e visuais
- ✅ Matriz bem formatada com índices
- ✅ Tela de vitória animada
- ✅ Funciona em desktop e mobile

## 🔧 Requisitos

- **Node.js** v12+ (apenas para usar o servidor)
- **Navegador moderno** (Chrome, Firefox, Edge, Safari)

## 📱 Responsividade

O site funciona perfeitamente em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (até 480px)

## ⚙️ Configuração

Não precisa de configuração! Basta executar o servidor ou abrir o HTML.

Se quiser mudar a porta do servidor, edite `server.js`:
```javascript
const PORT = 3000; // Mude para outra porta se necessário
```

## 💡 Dicas

- Use palavras com 3-5 letras para começar
- Palavras maiúsculas são automaticamente convertidas
- Limite: até 20 letras por palavra
- Máximo 1 palavra por vez

## 🐛 Troubleshooting

### Erro: "Cannot find module"
```bash
npm install
```

### Porta 3000 já está em uso
Edite `server.js` e mude para outra porta, ex: 3001

### CORS Error
Abra o arquivo `index.html` diretamente no navegador sem servidor

## 📊 Padrão Alfabético

Para uma palavra com n letras, a matriz é n×n:

- **Diagonal**: Contém a palavra
- **Outros**: Preenchidos com alfabeto em ordem
- **Fórmula**: `matriz[i][j] = alfabeto[i*n + j]`

Exemplo com 5 colunas:
```
Coluna 0: A, F, K, P, U
Coluna 1: B, G, L, Q, V
Coluna 2: C, H, M, R, W
Coluna 3: D, I, N, S, X
Coluna 4: E, J, O, T, Y
```

## 🎓 Conceitos Educacionais

- Manipulação de matrizes
- Estruturas de dados
- Transformação (colunas → linhas)
- Leitura diagonal
- Web development (HTML/CSS/JS)

## 📝 Arquivo server.js

Servidor HTTP simples que:
- Serve arquivos estáticos
- Suporta MIME types corretos
- Tratamento de erros
- Cache control
- Segurança contra directory traversal

## 🎯 Próximas Ideias

- [ ] Modo multiplayer
- [ ] Rankings de velocidade
- [ ] Temas escuro/claro
- [ ] Histórico de jogos
- [ ] Gerador de palavras aleatórias
- [ ] Dificuldades variadas

---

**Aproveite o jogo!** 🎉
