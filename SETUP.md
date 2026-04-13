# 🚀 Guia Completo de Execução

## Pré-requisitos

- **Node.js** v16+ instalado ([https://nodejs.org](https://nodejs.org))
- **npm** (vem com Node.js)

## Passo a Passo

### 1️⃣ Instalar Dependências

```bash
npm install
```

Isso instalará:
- `typescript` - Compilador TypeScript
- `@types/node` - Tipos para Node.js
- `ts-node` - Executor TypeScript direto (opcional)

### 2️⃣ Opção A - Executar Direto (sem compilar)

```bash
npm run dev
```

Usa TypeScript direto sem precisar compilar. Melhor para desenvolvimento.

### 2️⃣ Opção B - Compilar e Executar

```bash
# Compilar TypeScript para JavaScript
npm run build

# Executar o programa compilado
npm start
```

## 📝 Estrutura de Arquivos Gerada

```
encontrar-palavra/
├── src/
│   ├── app.ts          ← Programa interativo (PRINCIPAL)
│   └── demo.ts         ← Demonstração automática
├── dist/               ← Código compilado (criado por npm run build)
│   ├── app.js
│   └── demo.js
├── node_modules/       ← Dependências (criadas por npm install)
├── package.json        ← Configuração do projeto
├── tsconfig.json       ← Configuração TypeScript
├── README.md           ← Documentação
├── SETUP.md            ← Este arquivo
└── .gitignore         ← Arquivos a ignorar no Git
```

## 🎮 Como Jogar

### Versão Interativa (app.ts)

```bash
npm run dev
```

1. Digite a palavra que quer encontrar
2. Uma matriz aparecerá com as letras
3. Selecione as colunas que contêm as letras em ordem:
   - Separadas por espaço: `0 1 2 3`
   - Separadas por vírgula: `0,1,2,3`
4. As colunas viram linhas e você lê a diagonal
5. Repita até encontrar a palavra!

### Versão Demo (demo.ts)

```bash
npx ts-node src/demo.ts
```

Ou depois de compilar:

```bash
node dist/demo.js
```

Mostra exemplos automáticos sem interação.

## 🔧 Troubleshooting

### Erro: "command not found: npm"

- Instale Node.js de https://nodejs.org

### Erro: "Cannot find module 'typescript'"

```bash
npm install --save-dev typescript
```

### Erro: "EACCES: permission denied"

No Linux/Mac, tente:

```bash
sudo npm install
```

### Programa não executa

Verifique se o arquivo está correto:

```bash
npm run build
# Depois verificar dist/app.js existe
```

## 💡 Dicas Úteis

### Limpar compilação anterior

```bash
rm -rf dist
```

### Reinstalar dependências

```bash
rm -rf node_modules package-lock.json
npm install
```

### Verificar versão Node
```bash
node --version
npm --version
```

---

**Pronto para começar!** 🎉
