/**
 * Versão não-interativa para testes e demonstração do algoritmo
 * Mostra passo a passo como o algoritmo funciona
 */

export {};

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

function displayMatrix(matrix: string[][], title: string = 'MATRIZ'): void {
  console.log(`\n╔═══════════════════════════╗`);
  console.log(`║ ${title.padEnd(27, ' ')}║`);
  console.log(`╠═══════════════════════════╣`);
  
  // Mostrar índices das colunas
  let headerLine = '║   │ ';
  for (let j = 0; j < matrix[0].length; j++) {
    headerLine += `${j} `;
  }
  headerLine += '║';
  console.log(headerLine);
  console.log('║───┼─' + '─'.repeat(matrix[0].length * 2 - 1) + '║');
  
  // Mostrar linhas
  for (let i = 0; i < matrix.length; i++) {
    let line = `║ ${i} │ ${matrix[i].join(' ')} ║`;
    console.log(line);
  }
  
  console.log('╚═══════════════════════════╝');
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

// ============================================================================
// DEMONSTRAÇÃO
// ============================================================================

function demonstrate(): void {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║  DEMONSTRAÇÃO: ENCONTRAR PALAVRA EM MATRIZ                 ║');
  console.log('║  Com preenchimento alfabético ordenado                    ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  
  // Exemplo 1: Palavra "GATO"
  console.log('\n\n📌 EXEMPLO 1: Encontrando a palavra "GATO"');
  console.log('═'.repeat(60));
  
  let word = 'GATO';
  let matrix = generateInitialMatrix(word);
  
  console.log(`\n🎯 Palavra alvo: ${word}`);
  console.log(`📏 Número de letras: ${word.length}`);
  console.log('\n📋 Índices das colunas (conforme padrão alfabético):');
  console.log('   Coluna 0: G (diagonal), E, I, M');
  console.log('   Coluna 1: B, A (diagonal), J, N');
  console.log('   Coluna 2: C, F, T (diagonal), O');
  console.log('   Coluna 3: D, G, K, O (diagonal)');
  
  // Iteração 1
  console.log('\n\n🔄 ITERAÇÃO 1');
  displayMatrix(matrix, 'MATRIZ INICIAL');
  console.log('\n📍 Lendo diagonal: ' + readDiagonal(matrix));
  
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📌 Selecionando colunas: [0, 1, 2, 3]');
  console.log('(Cada coluna vira uma linha na próxima matriz)\n');
  
  // Iteração 2
  matrix = processSelection(matrix, [0, 1, 2, 3]);
  console.log('🔄 ITERAÇÃO 2');
  displayMatrix(matrix, 'APÓS TRANSFORMAÇÃO');
  const diagonal2 = readDiagonal(matrix);
  console.log('\n📍 Lendo diagonal: ' + diagonal2);
  
  if (diagonal2 === word) {
    console.log('\n✅ ENCONTRADO!');
  }
  
  // Exemplo 2: Palavra "OLA"
  console.log('\n\n\n📌 EXEMPLO 2: Encontrando a palavra "OLA"');
  console.log('═'.repeat(60));
  
  word = 'OLA';
  matrix = generateInitialMatrix(word);
  
  console.log(`\n🎯 Palavra alvo: ${word}`);
  console.log(`📏 Número de letras: ${word.length}`);
  console.log('\n📋 Padrão alfabético (3 colunas):');
  console.log('   Coluna 0: O (diagonal), D');
  console.log('   Coluna 1: B, L (diagonal)');
  console.log('   Coluna 2: C, E, A (diagonal)');
  
  console.log('\n🔄 ITERAÇÃO 1');
  displayMatrix(matrix, 'MATRIZ INICIAL');
  console.log('\n📍 Lendo diagonal: ' + readDiagonal(matrix));
  
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📌 Selecionando colunas: [0, 1, 2]');
  
  matrix = processSelection(matrix, [0, 1, 2]);
  console.log('\n🔄 ITERAÇÃO 2');
  displayMatrix(matrix, 'APÓS TRANSFORMAÇÃO');
  const diagonal3 = readDiagonal(matrix);
  console.log('\n📍 Lendo diagonal: ' + diagonal3);
  
  if (diagonal3 === word) {
    console.log('\n✅ ENCONTRADO!');
  }
  
  // Exemplo 3: Palavra com mais letras "HELLO"
  console.log('\n\n\n📌 EXEMPLO 3: Encontrando a palavra "HELLO"');
  console.log('═'.repeat(60));
  
  word = 'HELLO';
  matrix = generateInitialMatrix(word);
  
  console.log(`\n🎯 Palavra alvo: ${word}`);
  console.log(`📏 Número de letras: ${word.length}`);
  
  console.log('\n🔄 ITERAÇÃO 1');
  displayMatrix(matrix, 'MATRIZ INICIAL (5x5)');
  console.log('\n📍 Lendo diagonal: ' + readDiagonal(matrix));
  
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📌 Selecionando colunas: [0, 1, 2, 3, 4]');
  
  matrix = processSelection(matrix, [0, 1, 2, 3, 4]);
  console.log('\n🔄 ITERAÇÃO 2');
  displayMatrix(matrix, 'APÓS TRANSFORMAÇÃO');
  const diagonal4 = readDiagonal(matrix);
  console.log('\n📍 Lendo diagonal: ' + diagonal4);
  
  console.log('\n\n' + '═'.repeat(60));
  console.log('✨ Demonstração concluída!');
  console.log('═'.repeat(60) + '\n');
}

demonstrate();
