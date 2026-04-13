// ============================================================================
// GERENCIADOR DO JOGO - DESCOBRIR A PALAVRA
// ============================================================================

class WordDiscoveryGame {
    constructor() {
        this.secretWord = '';
        this.matrix = [];
        this.selectedColumns = [];
        this.iteration = 0;
        this.n = 0;
        this.guesses = 0;

        // Elementos do DOM
        this.inputSection = document.getElementById('inputSection');
        this.gameSection = document.getElementById('gameSection');
        this.victorySection = document.getElementById('victorySection');

        this.wordInput = document.getElementById('wordInput');
        this.startBtn = document.getElementById('startBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.submitBtn = document.getElementById('submitBtn');
        this.guessBtn = document.getElementById('guessBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.playAgainBtn = document.getElementById('playAgainBtn');

        this.targetWord = document.getElementById('targetWord');
        this.iterationDisplay = document.getElementById('iteration');
        this.diagonalResult = document.getElementById('diagonalResult');
        this.selectedColsDisplay = document.getElementById('selectedCols');
        this.matrixDisplay = document.getElementById('matrixDisplay');
        this.columnButtonsContainer = document.getElementById('columnButtons');
        this.statusMessage = document.getElementById('statusMessage');
        this.guessInput = document.getElementById('guessInput');
        this.victoryWord = document.getElementById('victoryWord');
        this.victoryIterations = document.getElementById('victoryIterations');

        // Event listeners
        this.startBtn.addEventListener('click', () => this.startGame());
        this.clearBtn.addEventListener('click', () => this.clearSelection());
        this.submitBtn.addEventListener('click', () => this.submitSelection());
        this.guessBtn.addEventListener('click', () => this.makeGuess());
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.playAgainBtn.addEventListener('click', () => this.resetGame());
        
        this.wordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGame();
        });
        
        this.guessInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.makeGuess();
        });
    }

    // ========================================================================
    // FUNÇÕES PRINCIPAIS
    // ========================================================================

    /**
     * Inicia o jogo com a palavra digitada pelo usuário
     */
    startGame() {
        const input = this.wordInput.value.trim().toUpperCase();

        if (!input) {
            this.showStatusMessage('Digite uma palavra para começar!', 'error');
            return;
        }

        if (input.length > 20) {
            this.showStatusMessage('A palavra não pode ter mais de 20 letras!', 'error');
            return;
        }

        // Validar apenas letras
        if (!/^[A-ZÁÉÍÓÚÃÕÇ]+$/.test(input)) {
            this.showStatusMessage('Digite apenas letras!', 'error');
            return;
        }

        this.secretWord = input;
        this.n = this.secretWord.length;
        this.iteration = 0;
        this.guesses = 0;

        // Gerar matriz inicial
        this.generateMatrix();

        // Atualizar UI
        this.showGameSection();
        this.updateDisplay();
    }

    /**
     * Gera a matriz com alfabeto ordenado
     */
    generateMatrix() {
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        this.matrix = [];

        for (let i = 0; i < this.n; i++) {
            const row = [];
            for (let j = 0; j < this.n; j++) {
                if (i === j) {
                    // Diagonal = palavra secreta
                    row.push(this.secretWord[i]);
                } else {
                    // Preenchimento alfabético: (i * n + j) % 26
                    const letterIndex = (i * this.n + j) % alphabet.length;
                    row.push(alphabet[letterIndex]);
                }
            }
            this.matrix.push(row);
        }

        this.iteration++;
    }

    /**
     * Processa a seleção de colunas
     */
    submitSelection() {
        if (this.selectedColumns.length === 0) {
            this.showStatusMessage('Selecione pelo menos uma coluna!', 'error');
            return;
        }

        // Transformar colunas em linhas
        const newMatrix = [];
        for (const col of this.selectedColumns) {
            const newRow = [];
            for (let row = 0; row < this.matrix.length; row++) {
                if (col < this.matrix[row].length) {
                    newRow.push(this.matrix[row][col]);
                }
            }
            newMatrix.push(newRow);
        }

        // Atualizar matriz e dimensões
        this.matrix = newMatrix;
        this.n = newMatrix.length;
        this.selectedColumns = [];

        this.iteration++;
        this.updateDisplay();
        this.showStatusMessage('✨ Matriz transformada! Leia a diagonal...', 'success');
    }

    /**
     * Lê a diagonal da matriz
     */
    readDiagonal() {
        let diagonal = '';
        for (let i = 0; i < Math.min(this.matrix.length, this.matrix[0].length); i++) {
            if (i < this.matrix.length && i < this.matrix[i].length) {
                diagonal += this.matrix[i][i];
            }
        }
        return diagonal;
    }

    /**
     * Processa a adivinhação do usuário
     */
    makeGuess() {
        const guess = this.guessInput.value.trim().toUpperCase();

        if (!guess) {
            this.showStatusMessage('Digite a palavra que você leu na diagonal!', 'error');
            return;
        }

        this.guesses++;

        if (guess === this.secretWord) {
            this.showVictory();
        } else {
            this.showStatusMessage(
                `❌ Errado! "${guess}" não é a palavra. Tente novamente! (Tentativa ${this.guesses})`,
                'error'
            );
            this.guessInput.value = '';
            this.guessInput.focus();
        }
    }

    /**
     * Mostra tela de vitória
     */
    showVictory() {
        this.victoryWord.textContent = this.secretWord;
        this.victoryIterations.textContent = `${this.guesses} tentativa${this.guesses > 1 ? 's' : ''} - ${this.iteration} transformação${this.iteration > 1 ? 's' : ''}`;
        this.gameSection.style.display = 'none';
        this.victorySection.style.display = 'flex';
    }

    // ========================================================================
    // FUNÇÕES DE UI
    // ========================================================================

    /**
     * Mostra a seção do jogo
     */
    showGameSection() {
        this.inputSection.style.display = 'none';
        this.gameSection.style.display = 'block';
        this.victorySection.style.display = 'none';
        this.selectedColumns = [];
        this.statusMessage.style.display = 'none';
        this.guessInput.value = '';

        // Mostra "???" porque o usuário sabe a palavra, mas precisa redescobri-la
        this.targetWord.textContent = '???';
        this.targetWord.style.color = '#6b7280';
    }

    /**
     * Atualiza a exibição da matriz e dos botões
     */
    updateDisplay() {
        this.displayMatrix();
        this.createColumnButtons();
        this.updateDiagonalDisplay();
        this.iterationDisplay.textContent = this.iteration;
    }

    /**
     * Exibe a matriz na tela
     */
    displayMatrix() {
        this.matrixDisplay.innerHTML = '';

        // Header com índices das colunas
        const header = document.createElement('div');
        header.className = 'column-header';

        const emptyCell = document.createElement('div');
        emptyCell.className = 'col-index';
        emptyCell.style.width = '40px';
        header.appendChild(emptyCell);

        for (let j = 0; j < this.matrix[0].length; j++) {
            const colIndex = document.createElement('div');
            colIndex.className = 'col-index';
            colIndex.textContent = j;
            header.appendChild(colIndex);
        }

        this.matrixDisplay.appendChild(header);

        // Linhas da matriz
        for (let i = 0; i < this.matrix.length; i++) {
            const row = document.createElement('div');
            row.className = 'matrix-row';

            // Índice da linha
            const rowIndex = document.createElement('div');
            rowIndex.className = 'row-index';
            rowIndex.textContent = i;
            row.appendChild(rowIndex);

            // Células
            for (let j = 0; j < this.matrix[i].length; j++) {
                const cell = document.createElement('div');
                cell.className = 'matrix-cell';
                cell.textContent = this.matrix[i][j];

                // Destacar diagonal
                if (i === j) {
                    cell.classList.add('diagonal');
                }

                row.appendChild(cell);
            }

            this.matrixDisplay.appendChild(row);
        }
    }

    /**
     * Cria os botões de seleção de colunas
     */
    createColumnButtons() {
        this.columnButtonsContainer.innerHTML = '';

        for (let col = 0; col < this.matrix[0].length; col++) {
            const btn = document.createElement('button');
            btn.className = 'column-btn';
            btn.textContent = col;

            // Marcar como selecionado se já estiver selecionado
            if (this.selectedColumns.includes(col)) {
                btn.classList.add('selected');
            }

            btn.addEventListener('click', () => this.toggleColumn(col, btn));
            this.columnButtonsContainer.appendChild(btn);
        }
    }

    /**
     * Alterna seleção de coluna
     */
    toggleColumn(col, btn) {
        const index = this.selectedColumns.indexOf(col);

        if (index > -1) {
            // Remover coluna
            this.selectedColumns.splice(index, 1);
            btn.classList.remove('selected');
        } else {
            // Adicionar coluna
            this.selectedColumns.push(col);
            btn.classList.add('selected');
        }

        this.updateSelectedDisplay();
    }

    /**
     * Atualiza exibição das colunas selecionadas
     */
    updateSelectedDisplay() {
        if (this.selectedColumns.length === 0) {
            this.selectedColsDisplay.textContent = 'nenhuma';
        } else {
            this.selectedColsDisplay.textContent = this.selectedColumns.join(', ');
        }
    }

    /**
     * Atualiza exibição da diagonal
     */
    updateDiagonalDisplay() {
        const diagonal = this.readDiagonal();
        this.diagonalResult.textContent = diagonal;
        this.diagonalResult.style.color = '#6366f1';
        this.diagonalResult.style.fontWeight = '700';
    }

    /**
     * Limpa seleção de colunas
     */
    clearSelection() {
        this.selectedColumns = [];
        this.createColumnButtons();
        this.updateSelectedDisplay();
        this.hideStatusMessage();
    }

    /**
     * Reseta o jogo
     */
    resetGame() {
        this.secretWord = '';
        this.matrix = [];
        this.selectedColumns = [];
        this.iteration = 0;
        this.n = 0;
        this.guesses = 0;

        this.wordInput.value = '';
        this.inputSection.style.display = 'block';
        this.gameSection.style.display = 'none';
        this.victorySection.style.display = 'none';
        this.guessInput.value = '';
        this.hideStatusMessage();

        this.wordInput.focus();
    }

    /**
     * Mostra mensagem de status
     */
    showStatusMessage(message, type) {
        this.statusMessage.textContent = message;
        this.statusMessage.className = `status-message ${type}`;
        this.statusMessage.style.display = 'block';
    }

    /**
     * Esconde mensagem de status
     */
    hideStatusMessage() {
        this.statusMessage.style.display = 'none';
        this.statusMessage.className = 'status-message';
    }
}

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    const game = new WordDiscoveryGame();
    document.getElementById('wordInput').focus();
});

    // ========================================================================
    // FUNÇÕES PRINCIPAIS
    // ========================================================================


