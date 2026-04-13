/**
 * Testes Unitários - Encontrar Palavra
 * Para rodar: npx ts-node src/tests.ts
 */

export {};

// ============================================================================
// FUNÇÕES UTILITÁRIAS DE TESTES
// ============================================================================

interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

const results: TestResult[] = [];

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

function assertEqual<T>(actual: T, expected: T, message?: string): void {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      message || `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
    );
  }
}

function test(name: string, fn: () => void): void {
  try {
    fn();
    results.push({ name, passed: true });
    console.log(`✅ ${name}`);
  } catch (error) {
    results.push({
      name,
      passed: false,
      error: error instanceof Error ? error.message : String(error)
    });
    console.log(`❌ ${name}`);
    if (error instanceof Error) console.log(`   ${error.message}\n`);
  }
}

// ============================================================================
// FUNÇÕES A TESTAR
// ============================================================================

function generateInitialMatrix(word: string): string[][] {
  const n = word.length;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  
  // Criar matriz n x n preenchida com alfabeto em ordem
  // Fórmula: matriz[linha][coluna] = alfabeto[linha * n + coluna]
  const matrix: string[][] = [];
  
  for (let i = 0; i < n; i++) {
    const row: string[] = [];
    for (let j = 0; j < n; j++) {
      // Substituir diagonal com a palavra
      if (j === i) {
        row.push(word[i]);
      } else {
        // Preenchimento alfabético: cada posição recebe uma letra do alfabeto
        const letterIndex = (i * n + j) % alphabet.length;
        row.push(alphabet[letterIndex]);
      }
    }
    matrix.push(row);
  }
  
  return matrix;
}

function readDiagonal(matrix: string[][]): string {
  let diagonal = '';
  for (let i = 0; i < Math.min(matrix.length, matrix[0].length); i++) {
    if (i < matrix.length && i < matrix[i].length) {
      diagonal += matrix[i][i];
    }
  }
  return diagonal;
}

function processSelection(matrix: string[][], selectedColumns: number[]): string[][] {
  const newMatrix: string[][] = [];
  
  for (const col of selectedColumns) {
    const newRow: string[] = [];
    for (let row = 0; row < matrix.length; row++) {
      if (col < matrix[row].length) {
        newRow.push(matrix[row][col]);
      }
    }
    newMatrix.push(newRow);
  }
  
  return newMatrix;
}

function validateSelection(matrix: string[][], selectedColumns: number[]): boolean {
  if (selectedColumns.length === 0) return false;
  if (selectedColumns.length > matrix[0].length) return false;
  
  for (const col of selectedColumns) {
    if (col < 0 || col >= matrix[0].length) return false;
  }
  
  return true;
}

// ============================================================================
// TESTES
// ============================================================================

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           TESTES UNITÁRIOS - ENCONTRAR PALAVRA         ║');
console.log('║    Com preenchimento alfabético ordenado              ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

// --- Teste 1: Geração de Matriz ---
console.log('📌 Grupo 1: Geração de Matriz (Alfabética)');
console.log('─'.repeat(56) + '\n');

test('Deve gerar matriz 1x1 para palavra com 1 letra', () => {
  const matrix = generateInitialMatrix('A');
  assert(matrix.length === 1, 'Deve ter 1 linha');
  assert(matrix[0].length === 1, 'Deve ter 1 coluna');
  assertEqual(matrix[0][0], 'A', 'Diagonal deve conter A');
});

test('Deve gerar matriz 3x3 para palavra OLA com alfabeto correto', () => {
  const matrix = generateInitialMatrix('OLA');
  assert(matrix.length === 3, 'Deve ter 3 linhas');
  assert(matrix[0].length === 3, 'Deve ter 3 colunas');
  assertEqual(readDiagonal(matrix), 'OLA', 'Diagonal deve ser OLA');
  
  // Verificar preenchimento alfabético
  assertEqual(matrix[0][1], 'B', 'Posição [0][1] deve ser B');
  assertEqual(matrix[1][0], 'D', 'Posição [1][0] deve ser D');
  assertEqual(matrix[2][1], 'E', 'Posição [2][1] deve ser E');
});

test('Deve gerar matriz 5x5 para HELLO com preenchimento alfabético correto', () => {
  const matrix = generateInitialMatrix('HELLO');
  assert(matrix.length === 5, 'Deve ter 5 linhas');
  assert(matrix[0].length === 5, 'Deve ter 5 colunas');
  assertEqual(readDiagonal(matrix), 'HELLO', 'Diagonal deve ser HELLO');
  
  // Verificar alguns preenchimentos
  assertEqual(matrix[0][1], 'B', '[0][1] = B');
  assertEqual(matrix[0][2], 'C', '[0][2] = C');
  assertEqual(matrix[1][0], 'F', '[1][0] = F');
  assertEqual(matrix[2][2], 'L', '[2][2] = L (diagonal)');
});

test('Deve gerar matriz para word vazia', () => {
  const matrix = generateInitialMatrix('');
  assert(matrix.length === 0, 'Deve ter 0 linhas para palavra vazia');
});

test('Deve gerar matriz 4x4 para GATO com padrão correto', () => {
  const matrix = generateInitialMatrix('GATO');
  
  // Verificar diagonal
  assertEqual(matrix[0][0], 'G', 'Diagonal [0][0] = G');
  assertEqual(matrix[1][1], 'A', 'Diagonal [1][1] = A');
  assertEqual(matrix[2][2], 'T', 'Diagonal [2][2] = T');
  assertEqual(matrix[3][3], 'O', 'Diagonal [3][3] = O');
  
  // Verificar preenchimentos alfabéticos
  assertEqual(matrix[0][1], 'B', '[0][1] = B');
  assertEqual(matrix[0][2], 'C', '[0][2] = C');
  assertEqual(matrix[0][3], 'D', '[0][3] = D');
  assertEqual(matrix[1][0], 'E', '[1][0] = E');
  assertEqual(matrix[1][2], 'J', '[1][2] = J');
  assertEqual(matrix[1][3], 'K', '[1][3] = K');
});

// --- Teste 2: Leitura de Diagonal ---
console.log('\n📌 Grupo 2: Leitura de Diagonal');
console.log('─'.repeat(56) + '\n');

test('Deve ler diagonal correta de matriz 2x2', () => {
  const matrix = [['A', 'B'], ['C', 'D']];
  assertEqual(readDiagonal(matrix), 'AD', 'Diagonal deve ser AD');
});

test('Deve ler diagonal de matriz 3x3', () => {
  const matrix = [['G', 'A', 'T'], ['X', 'G', 'O'], ['M', 'O', 'G']];
  assertEqual(readDiagonal(matrix), 'GGG', 'Diagonal deve ser GGG');
});

test('Deve ler diagonal correta de matriz retangular', () => {
  const matrix = [['A', 'B', 'C'], ['D', 'E', 'F']];
  assertEqual(readDiagonal(matrix), 'AE', 'Diagonal deve ser AE');
});

// --- Teste 3: Processamento de Seleção ---
console.log('\n📌 Grupo 3: Processamento de Seleção (Colunas → Linhas)');
console.log('─'.repeat(56) + '\n');

test('Deve transformar colunas em linhas corretamente', () => {
  const matrix = [
    ['A', 'B', 'C'],
    ['D', 'E', 'F'],
    ['G', 'H', 'I']
  ];
  const result = processSelection(matrix, [0, 1, 2]);
  
  assertEqual(result[0], ['A', 'D', 'G'], 'Linha 0 deve ser coluna 0');
  assertEqual(result[1], ['B', 'E', 'H'], 'Linha 1 deve ser coluna 1');
  assertEqual(result[2], ['C', 'F', 'I'], 'Linha 2 deve ser coluna 2');
});

test('Deve selecionar colunas em ordem diferente', () => {
  const matrix = [
    ['A', 'B', 'C'],
    ['D', 'E', 'F'],
    ['G', 'H', 'I']
  ];
  const result = processSelection(matrix, [1, 0, 2]);
  
  assertEqual(result[0], ['B', 'E', 'H'], 'Primeira deve ser coluna 1');
  assertEqual(result[1], ['A', 'D', 'G'], 'Segunda deve ser coluna 0');
});

test('Deve selecionar apenas algumas colunas', () => {
  const matrix = [
    ['A', 'B', 'C', 'D'],
    ['E', 'F', 'G', 'H']
  ];
  const result = processSelection(matrix, [0, 2]);
  
  assert(result.length === 2, 'Deve ter 2 linhas');
  assertEqual(result[0], ['A', 'E'], 'Primeira linha deve ser coluna 0');
  assertEqual(result[1], ['C', 'G'], 'Segunda linha deve ser coluna 2');
});

// --- Teste 4: Validação de Seleção ---
console.log('\n📌 Grupo 4: Validação de Seleção');
console.log('─'.repeat(56) + '\n');

test('Deve rejeitar seleção vazia', () => {
  const matrix = [['A', 'B'], ['C', 'D']];
  const valid = validateSelection(matrix, []);
  assert(!valid, 'Seleção vazia deve ser inválida');
});

test('Deve rejeitar seleção com índice fora dos limites', () => {
  const matrix = [['A', 'B'], ['C', 'D']];
  const valid = validateSelection(matrix, [0, 5]);
  assert(!valid, 'Índice 5 está fora dos limites');
});

test('Deve rejeitar seleção com índice negativo', () => {
  const matrix = [['A', 'B'], ['C', 'D']];
  const valid = validateSelection(matrix, [-1, 0]);
  assert(!valid, 'Índice negativo deve ser inválido');
});

test('Deve aceitar seleção válida', () => {
  const matrix = [['A', 'B', 'C'], ['D', 'E', 'F']];
  const valid = validateSelection(matrix, [0, 1, 2]);
  assert(valid, 'Seleção válida deve passar');
});

// --- Teste 5: Integração Completa ---
console.log('\n📌 Grupo 5: Integração Completa');
console.log('─'.repeat(56) + '\n');

test('Deve completar ciclo com palavra GATO usando alfabeto', () => {
  const word = 'GATO';
  const matrix = generateInitialMatrix(word);
  
  assert(readDiagonal(matrix) === word, 'Diagonal inicial deve ser a palavra');
  
  // Simular seleção de todas as colunas
  const newMatrix = processSelection(matrix, [0, 1, 2, 3]);
  assert(newMatrix.length === 4, 'Deve ter 4 linhas após processamento');
});

test('Deve manter dimensões corretas após múltiplas transformações', () => {
  let matrix = generateInitialMatrix('ABC');
  assert(matrix.length === 3 && matrix[0].length === 3, 'Inicial: 3x3');
  
  matrix = processSelection(matrix, [0, 1, 2]);
  assert(matrix.length === 3 && matrix[0].length === 3, 'Após 1ª transformação: 3x3');
  
  matrix = processSelection(matrix, [0, 1, 2]);
  assert(matrix.length === 3 && matrix[0].length === 3, 'Após 2ª transformação: 3x3');
});

// ============================================================================
// RELATÓRIO FINAL
// ============================================================================

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║                    RELATÓRIO FINAL                      ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

const passed = results.filter(r => r.passed).length;
const total = results.length;
const percentage = Math.round((passed / total) * 100);

console.log(`✅ Testes Passados: ${passed}/${total}`);
console.log(`📊 Taxa de Sucesso: ${percentage}%\n`);

if (passed === total) {
  console.log('🎉 TODOS OS TESTES PASSARAM!');
} else {
  console.log('❌ Alguns testes falharam:');
  results
    .filter(r => !r.passed)
    .forEach(r => console.log(`   - ${r.name}: ${r.error}`));
}

console.log('\n' + '═'.repeat(56) + '\n');
