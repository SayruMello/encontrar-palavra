import * as readline from 'readline';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

type Matrix = string[][];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt: string): Promise<string> {
  return new Promise(resolve => rl.question(prompt, resolve));
}

function createMatrix(rows: number, cols: number): Matrix {
  const matrix: Matrix = [];

  for (let row = 0; row < rows; row++) {
    const line: string[] = [];
    for (let col = 0; col < cols; col++) {
      // Cada linha tem 5 letras, com padrão cíclico para facilitar a visualização.
      const letterIndex = (row * cols + col) % ALPHABET.length;
      line.push(ALPHABET[letterIndex]);
    }
    matrix.push(line);
  }

  return matrix;
}

function displayMatrix(matrix: Matrix): void {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║            MATRIZ ATUAL                ║');
  console.log('╠════════════════════════════════════════╣');

  const cols = matrix[0].length;
  let headerLine = '║   │ ';
  for (let j = 0; j < cols; j++) {
    headerLine += `${j.toString().padStart(2, ' ')} `;
  }
  headerLine += '║';
  console.log(headerLine);
  console.log('║───┼─' + '─'.repeat(cols * 3 - 1) + '║');

  for (let i = 0; i < matrix.length; i++) {
    const rowText = matrix[i].map(letter => letter.padStart(2, ' ')).join(' ');
    console.log(`║ ${i.toString().padStart(2, ' ')} │ ${rowText} ║`);
  }

  console.log('╚════════════════════════════════════════╝\n');
}

function readDiagonal(matrix: Matrix): string {
  const length = Math.min(matrix.length, matrix[0].length);
  let diagonal = '';

  for (let index = 0; index < length; index++) {
    diagonal += matrix[index][index];
  }

  return diagonal;
}

function transformColumnToRow(matrix: Matrix, columnIndex: number): string[] {
  const newRow: string[] = [];
  for (let row = 0; row < matrix.length; row++) {
    newRow.push(matrix[row][columnIndex]);
  }
  return newRow;
}

function parseColumnSelection(input: string): number[] {
  return input
    .split(/[\s,]+/)
    .map(segment => segment.trim())
    .filter(Boolean)
    .map(Number)
    .filter(value => !Number.isNaN(value));
}

function validateSelection(columnIndex: number, cols: number): boolean {
  if (!Number.isInteger(columnIndex)) {
    console.log('❌ Entrada inválida. Informe um número inteiro.');
    return false;
  }

  if (columnIndex < 0 || columnIndex >= cols) {
    console.log(`❌ Índice inválido: ${columnIndex}. Use valores entre 0 e ${cols - 1}.`);
    return false;
  }

  return true;
}

async function playDiscovery(wordLength: number): Promise<void> {
  const rowsCount = 6;
  const columnsCount = 5;
  const matrix = createMatrix(rowsCount, columnsCount);
  const resultMatrix: Matrix = [];

  console.log(`\n🎯 Palavra secreta com ${wordLength} letras.`);
  console.log('🔎 Pense em uma palavra e não a revele ao programa.');
  console.log('📌 Em cada rodada, selecione a coluna que contém a próxima letra da palavra.');

  for (let iteration = 1; iteration <= wordLength; iteration++) {
    console.log(`\n🔄 Iteração ${iteration}/${wordLength}`);
    displayMatrix(matrix);

    while (true) {
      const answer = await question(`Selecione uma coluna de 0 a ${columnsCount - 1}: `);
      const selectedColumns = parseColumnSelection(answer);

      if (selectedColumns.length !== 1) {
        console.log('❌ Selecione apenas uma coluna por rodada.');
        continue;
      }

      const selectedColumn = selectedColumns[0];
      if (!validateSelection(selectedColumn, columnsCount)) {
        continue;
      }

      resultMatrix.push(transformColumnToRow(matrix, selectedColumn));
      break;
    }
  }

  const finalWord = readDiagonal(resultMatrix);

  console.log('\n╔════════════════════════════════════════╗');
  console.log('║          RESULTADO FINAL               ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║ Palavra descoberta: ${finalWord.padEnd(18, ' ')}║`);
  console.log('╚════════════════════════════════════════╝\n');
}

async function main(): Promise<void> {
  console.log('╔════════════════════════════════════════╗');
  console.log('║   ENCONTRAR PALAVRA - MODO INTERATIVO   ║');
  console.log('╠════════════════════════════════════════╣');
  console.log('║ Informe apenas o número de letras (N).  ║');
  console.log('║ Não revele a palavra ao programa.      ║');
  console.log('╚════════════════════════════════════════╝\n');

  const answer = await question('Quantas letras tem a palavra secreta? ');
  const wordLength = Number(answer.trim());

  if (!Number.isInteger(wordLength) || wordLength <= 0) {
    console.log('❌ Entrada inválida. Informe um número inteiro maior que zero.');
    rl.close();
    return;
  }

  await playDiscovery(wordLength);
  rl.close();
}

main().catch(error => {
  console.error('Erro inesperado:', error);
  rl.close();
});
