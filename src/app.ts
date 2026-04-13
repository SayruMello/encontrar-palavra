import * as readline from 'readline';

interface Matrix {
  rows: string[][];
  selectedColumns: number[];
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt: string): Promise<string> {
  return new Promise(resolve => rl.question(prompt, resolve));
}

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

function displayMatrix(matrix: string[][]): void {
  console.log('\n╔═════════════════════════════╗');
  console.log('║ MATRIZ ATUAL:               ║');
  console.log('╠═════════════════════════════╣');
  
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
  
  console.log('╚═════════════════════════════╝\n');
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
  // Cada coluna selecionada vira uma linha
  const newMatrix: string[][] = [];
  
  for (const col of selectedColumns) {
    const newRow: string[] = [];
    // Extrair a coluna e criar uma nova linha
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
  if (selectedColumns.length === 0) {
    console.log('❌ Selecione pelo menos um coluna!');
    return false;
  }
  
  if (selectedColumns.length > matrix[0].length) {
    console.log(`❌ Não pode selecionar mais de ${matrix[0].length} colunas!`);
    return false;
  }
  
  for (const col of selectedColumns) {
    if (col < 0 || col >= matrix[0].length) {
      console.log(`❌ Coluna ${col} está fora do intervalo!`);
      return false;
    }
  }
  
  return true;
}

async function playGame(word: string): Promise<void> {
  const wordUpper = word.toUpperCase();
  let matrix = generateInitialMatrix(wordUpper);
  let iteration = 0;
  
  console.log(`\n🎯 Palavra para encontrar: ${wordUpper}`);
  console.log(`📏 Número de letras: ${wordUpper.length}\n`);
  
  while (true) {
    iteration++;
    console.log(`\n🔄 Iteração ${iteration}`);
    displayMatrix(matrix);
    
    const diagonal = readDiagonal(matrix);
    console.log(`📍 Diagonal lida: ${diagonal}`);
    
    if (diagonal === wordUpper) {
      console.log(`\n✅ SUCESSO! Você encontrou: ${diagonal}`);
      break;
    }
    
    // Solicitar seleção de colunas
    const columnInput = await question(
      `📌 Selecione as colunas (ex: 0 1 2 ou 0,1,2): `
    );
    
    let selectedColumns: number[] = [];
    
    if (columnInput.includes(',')) {
      selectedColumns = columnInput.split(',').map(c => parseInt(c.trim())).filter(n => !isNaN(n));
    } else {
      selectedColumns = columnInput.split(' ').map(c => c.trim()).filter(c => c !== '').map(c => parseInt(c)).filter(n => !isNaN(n));
    }
    
    if (!validateSelection(matrix, selectedColumns)) {
      continue;
    }
    
    matrix = processSelection(matrix, selectedColumns);
    
    if (matrix.length === 0 || matrix[0].length === 0) {
      console.log('❌ Seleção inválida resultou em matriz vazia!');
      break;
    }
  }
  
  rl.close();
}

async function main(): Promise<void> {
  console.log('╔═══════════════════════════════════════╗');
  console.log('║   ENCONTRAR PALAVRA - VERSÃO INTERATIVA║');
  console.log('╚═══════════════════════════════════════╝');
  
  const word = await question('\n🔤 Digite a palavra para encontrar: ');
  
  if (word.trim().length === 0) {
    console.log('❌ Palavra não pode estar vazia!');
    rl.close();
    return;
  }
  
  await playGame(word);
}

main().catch(console.error);
